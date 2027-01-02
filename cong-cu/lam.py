# Một lệnh làm trọn một tập: thu → nghe lại → tự thu lại câu lỗi → ghép → cập nhật trang
#   python lam.py 3
# Câu đã đạt được lưu trong kho/, sửa lời thì chỉ thu lại câu vừa sửa.
import sys,os,re,json,hashlib,subprocess,difflib,unicodedata,time,numpy as np
import sherpa_onnx as s,soundfile as sf,librosa
from faster_whisper import WhisperModel
n=int(sys.argv[1]);SP=1.35;SR=44100;M='/home/claude/models/st/';W='/home/claude/work/';L='/home/claude/lsd/';t0=time.time()
os.makedirs(W+'kho',exist_ok=True)
tts=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(M+'duration_predictor.onnx',M+'text_encoder.onnx',M+'vector_estimator.onnx',M+'vocoder.onnx',M+'tts.json',M+'unicode_indexer.bin',M+'voice.bin'),num_threads=2)))
asr=WhisperModel(W+'wm',device='cpu',compute_type='int8',cpu_threads=2)
DOC={"Phông-ten-nơ-blô":"Phông ten nơ blô","Giơ-ne-vơ":"Giơ ne vơ","Campuchia":"Cam pu chia","Mác – Lênin":"Mác Lê nin"," – ":", "}
def docra(x):
    for a,b in DOC.items():x=x.replace(a,b)
    return x
def trim(y):
    k=np.where(np.abs(y)>.012)[0];return y[max(0,k[0]-900):k[-1]+2200] if len(k) else y
def noi(x,st,sp=SP):
    g=s.GenerationConfig();g.sid=9;g.num_steps=st;g.speed=sp;g.extra={'lang':'vi'}
    return trim(np.array(tts.generate(docra(x),g).samples,dtype='f4'))
CH="không một hai ba bốn năm sáu bảy tám chín".split()
def so(k):
    k=int(k)
    if k<10:return CH[k]
    if k<20:return 'mười'+(' '+('lăm' if k==15 else CH[k%10]) if k%10 else '')
    if k<100:return CH[k//10]+' mươi'+(' '+{1:'mốt',5:'lăm'}.get(k%10,CH[k%10]) if k%10 else '')
    if k<1000:return CH[k//100]+' trăm'+(' '+('linh ' if k%100<10 else '')+so(k%100) if k%100 else '')
    return so(k//1000)+' nghìn'+(' '+so(k%1000) if k%1000 else '')
def nm(x):
    x=unicodedata.normalize('NFC',docra(x)).lower();x=re.sub(r'(?<=\d)[.](?=\d{3})','',x);x=re.sub(r'\d{1,6}',lambda m:' '+so(m[0])+' ',x)
    return re.sub(r'[^\w\s]',' ',x).split()
def diem(x,y):
    a=nm(x);b=nm(' '.join(q.text for q in asr.transcribe(librosa.resample(y,orig_sr=SR,target_sr=16000),language='vi',beam_size=1,condition_on_previous_text=False,without_timestamps=True)[0]))
    return difflib.SequenceMatcher(None,a,b,autojunk=False).ratio(),' '.join(b)
thu=[0,0];yeu=[]
def phan(cs):
    # thu cả phần, gộp câu thành khung ~27 giây rồi nghe lại một lượt; khung nào lệch mới soi từng câu và thu lại
    F=[W+'kho/'+hashlib.sha1(f'{x}|{SP}'.encode()).hexdigest()[:16]+'.npy' for x in cs];moi=[k for k,f in enumerate(F) if not os.path.exists(f)]
    Y=[noi(x,8) if k in moi else np.load(F[k]) for k,x in enumerate(cs)];thu[0]+=len(moi)
    G=[[]];D=0
    for k in moi:
        q=len(Y[k])/SR+.25
        if G[-1] and D+q>27:G.append([]);D=0
        G[-1].append(k);D+=q
    for g in G:
        if not g or diem(' '.join(cs[k] for k in g),np.concatenate([q for k in g for q in (Y[k],np.zeros(11000,'f4'))]))[0]>=.9:continue
        for k in g:
            best=(*diem(cs[k],Y[k]),Y[k])
            for st,sp in ((10,SP),(12,SP*.95),(14,SP*.9)):
                if best[0]>=.8:break
                thu[1]+=1;y=noi(cs[k],st,sp);r=(*diem(cs[k],y),y)
                if r[0]>best[0]:best=r
            Y[k]=best[2]
            if best[0]<.8:yeu.append((round(best[0],2),cs[k],best[1]))
    for k in moi:np.save(F[k],Y[k])
    return Y
def chunks(p):
    o=[]
    for c in re.split(r'(?<=[.?!…])\s+',p):
        if o and len(o[-1])+len(c)<190:o[-1]+=' '+c
        else:o.append(c)
    return o
sil=lambda q:np.zeros(int(q*SR),'f4');ph=[];au=[sil(.4)];T=.4
for blk in re.split(r'^## ',open(f'{W}loi/{n}.txt').read(),flags=re.M)[1:]:
    Z=[l.strip() for l in blk.strip().split('\n') if l.strip()];m=re.match(r'(?:\[([\d, ]+)\] )?(.*)',Z[0]);d=dict(ten=m[2],doan=[])
    if m[1]:d['cau']=m[1]
    P=[chunks(l) for l in Z[1:] if l[0]!='>'];Y=iter(phan([c for q in P for c in q]))
    for l in Z[1:]:
        if l[0]=='>':d['chot']=l[2:]
    for l,q in zip([l for l in Z[1:] if l[0]!='>'],P):
        d['doan'].append(dict(t=round(T,1),x=l))
        for _ in q:y=next(Y);au+=[y,sil(.3)];T+=len(y)/SR+.3
        au.append(sil(.32));T+=.32
    au.append(sil(.75));T+=.75;ph.append(d);print(f'  {m[2]} · {time.time()-t0:.0f}s',flush=True)
sf.write(f'/tmp/t{n}.wav',np.concatenate(au),SR);p=L+'podcast.js';h=open(p).read()
ten=dict(re.findall(r'n: (\d+), ten: "([^"]+)"',h))[str(n)];out=f'{L}audio/tap-{n}.mp3'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/tmp/t{n}.wav','-af','loudnorm=I=-18.5:TP=-2:LRA=7','-ar','44100','-ac','1','-b:a','64k','-metadata',f'title=Tập {n}. {ten}','-metadata','album=Ôn tập Lịch sử Đảng','-metadata',f'track={n}',out],check=True)
v=hashlib.sha1(open(out,'rb').read()).hexdigest()[:6]
h=re.sub(rf'\n// --- tập {n} ---\n.*?\n// --- hết {n} ---','',h,flags=re.S).rstrip()
json.dump(ph,open(f'{L}loi/tap-{n}.json','w'),ensure_ascii=False,indent=1)
mt=[dict(ten=x['ten'],cau=x.get('cau',''),t=x['doan'][0]['t'],chot=x.get('chot','')) for x in ph]
h+=f'\n// --- tập {n} ---\nObject.assign(TAP[{n-1}], '+json.dumps(dict(file=f'audio/tap-{n}.mp3?v={v}',giay=round(T),phan=mt),ensure_ascii=False,indent=1)+f');\n// --- hết {n} ---\n';open(p,'w').write(h)
print(f'tập {n}: {T/60:.1f} phút âm thanh, làm hết {(time.time()-t0)/60:.1f} phút, {thu[0]} câu thu mới, {thu[1]} lần thu lại')
for y in yeu:print('CẦN NGHE',*y,sep=' | ')
