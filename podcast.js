// Danh sách tập. Tập đã thu có thêm file, giay và phan ở các khối bên dưới.
const TAP = [
  { n: 1, ten: "Yêu nước thôi chưa đủ", cau: [1], hoi: "Cương lĩnh 1930: vì sao thừa lòng yêu nước mà đánh mãi không thắng?", tomtat: ["Từ những cánh cửa cứu nước lần lượt khép lại đến người thanh niên rời bến Nhà Rồng, rồi ba tổ chức cộng sản gom thành một Đảng. Bài giảng đọc Cương lĩnh như câu trả lời cho hai thiếu hụt: đường lối và tổ chức.", "Có phần giải thích vì sao chống đế quốc đứng trước chống phong kiến, và so sánh với Luận cương tháng 10/1930."] },
  { n: 2, ten: "Gác lại một điều mình tin", cau: [2], hoi: "Trung ương 8 (1941): vì sao trung thành có khi nghĩa là thay đổi?", tomtat: ["Câu chuyện từ hang Pác Bó, qua ba hội nghị bẻ lái 1939, 1940, 1941. Sáu nội dung được giảng như sáu hệ quả của một quyết định gốc: giải phóng dân tộc trên hết.", "Phần sau cho thấy từng chữ trong nghị quyết thành đời thật thế nào, tới tận mùa thu 1945."] },
  { n: 3, ten: "Ngàn cân treo sợi tóc", cau: [3], hoi: "Sau Tháng Tám 1945: một chính quyền vừa giành được có gì và thiếu gì?", tomtat: ["Mổ xẻ từng khó khăn: nạn đói, kho bạc, nạn mù chữ, bốn đội quân nước ngoài với bốn ý đồ, và sự cô lập. Quan trọng hơn là chúng siết vào nhau ra sao.", "Kèm cách phân biệt phân tích với liệt kê khi làm bài."] },
  { n: 4, ten: "Nhường gì, giữ gì", cau: [4], hoi: "1945–1946: người yếu sống giữa những kẻ mạnh bằng cách nào?", tomtat: ["Chỉ thị Kháng chiến – Kiến quốc, hũ gạo tiết kiệm, Tuần lễ vàng, lá phiếu đầu tiên. Rồi đến nghệ thuật hòa với Tưởng, hòa với Pháp, đọc kỹ từng chữ trong Hiệp định Sơ bộ.", "Cuối tập tính sổ xem mười sáu tháng nhân nhượng đã đổi được những gì."] },
  { n: 5, ten: "Một đất nước, hai nhiệm vụ", cau: [5], hoi: "Đại hội III (1960): xây miền Bắc hay cứu miền Nam trước?", tomtat: ["Vì sao hai năm chia cắt thành hai mươi mốt năm, Nghị quyết 15 mở đường ra sao, và hai nước bạn lớn bất đồng khiến ta phải tự quyết thế nào.", "Giảng kỹ bốn chữ tiến hành đồng thời, và cách phân biệt quyết định nhất với quyết định trực tiếp."] },
  { n: 6, ten: "Ba lần dò đường", cau: [6], hoi: "1979–1986: Đổi mới bắt đầu từ đâu trước khi có tên?", tomtat: ["Từ cuốn sổ gạo, khoán hộ ở Vĩnh Phúc, những cuộc xé rào, đến ba bước đột phá chạm lần lượt vào động lực, cơ chế và quan niệm.", "Có phần mổ xẻ vì sao cải cách giá – lương – tiền năm 1985 vấp ngã."] },
  { n: 7, ten: "Nhìn thẳng vào sự thật", cau: [7], hoi: "Đại hội VI (1986): vì sao tự nhận sai lại khó hơn đánh giặc?", tomtat: ["Mười dòng để trống trong một bài phát biểu, bản báo cáo được viết lại, bốn bài học và bốn vết sẹo phía sau chúng. Rồi đến những thay đổi về kinh tế và lý do chọn ba chương trình lớn.", "Theo dõi luôn con đường ba năm từ nghị quyết đến bữa cơm."] },
  { n: 8, ten: "Công nghiệp hóa là việc của ai?", cau: [8], hoi: "Đại hội VIII (1996): khỏi ốm rồi, làm sao để khỏe?", tomtat: ["Công nghiệp hóa nói cho thật dễ hiểu, ba lần hiểu khác nhau về một chữ, và sáu quan điểm như sáu lời đáp cho những nhà máy im tiếng ngày trước.", "Giải thích kỹ hai chữ chủ đạo và vì sao con người là trung tâm."] },
  { n: 9, ten: "Thứ không thể đi vay", cau: [9], hoi: "Trung ương 5 khóa VIII (1998): giàu lên để trở thành ai?", tomtat: ["Từ Đề cương văn hóa 1943 đến năm quan điểm năm 1998. Văn hóa có thật là động lực kinh tế không, và bản sắc là tủ kính hay là dòng sông?", "Kèm cách liên hệ với mạng xã hội mà không hô khẩu hiệu."] },
  { n: 10, ten: "Bản vẽ của một ngôi nhà", cau: [10], hoi: "Cương lĩnh 2011: những nét sửa nói lên điều gì?", tomtat: ["So hai bản vẽ 1991 và 2011, tìm lý do của từng nét sửa, kể cả những nét nhỏ ít người để ý. Riêng Nhà nước pháp quyền có một phần giảng kỹ.", "Dùng thử tám đặc trưng như một cái thước để soi chính sách hôm nay."] },
  { n: 11, ten: "Tin vào người dân làm ăn", cau: [11], hoi: "Kinh tế tư nhân (2017): từ dè chừng đến động lực", tomtat: ["Từ chị bán hàng phải nhìn trước ngó sau, qua tám mươi tư giấy phép con bị bãi bỏ, đến Nghị quyết 10 năm 2017 và Nghị quyết 68 năm 2025.", "Giải thích vì sao hộ kinh doanh ngại lớn, và chủ đạo với động lực có chọi nhau không."] },
  { n: 12, ten: "Sợi chỉ nối mười một câu", cau: [], hoi: "Tổng kết: nối mạch, gỡ nhầm, luyện viết", tomtat: ["Kể cả môn học trong ba phút, ba sợi chỉ chạy suốt 11 câu, và bảy cặp hay nhầm nhất.", "Phần cuối luyện viết: sửa một đoạn văn rỗng thành đoạn có lập luận, và cách xử lý khi gặp đề lạ."] }
];
// --- tập 6 ---
Object.assign(TAP[5], {
 "file": "audio/tap-6.mp3?v=496eec",
 "giay": 993,
 "phan": [
  {
   "ten": "Khi cả nước đứng xếp hàng",
   "cau": "",
   "t": 0.4,
   "chot": "Ba bước đột phá là ba lần dò đường, chuẩn bị cho Đại hội VI."
  },
  {
   "ten": "Cái áo thời chiến",
   "cau": "",
   "t": 43.9,
   "chot": "Gốc của khủng hoảng là mất động lực: làm nhiều hay ít cũng hưởng gần như nhau. Con người không kém, cách tổ chức không còn phù hợp."
  },
  {
   "ten": "Một con số biết nói",
   "cau": "",
   "t": 140.8,
   "chot": "Năng suất lúa giảm từ hơn 22 tạ/ha (1976) xuống dưới 18 tạ/ha (1978) dù đã hòa bình. Gốc là cơ chế làm mất động lực."
  },
  {
   "ten": "Khoán chui",
   "cau": "",
   "t": 216.3,
   "chot": "Sáng kiến đến từ cơ sở. Vai trò của Đảng là lắng nghe, tổng kết, rồi nâng thành chủ trương."
  },
  {
   "ten": "Ông bí thư đi trước thời đại",
   "cau": "",
   "t": 290.3,
   "chot": "Nghị quyết 68 của Tỉnh ủy Vĩnh Phúc (10/9/1966) là tiền đề thực tiễn cho Chỉ thị 100 và Khoán 10."
  },
  {
   "ten": "Bước một, tháng tám năm 1979",
   "cau": "",
   "t": 379.3,
   "chot": "Bước 1 (8/1979): chạm vào động lực. Từ khóa: làm cho sản xuất bung ra, Chỉ thị 100, Quyết định 25-CP và 26-CP."
  },
  {
   "ten": "Xé rào",
   "cau": "",
   "t": 468.8,
   "chot": "Những cuộc xé rào (mua lúa giá thỏa thuận, Long An bù giá vào lương) là bằng chứng thực tiễn dẫn tới Trung ương 8 khóa V."
  },
  {
   "ten": "Bước hai, tháng sáu năm 1985",
   "cau": "",
   "t": 553.1,
   "chot": "Bước 2 (6/1985): chạm vào cơ chế. Chủ trương đúng, thực hiện không thành công, nhưng cho bài học là phải đổi mới đồng bộ."
  },
  {
   "ten": "Mổ xẻ một cú vấp",
   "cau": "",
   "t": 668.1,
   "chot": "Cải cách giá – lương – tiền vấp vì nguồn gây lạm phát (bội chi, bao cấp cho xí nghiệp) còn nguyên. Phải đổi mới đồng bộ từ quan niệm."
  },
  {
   "ten": "Bước ba, tháng tám năm 1986",
   "cau": "",
   "t": 748.1,
   "chot": "Bước 3 (8/1986): chạm vào quan niệm. Trục nhớ cả câu: động lực, cơ chế, quan niệm."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 836.1,
   "chot": "Trục bài: động lực, cơ chế, quan niệm. Dùng đúng thuật ngữ của thời kỳ."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 951.7,
   "chot": "Thực tiễn đi trước, nghị quyết theo sau, sai thì sửa, và sửa đến tận gốc."
  }
 ]
});
// --- hết 6 ---
// --- tập 7 ---
Object.assign(TAP[6], {
 "file": "audio/tap-7.mp3?v=562bab",
 "giay": 964,
 "phan": [
  {
   "ten": "Việc khó hơn đánh giặc",
   "cau": "",
   "t": 0.4,
   "chot": "Trọng tâm câu 7: đổi mới bắt đầu từ thái độ với sự thật, rồi mới đến chính sách."
  },
  {
   "ten": "Mười dòng để trống",
   "cau": "",
   "t": 44.7,
   "chot": "Sự chuyển biến tư duy của Trường Chinh, từ phê phán khoán hộ đến chủ trì đổi mới, là nhờ đi thực tế và lắng nghe cơ sở."
  },
  {
   "ten": "Một bản báo cáo được viết lại",
   "cau": "",
   "t": 135.8,
   "chot": "Đại hội VI là sự chủ động đổi mới từ sức ép của thực tiễn trong nước, trước khi Liên Xô tan rã 5 năm."
  },
  {
   "ten": "Nhìn thẳng vào sự thật",
   "cau": "",
   "t": 229.7,
   "chot": "Đổi mới bắt đầu từ thái độ với sự thật. Bốn bài học: lấy dân làm gốc, tôn trọng quy luật, dân tộc và thời đại, xây dựng Đảng."
  },
  {
   "ten": "Bốn bài học, bốn vết sẹo",
   "cau": "",
   "t": 308.8,
   "chot": "Mỗi bài học gắn với một sai lầm cụ thể: xa dân, duy ý chí, khép kín, bộ máy chưa ngang tầm cầm quyền."
  },
  {
   "ten": "Đổi mới thật ra đổi cái gì",
   "cau": "",
   "t": 401.0,
   "chot": "Bốn chuyển đổi: nhiều thành phần, kế hoạch gắn thị trường, ba chương trình kinh tế lớn, mở cửa."
  },
  {
   "ten": "Vì sao là ba chương trình ấy",
   "cau": "",
   "t": 483.8,
   "chot": "Ba chương trình kinh tế lớn: ổn định đời sống, tạo động lực sản xuất, có ngoại tệ. Đời sống của dân được đặt lên trước."
  },
  {
   "ten": "Đổi mà không đổi",
   "cau": "",
   "t": 570.9,
   "chot": "Đổi mới không đổi mục tiêu, mà đổi cách đi. Điểm mới về lý luận: quá độ là lâu dài, nhiều thành phần kinh tế là tất yếu."
  },
  {
   "ten": "Từ nghị quyết đến bữa cơm",
   "cau": "",
   "t": 639.7,
   "chot": "Đại hội VI mở đường. Kết quả đến nhờ các bước cụ thể: Luật Đầu tư nước ngoài (1987), Khoán 10 (5/4/1988), cải cách giá và lãi suất (1989)."
  },
  {
   "ten": "Ý nghĩa: trả lại cho dân quyền tự lo",
   "cau": "",
   "t": 725.6,
   "chot": "Ý nghĩa: bước ngoặt của thời kỳ quá độ, đổi mới tư duy, mở đường ra khỏi khủng hoảng. Luôn nêu kèm hạn chế về phân phối, lưu thông."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 832.7,
   "chot": "Khung bài: hoàn cảnh bức thiết, thái độ với sự thật, chủ trương kinh tế, ý nghĩa kèm hạn chế. Tránh hai lỗi lệch thời gian."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 930.5,
   "chot": "Di sản sâu nhất của Đại hội VI là một thái độ: nhìn thẳng, tôn trọng quy luật, tin ở dân."
  }
 ]
});
// --- hết 7 ---
// --- tập 8 ---
Object.assign(TAP[7], {
 "file": "audio/tap-8.mp3?v=17a399",
 "giay": 880,
 "phan": [
  {
   "ten": "Khỏi ốm chưa phải là khỏe",
   "cau": "",
   "t": 0.4,
   "chot": "Câu 8 trả lời: công nghiệp hóa bằng cách nào, và là việc của ai."
  },
  {
   "ten": "Mười năm nhìn lại",
   "cau": "",
   "t": 52.7,
   "chot": "Bối cảnh 1996 có hai vế: đã ra khỏi khủng hoảng, nhưng đứng trước nguy cơ tụt hậu. Công nghiệp hóa là cách giữ độc lập trong thời bình."
  },
  {
   "ten": "Công nghiệp hóa là gì, nói cho thật dễ",
   "cau": "",
   "t": 139.6,
   "chot": "CNH, HĐH là chuyển từ lao động thủ công sang công nghệ và phương pháp hiện đại, nhằm tăng năng suất. Ghép hai vế vì nước đi sau phải đi tắt."
  },
  {
   "ten": "Bài học từ những nhà máy im tiếng",
   "cau": "",
   "t": 233.2,
   "chot": "Cách học sáu quan điểm: mỗi quan điểm là câu trả lời cho một sai lầm của công nghiệp hóa thời trước Đổi mới."
  },
  {
   "ten": "Ba lần nói một chữ, ba cách hiểu",
   "cau": "",
   "t": 302.0,
   "chot": "1960: ưu tiên công nghiệp nặng. Sau 1975: nóng vội, quy mô lớn. 1996: toàn dân làm, trong cơ chế thị trường và mở cửa."
  },
  {
   "ten": "Sáu quan điểm, sáu lời đáp",
   "cau": "",
   "t": 383.8,
   "chot": "Sáu chữ khóa: tự chủ, toàn dân, con người, khoa học, hiệu quả, giữ nước."
  },
  {
   "ten": "Hai chữ chủ đạo",
   "cau": "",
   "t": 526.4,
   "chot": "“Chủ đạo” là nắm khâu then chốt và dẫn dắt, không phải chiếm tỷ trọng lớn nhất. Phải đi cùng tiêu chuẩn hiệu quả."
  },
  {
   "ten": "Vì sao con người là yếu tố cơ bản",
   "cau": "",
   "t": 602.4,
   "chot": "Con người vừa là động lực, vừa là mục đích. Tăng trưởng phải đi cùng đời sống, công bằng và môi trường."
  },
  {
   "ten": "Ý nghĩa: từ xây nhà máy đến xây năng lực",
   "cau": "",
   "t": 687.6,
   "chot": "Ý nghĩa: chuyển chặng phát triển, đổi cách hiểu về công nghiệp hóa, đặt con người vào trung tâm. Khi liên hệ, nêu cả mục tiêu 2020 chưa đạt."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 759.3,
   "chot": "Mỗi quan điểm viết ba câu: nội dung là gì, trước đây làm thế nào, vì sao phải đổi."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 849.7,
   "chot": "Công nghiệp hóa là nâng năng lực của cả một dân tộc, không chỉ xây thêm nhà máy."
  }
 ]
});
// --- hết 8 ---
// --- tập 9 ---
Object.assign(TAP[8], {
 "file": "audio/tap-9.mp3?v=b7f644",
 "giay": 857,
 "phan": [
  {
   "ten": "Giàu lên để thành ai",
   "cau": "",
   "t": 0.4,
   "chot": "Câu 9 đặt văn hóa vào giữa công cuộc làm kinh tế: giàu lên để trở thành một xã hội thế nào."
  },
  {
   "ten": "Khi túi đầy hơn mà lòng vơi đi",
   "cau": "",
   "t": 45.2,
   "chot": "Hoàn cảnh: kinh tế khá lên nhưng mặt trái của thị trường và mở cửa làm xói mòn lối sống, bản sắc. Cần nâng sức đề kháng văn hóa."
  },
  {
   "ten": "Ba chữ của năm 1943",
   "cau": "",
   "t": 116.7,
   "chot": "Mạch kế thừa: Đề cương 1943 (dân tộc, khoa học, đại chúng), tư tưởng văn hóa soi đường (1946), Nghị quyết Trung ương 5 khóa VIII (1998)."
  },
  {
   "ten": "Năm quan điểm, nghe cho thấm",
   "cau": "",
   "t": 202.9,
   "chot": "Năm ý: nền tảng, mục tiêu, động lực; tiên tiến và đậm đà bản sắc; thống nhất mà đa dạng; sự nghiệp của toàn dân; mặt trận lâu dài, lấy xây làm chính."
  },
  {
   "ten": "Văn hóa là động lực, thật hay nói cho hay",
   "cau": "",
   "t": 338.9,
   "chot": "Văn hóa là động lực kinh tế qua chữ tín, sự tôn trọng pháp luật, tinh thần học hỏi, di sản. Nhưng nó cũng là mục tiêu, không chỉ là phương tiện."
  },
  {
   "ten": "Bản sắc không đứng yên",
   "cau": "",
   "t": 432.0,
   "chot": "Bản sắc là giá trị bền vững (yêu nước, đoàn kết, nhân ái, cần cù, tinh tế, giản dị), sống bằng cách tiếp thu rồi biến thành của mình."
  },
  {
   "ten": "Xây và chống",
   "cau": "",
   "t": 522.9,
   "chot": "Xây đi đôi với chống, lấy xây làm chính. Văn hóa cần kiên trì, thận trọng, vì nóng vội gây mất mát khó khôi phục."
  },
  {
   "ten": "Ý nghĩa: thứ không thể đi vay",
   "cau": "",
   "t": 602.5,
   "chot": "Ý nghĩa: đặt văn hóa ngang hàng kinh tế, chính trị; lời cảnh báo cho thời mở cửa; nền móng cho các nghị quyết về sau. Liên hệ: mạng xã hội và sức đề kháng của mỗi người."
  },
  {
   "ten": "Mười sáu năm sau",
   "cau": "",
   "t": 692.8,
   "chot": "Nghị quyết 33 (2014) kế thừa và bổ sung trọng tâm con người, thừa nhận văn hóa chưa phát triển tương xứng với kinh tế."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 756.0,
   "chot": "Giải thích đủ hai vế “tiên tiến” và “bản sắc”. Liên hệ bằng một việc nhỏ, có thật."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 833.2,
   "chot": "Năm quan điểm cùng nói một điều: phát triển mà mất mình thì chưa phải là phát triển."
  }
 ]
});
// --- hết 9 ---
// --- tập 10 ---
Object.assign(TAP[9], {
 "file": "audio/tap-10.mp3?v=0b660e",
 "giay": 859,
 "phan": [
  {
   "ten": "Trải bản vẽ ra",
   "cau": "",
   "t": 0.4,
   "chot": "Học câu 10 bằng cách tìm những chỗ sửa từ 1991 đến 2011 và lý do của từng chỗ."
  },
  {
   "ten": "Bức vẽ về ngôi nhà",
   "cau": "",
   "t": 40.7,
   "chot": "Trọng tâm câu 10 là so sánh 1991 với 2011 và lý giải vì sao có từng thay đổi."
  },
  {
   "ten": "Năm 1991, viết trong gió bão",
   "cau": "",
   "t": 109.1,
   "chot": "Cương lĩnh 1991 ra đời khi Liên Xô sắp tan rã, cần giữ vững định hướng. Cương lĩnh 2011 sửa từ trải nghiệm 20 năm."
  },
  {
   "ten": "Tám đặc trưng, và những nét sửa",
   "cau": "",
   "t": 195.6,
   "chot": "Bốn nét sửa cần lý giải: nhân dân làm chủ, quan hệ sản xuất phù hợp, dân chủ đặt trước công bằng, Nhà nước pháp quyền."
  },
  {
   "ten": "Những nét sửa nhỏ mà không nhỏ",
   "cau": "",
   "t": 365.3,
   "chot": "Các chỗ sửa về con người, dân tộc, đối ngoại đều theo hướng bớt công thức, sát đời sống và sát một nước đã hội nhập."
  },
  {
   "ten": "Vì sao pháp quyền lại là một đặc trưng",
   "cau": "",
   "t": 475.5,
   "chot": "Pháp quyền có hai chiều: dân tuân thủ luật, và nhà nước cũng ở trong luật. Nó là mục tiêu, không chỉ là công cụ quản lý."
  },
  {
   "ten": "Ý nghĩa với hôm nay",
   "cau": "",
   "t": 570.7,
   "chot": "Bốn ý nghĩa: đích đến và thước đo, mở đường cho kinh tế nhiều thành phần, củng cố đại đoàn kết, yêu cầu hoàn thiện nhà nước pháp quyền."
  },
  {
   "ten": "Dùng thử cái thước",
   "cau": "",
   "t": 651.5,
   "chot": "Liên hệ bằng cách chọn một chính sách cụ thể và soi bằng vài đặc trưng, nêu cả mặt được lẫn câu hỏi còn lại."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 732.9,
   "chot": "Chia đều thời gian cho hai vế. Vế một nêu đủ 8 và giải thích thay đổi, vế hai có ít nhất 4 ý."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 816.2,
   "chot": "Thứ tự nhớ: mục tiêu, làm chủ, kinh tế, văn hóa, con người, dân tộc, nhà nước, thế giới."
  }
 ]
});
// --- hết 10 ---
// --- tập 11 ---
Object.assign(TAP[10], {
 "file": "audio/tap-11.mp3?v=b2c337",
 "giay": 838,
 "phan": [
  {
   "ten": "Một người có được đứng thẳng lưng không",
   "cau": "",
   "t": 0.4,
   "chot": "Câu 11 là câu chuyện về sự thừa nhận, không chỉ là chuyện kinh tế."
  },
  {
   "ten": "Người bán hàng phải nhìn trước ngó sau",
   "cau": "",
   "t": 35.4,
   "chot": "Gốc của câu 11 là thay đổi cách xã hội nhìn người dân làm ăn, từ dè chừng đến thừa nhận và trân trọng."
  },
  {
   "ten": "Ba mươi năm đổi một cách gọi",
   "cau": "",
   "t": 95.3,
   "chot": "Các bậc thang: đối tượng cải tạo, được thừa nhận (1986), một trong những động lực (2006), một động lực quan trọng (2017)."
  },
  {
   "ten": "Tám mươi tư tờ giấy phép",
   "cau": "",
   "t": 177.5,
   "chot": "Luật Doanh nghiệp 1999: từ “xin phép mới được làm” sang “làm điều luật không cấm”. Rào cản dễ mọc lại, nên cải cách phải liên tục."
  },
  {
   "ten": "Nghị quyết nói gì",
   "cau": "",
   "t": 283.9,
   "chot": "Ba động tác: nhìn nhận (yêu cầu khách quan, động lực quan trọng), mở đường (xóa rào cản, định kiến), giữ cho ngay ngắn (giám sát, minh bạch)."
  },
  {
   "ten": "Vì sao cái cây không chịu lớn",
   "cau": "",
   "t": 408.9,
   "chot": "Hộ kinh doanh ngại lớn vì chi phí tuân thủ, khó vay vốn, sợ rủi ro thanh tra. Hệ quả là thiếu doanh nghiệp cỡ vừa đủ sức vào chuỗi giá trị."
  },
  {
   "ten": "Động lực và chủ đạo, có chọi nhau không",
   "cau": "",
   "t": 498.3,
   "chot": "Chủ đạo là định hướng và nền tảng, động lực là sức đẩy. Cùng mục tiêu xây dựng nền kinh tế độc lập, tự chủ."
  },
  {
   "ten": "Ý nghĩa: tin vào người dân",
   "cau": "",
   "t": 594.4,
   "chot": "Ý nghĩa theo ba tầng: lý luận (chủ đạo và động lực), thực tiễn (giải phóng nguồn lực trong dân), lòng tin (xóa định kiến). Liên hệ: Nghị quyết 68 năm 2025."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 694.9,
   "chot": "Phân biệt: 2017 là “một động lực quan trọng”, 2025 là “một động lực quan trọng nhất”."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 802.2,
   "chot": "Từ cải tạo, đến thừa nhận, đến động lực: một hành trình học cách tin dân."
  }
 ]
});
// --- hết 11 ---
// --- tập 12 ---
Object.assign(TAP[11], {
 "file": "audio/tap-12.mp3?v=919531",
 "giay": 626,
 "phan": [
  {
   "ten": "Lùi lại để nhìn",
   "cau": "",
   "t": 0.4,
   "chot": "Tập 12: nối mạch, gỡ nhầm, luyện viết."
  },
  {
   "ten": "Một câu chuyện kể trong ba phút",
   "cau": "",
   "t": 34.5,
   "chot": "Kể được mạch 11 câu trong ba phút là đã có khung để đặt mọi chi tiết."
  },
  {
   "ten": "Sợi chỉ nối mười một câu",
   "cau": "",
   "t": 144.6,
   "chot": "Ba sợi chỉ: độc lập gắn với đời sống dân, thực tiễn thắng giáo điều, mở rộng đại đoàn kết."
  },
  {
   "ten": "Những cặp dễ nhầm",
   "cau": "",
   "t": 227.7,
   "chot": "Bảy cặp cần phân biệt: TW8 (1941/1985), TW6 (1939/1979), TW5 (1998/2017), quyết định nhất/trực tiếp, Tưởng/Pháp, Cương lĩnh/Luận cương, mốc thuật ngữ."
  },
  {
   "ten": "Cầm bút viết bài",
   "cau": "",
   "t": 331.0,
   "chot": "Bốn bước: bối cảnh như bài toán, nội dung đủ ý kèm vì sao, ý nghĩa đáp lại bài toán, liên hệ một chuyện cụ thể."
  },
  {
   "ten": "Sửa một đoạn văn",
   "cau": "",
   "t": 428.2,
   "chot": "Phép thử: thay tên sự kiện mà đoạn văn vẫn đúng thì đoạn văn đang rỗng. Thêm “vì”, “tức là”, “nhờ đó” và một chi tiết riêng."
  },
  {
   "ten": "Gặp câu lạ thì làm gì",
   "cau": "",
   "t": 512.4,
   "chot": "So sánh theo tiêu chí. Trả lời “vì sao” từ hoàn cảnh. Bài học phải có gốc từ sự kiện."
  },
  {
   "ten": "Lời chia tay",
   "cau": "",
   "t": 572.7,
   "chot": "Học sử là tập đứng vào chỗ của người xưa mà lựa chọn."
  }
 ]
});
// --- hết 12 ---
// --- tập 1 ---
Object.assign(TAP[0], {
 "file": "audio/tap-1.mp3?v=c59158",
 "giay": 1086,
 "phan": [
  {
   "ten": "Một câu hỏi để mở đầu",
   "cau": "",
   "t": 0.4,
   "chot": "Học một văn kiện là tìm ra câu hỏi mà nó trả lời. Biết câu hỏi thì nội dung tự có lý do để nhớ."
  },
  {
   "ten": "Yêu nước thôi chưa đủ",
   "cau": "",
   "t": 55.8,
   "chot": "Khủng hoảng đường lối nghĩa là có thừa lòng yêu nước và sự hy sinh, nhưng chưa có con đường nào đi tới nơi."
  },
  {
   "ten": "Người thanh niên đi tìm câu trả lời",
   "cau": "",
   "t": 155.1,
   "chot": "Nguyễn Ái Quốc đi từ nỗi đau mất nước đến lý luận, không đi ngược lại. Đó là gốc của sự sáng tạo trong Cương lĩnh."
  },
  {
   "ten": "Ba ngọn cờ quá giống nhau",
   "cau": "",
   "t": 288.3,
   "chot": "Bối cảnh cần viết được hai vế: khủng hoảng đường lối và chia rẽ tổ chức. Phần ý nghĩa sẽ đáp lại đúng hai vế này."
  },
  {
   "ten": "Một văn bản rất ngắn",
   "cau": "",
   "t": 376.8,
   "chot": "Nhớ bảy nội dung bằng các câu hỏi: đi đâu, làm gì trước, cùng ai, bằng cách nào, bạn bè ở đâu, ai dẫn đường, dựa vào lý luận nào."
  },
  {
   "ten": "Đi đâu, và làm gì trước",
   "cau": "",
   "t": 446.1,
   "chot": "Nét sâu nhất của Cương lĩnh: gắn độc lập của nước với đời sống của từng người dân."
  },
  {
   "ten": "Vì sao đánh đế quốc phải đứng trước",
   "cau": "",
   "t": 540.9,
   "chot": "Hai nhiệm vụ gắn bó, nhưng chống đế quốc đứng trước, vì đế quốc là chỗ dựa của toàn bộ chế độ áp bức."
  },
  {
   "ten": "Cùng với ai, và bằng cách nào",
   "cau": "",
   "t": 649.7,
   "chot": "Lực lượng: lấy công nông làm gốc, tranh thủ tối đa các tầng lớp khác. Đây là mầm của đại đoàn kết dân tộc."
  },
  {
   "ten": "Đặt cạnh những bản cương lĩnh khác",
   "cau": "",
   "t": 747.4,
   "chot": "So với Luận cương 10/1930, Cương lĩnh hơn ở hai điểm: nêu đúng mâu thuẫn dân tộc là chủ yếu, và nhìn rộng hơn về lực lượng cách mạng."
  },
  {
   "ten": "Ý nghĩa: vì sao nó quan trọng đến thế",
   "cau": "",
   "t": 849.9,
   "chot": "Ý nghĩa viết theo ba tầng: chấm dứt khủng hoảng, đóng góp lý luận cho cách mạng thuộc địa, mở đường tới Cách mạng Tháng Tám."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 940.3,
   "chot": "Khung bài: hai thiếu hụt, bảy nội dung kèm vì sao, ba tầng ý nghĩa, một câu so sánh, một liên hệ cụ thể."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 1046.3,
   "chot": "Cương lĩnh 1930 biến lòng yêu nước từ một tình cảm thành một con đường."
  }
 ]
});
// --- hết 1 ---
// --- tập 2 ---
Object.assign(TAP[1], {
 "file": "audio/tap-2.mp3?v=35e7c1",
 "giay": 952,
 "phan": [
  {
   "ten": "Khi trung thành nghĩa là thay đổi",
   "cau": "",
   "t": 0.4,
   "chot": "Trọng tâm câu 2: vì sao gác lại khẩu hiệu ruộng đất lại là một bước trưởng thành."
  },
  {
   "ten": "Mười một năm đi vòng",
   "cau": "",
   "t": 41.5,
   "chot": "Mạch ngầm nối câu 1 với câu 2: Cương lĩnh đặt dân tộc lên trước, Luận cương nghiêng về giai cấp, Trung ương 8 đưa dân tộc trở lại vị trí hàng đầu."
  },
  {
   "ten": "Một cổ hai tròng",
   "cau": "",
   "t": 112.8,
   "chot": "Dưới hai tầng áp bức, mọi giai cấp cùng mất quyền lợi. Vì thế mâu thuẫn dân tộc nổi lên trên mâu thuẫn giai cấp."
  },
  {
   "ten": "Người trở về",
   "cau": "",
   "t": 206.2,
   "chot": "Nguyễn Ái Quốc trực tiếp về nước chủ trì, mang theo tầm nhìn thế giới và sự am hiểu dân tộc."
  },
  {
   "ten": "Ba hội nghị, một cú bẻ lái",
   "cau": "",
   "t": 283.7,
   "chot": "Trung ương 6 (11/1939) mở đầu, Trung ương 7 (11/1940) tiếp tục, Trung ương 8 (5/1941) hoàn chỉnh sự chuyển hướng."
  },
  {
   "ten": "Gác lại một điều mình tin",
   "cau": "",
   "t": 368.8,
   "chot": "Sáu nội dung mọc ra từ một gốc là giải phóng dân tộc trên hết: mâu thuẫn chủ yếu, nhiệm vụ, dân tộc tự quyết, Việt Minh, nhà nước của toàn dân, khởi nghĩa vũ trang."
  },
  {
   "ten": "Vì sao lại là từng nước một",
   "cau": "",
   "t": 481.3,
   "chot": "Dân tộc tự quyết: khơi đúng tình cảm dân tộc của từng nước, tôn trọng lẫn nhau, và vẫn đoàn kết chống kẻ thù chung."
  },
  {
   "ten": "Từ lán Khuổi Nặm đến quảng trường",
   "cau": "",
   "t": 567.9,
   "chot": "Từng nội dung của Trung ương 8 đều thành hiện thực: hội Cứu quốc, đội quân 34 người, phá kho thóc, tổng khởi nghĩa, nước Việt Nam Dân chủ Cộng hòa."
  },
  {
   "ten": "Ý nghĩa: bốn năm trước mùa thu",
   "cau": "",
   "t": 671.0,
   "chot": "Ý nghĩa viết theo ba tầng: quyết định thắng lợi Tháng Tám, hoàn chỉnh sự chuyển hướng chiến lược, trưởng thành về tư duy."
  },
  {
   "ten": "Mang được gì về cho hôm nay",
   "cau": "",
   "t": 773.2,
   "chot": "Liên hệ nên có một tình huống cụ thể, và chỉ ra nó giống câu hỏi lịch sử ở chỗ nào."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 821.1,
   "chot": "Dùng chữ “vì vậy” để nối các nội dung. Nó biến danh sách thành lập luận."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 913.5,
   "chot": "1930 là gom lại. 1941 là mở ra."
  }
 ]
});
// --- hết 2 ---
// --- tập 3 ---
Object.assign(TAP[2], {
 "file": "audio/tap-3.mp3?v=2f6178",
 "giay": 718,
 "phan": [
  {
   "ten": "Buổi sáng sau ngày độc lập",
   "cau": "",
   "t": 0.4,
   "chot": "Câu 3 là bài toán: một chính quyền vừa giành được, trong tay có gì và thiếu gì."
  },
  {
   "ten": "Ngàn cân treo sợi tóc",
   "cau": "",
   "t": 54.2,
   "chot": "Khi phân tích khó khăn, hãy chỉ ra vòng xoáy: đói, dốt, kho rỗng và giặc ngoài làm trầm trọng lẫn nhau."
  },
  {
   "ten": "Nạn đói không từ trên trời rơi xuống",
   "cau": "",
   "t": 158.2,
   "chot": "Nạn đói là hậu quả của chính sách vơ vét, không chỉ do thiên tai. Chống đói là phép thử niềm tin đầu tiên của chính quyền mới."
  },
  {
   "ten": "Kho bạc và những đồng tiền rách",
   "cau": "",
   "t": 246.3,
   "chot": "Không nắm được quyền phát hành tiền, lại bị quân Tưởng tung tiền mất giá, chính quyền gần như không có nguồn lực tài chính."
  },
  {
   "ten": "Chín mươi lăm phần trăm",
   "cau": "",
   "t": 313.7,
   "chot": "Giặc dốt đe dọa chính quyền làm chủ của dân: không biết chữ thì khó tự thực hiện quyền của mình."
  },
  {
   "ten": "Đọc ý đồ của từng đội quân",
   "cau": "",
   "t": 373.6,
   "chot": "Mỗi đội quân một ý đồ. Tưởng đông nhưng khó ở lâu, Pháp ít hơn nhưng muốn chiếm lại nước ta. Đây là cơ sở để xác định kẻ thù chính."
  },
  {
   "ten": "Một mình giữa thế giới",
   "cau": "",
   "t": 455.6,
   "chot": "Hơn bốn năm đầu chưa nước nào đặt quan hệ ngoại giao. Vì vậy tổng tuyển cử, hiến pháp và đàm phán có ý nghĩa pháp lý sống còn."
  },
  {
   "ten": "Sợi tóc bện bằng gì",
   "cau": "",
   "t": 510.4,
   "chot": "Khó khăn thiên về vật chất, trước mắt. Thuận lợi thiên về chính trị, tinh thần, lâu dài. Vì thế hiểm nghèo nhưng không tuyệt vọng."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 595.4,
   "chot": "Phân tích là nêu tác động và mối nối. Kết bằng nhận định: lòng dân là thuận lợi quyết định, nhưng phải biết biến nó thành sức mạnh."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 692.3,
   "chot": "Khó khăn ở vật chất, thuận lợi ở lòng người."
  }
 ]
});
// --- hết 3 ---
// --- tập 4 ---
Object.assign(TAP[3], {
 "file": "audio/tap-4.mp3?v=f7f5dd",
 "giay": 952,
 "phan": [
  {
   "ten": "Cho đi cái gì, giữ cái gì",
   "cau": "",
   "t": 0.4,
   "chot": "Chìa khóa của câu 4: phân biệt điều có thể nhường với điều không thể nhường."
  },
  {
   "ten": "Văn kiện của một cái đầu lạnh",
   "cau": "",
   "t": 37.7,
   "chot": "Chỉ thị 25/11/1945 trả lời bốn câu: tính chất cách mạng, kẻ thù chính, bốn nhiệm vụ, sách lược với từng đối phương."
  },
  {
   "ten": "Việc đầu tiên là cơm và chữ",
   "cau": "",
   "t": 123.8,
   "chot": "Kháng chiến và kiến quốc là hai mặt của một việc: lo được đời sống cho dân thì dân mới bảo vệ chính quyền."
  },
  {
   "ten": "Nhẫn cưới trong hòm quyên góp",
   "cau": "",
   "t": 222.0,
   "chot": "Tuần lễ vàng và đồng bạc Cụ Hồ cho thấy lòng tin của dân là nguồn lực lớn nhất của chính quyền mới."
  },
  {
   "ten": "Lá phiếu đầu tiên",
   "cau": "",
   "t": 304.5,
   "chot": "Tổng tuyển cử và Hiến pháp 1946 tạo nền tảng pháp lý, khiến chính quyền thành nhà nước do dân bầu ra."
  },
  {
   "ten": "Nhân nhượng để giữ cái không thể mất",
   "cau": "",
   "t": 381.0,
   "chot": "Nhân nhượng có nguyên tắc: nhường kinh tế, ghế, thời gian, không nhường chính quyền và độc lập. Hiệp ước Hoa – Pháp 28/2/1946 là bản lề của hai giai đoạn."
  },
  {
   "ten": "Đọc kỹ một bản hiệp định",
   "cau": "",
   "t": 525.3,
   "chot": "Hiệp định Sơ bộ 6/3/1946: nhận chữ “tự do”, giữ được chính phủ, nghị viện, quân đội, tài chính riêng. Hòa để tiến, hòa là phương tiện."
  },
  {
   "ten": "Khi không thể lùi thêm",
   "cau": "",
   "t": 631.1,
   "chot": "Ý nghĩa: đúng kẻ thù chính, gắn kháng chiến với kiến quốc, tranh thủ được thời gian quý giá."
  },
  {
   "ten": "Mười sáu tháng mua được gì",
   "cau": "",
   "t": 733.4,
   "chot": "Mười sáu tháng đổi được: nạn đói lùi, 2,5 triệu người biết chữ, Quốc hội, Hiến pháp, quân đội lớn lên, chỉ còn một kẻ thù, và chính nghĩa rõ ràng."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 815.2,
   "chot": "Chia phần thực hiện thành hai mảng: xây dựng và bảo vệ. Phần bảo vệ có hai giai đoạn, bản lề là Hiệp ước Hoa – Pháp."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 914.4,
   "chot": "Dĩ bất biến, ứng vạn biến: giữ nguyên tắc, linh hoạt cách làm."
  }
 ]
});
// --- hết 4 ---
// --- tập 5 ---
Object.assign(TAP[4], {
 "file": "audio/tap-5.mp3?v=5c14e7",
 "giay": 828,
 "phan": [
  {
   "ten": "Một đất nước, hai câu hỏi",
   "cau": "",
   "t": 0.4,
   "chot": "Câu 5 là cách giải một tình thế lưỡng nan: xây miền Bắc và giải phóng miền Nam."
  },
  {
   "ten": "Một đất nước, hai bờ sông",
   "cau": "",
   "t": 36.7,
   "chot": "Bối cảnh Đại hội III là một tình thế lưỡng nan: lo miền Bắc hay lo miền Nam, giữa lúc phe xã hội chủ nghĩa bất đồng."
  },
  {
   "ten": "Vì sao hai năm thành hai mươi mốt năm",
   "cau": "",
   "t": 117.3,
   "chot": "Tổng tuyển cử 1956 không diễn ra, cách mạng miền Nam bị đàn áp nặng nề. Đấu tranh hòa bình đơn thuần không còn giữ nổi lực lượng."
  },
  {
   "ten": "Nghị quyết mười lăm",
   "cau": "",
   "t": 186.8,
   "chot": "Nghị quyết 15 (1/1959) mở đường cho Đồng khởi. Đại hội III đưa cách mạng miền Nam vào chiến lược chung của cả nước."
  },
  {
   "ten": "Hai người bạn lớn cãi nhau",
   "cau": "",
   "t": 275.4,
   "chot": "Độc lập, tự chủ: không ngả hẳn theo Liên Xô hay Trung Quốc, tự quyết đường lối mà vẫn tranh thủ được cả hai."
  },
  {
   "ten": "Hậu phương và tiền tuyến",
   "cau": "",
   "t": 348.3,
   "chot": "Miền Bắc quyết định nhất (rễ, hậu phương lớn). Miền Nam quyết định trực tiếp (cành, tiền tuyến lớn)."
  },
  {
   "ten": "Hiểu cho đúng bốn chữ tiến hành đồng thời",
   "cau": "",
   "t": 450.6,
   "chot": "Hai nhiệm vụ khác nhau vì mâu thuẫn mỗi miền khác nhau, nhưng thống nhất vì chung một mâu thuẫn lớn, một mục tiêu, một sự lãnh đạo."
  },
  {
   "ten": "Cây bén rễ thế nào",
   "cau": "",
   "t": 526.6,
   "chot": "Đường lối 1960 trở thành hiện thực: kế hoạch 5 năm, đường Trường Sơn, Mặt trận Dân tộc Giải phóng miền Nam (20/12/1960), thắng lợi 1975."
  },
  {
   "ten": "Ý nghĩa, và một lời nhắc cho tập sau",
   "cau": "",
   "t": 618.6,
   "chot": "Ý nghĩa: sáng tạo về đường lối, giương cao hai ngọn cờ, độc lập tự chủ. Mô hình thời chiến để lại vấn đề cho thời bình."
  },
  {
   "ten": "Nói thử một bài làm",
   "cau": "",
   "t": 702.5,
   "chot": "Chỗ dễ mất điểm nhất: lẫn “quyết định nhất” với “quyết định trực tiếp”, và quên mục tiêu thống nhất."
  },
  {
   "ten": "Chốt lại",
   "cau": "",
   "t": 787.3,
   "chot": "Hai miền là điều kiện của nhau trong một chiến lược chung."
  }
 ]
});
// --- hết 5 ---
