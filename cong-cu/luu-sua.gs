// Nơi lưu câu chữ đã sửa của trang Ôn tập Lịch sử Đảng. Ai cũng ghi được, bản cũ được giữ lại.
var P = PropertiesService.getScriptProperties();
function ra(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function docHet() {
  var a = P.getProperties(), o = {};
  for (var k in a) if (k.indexOf('s|') === 0) o[k.slice(2)] = JSON.parse(a[k]);
  return o;
}
function doGet() { return ra({ ok: true, sua: docHet() }); }
function doPost(e) {
  var khoa = LockService.getScriptLock();
  try {
    khoa.waitLock(15000);
    var them = JSON.parse(e.postData.contents).them, ks = Object.keys(them);
    if (!ks.length || ks.length > 700) return ra({ ok: false });
    var cu = P.getProperties(), ghi = {}, luc = Date.now();
    ks.forEach(function (k, i) {
      var x = them[k];
      if (!/^\d{1,2}\.[a-z]{2,4}(\.\d{1,2}){0,3}$/.test(k) || !x || typeof x.g !== 'string' || x.g.length > 12) return;
      if (x.m !== null && (typeof x.m !== 'string' || x.m.length > 2500)) return;
      var moi = x.m === null ? null : JSON.stringify({ g: x.g, m: x.m }), truoc = cu['s|' + k];
      if ((truoc || null) === moi) return;
      ghi['c|' + luc + '|' + k] = truoc || '';
      if (moi === null) P.deleteProperty('s|' + k); else ghi['s|' + k] = moi;
    });
    P.setProperties(ghi);
    var c = Object.keys(P.getProperties()).filter(function (k) { return k.indexOf('c|') === 0; }).sort();
    c.slice(0, Math.max(0, c.length - 250)).forEach(function (k) { P.deleteProperty(k); });
    return ra({ ok: true, sua: docHet() });
  } catch (loi) { return ra({ ok: false, loi: String(loi) }); }
  finally { khoa.releaseLock(); }
}
// Chạy trong trình soạn thảo khi có người phá: trả mọi chỗ sửa trong số giờ gần đây về như trước.
function khoiPhuc24Gio() {
  var tu = Date.now() - 24 * 3600e3, a = P.getProperties();
  Object.keys(a).filter(function (k) { return k.indexOf('c|') === 0 && +k.split('|')[1] >= tu; }).sort().reverse().forEach(function (k) {
    var s = 's|' + k.split('|')[2]; if (a[k]) P.setProperty(s, a[k]); else P.deleteProperty(s); P.deleteProperty(k);
  });
}
