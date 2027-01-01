// Danh sách tập. Tập đã thu có file, giay và phan; tập chưa thu chỉ có dàn ý.
const TAP = [
  { n: 1, ten: "Tìm đường", cau: [1, 2], hoi: "Vì sao yêu nước thôi chưa đủ, và vì sao có lúc phải gác lại điều mình tin?", tomtat: ["Nửa đầu đi từ những con đường cứu nước không thành đến Cương lĩnh 1930. Ba tổ chức cộng sản gom lại thành một Đảng, và độc lập lần đầu được gắn với bữa cơm, giờ làm, mảnh ruộng của người nghèo.", "Nửa sau kể về Hội nghị Trung ương 8 năm 1941. Những người tin vào cách mạng ruộng đất quyết định tạm gác nó lại, để cả dân tộc cùng đứng chung một mặt trận."] },
  { n: 2, ten: "Giữ nước", cau: [3, 4, 5], hoi: "Một chính quyền tay trắng đứng vững bằng cách nào, và một đất nước bị chia đôi đi chung đường ra sao?", tomtat: ["Mở đầu là buổi sáng sau ngày độc lập: kho bạc trống, dân đói, chưa nước nào công nhận. Bài giảng cho thấy các khó khăn siết vào nhau thế nào, và vì sao chính quyền chọn lo cơm và chữ trước.", "Tiếp theo là nghệ thuật nhân nhượng có nguyên tắc 1945–1946, rồi đến Đại hội III năm 1960, khi một đất nước bị chia đôi được tổ chức thành hậu phương và tiền tuyến."] },
  { n: 3, ten: "Nhìn thẳng vào sự thật", cau: [6, 7], hoi: "Điều gì khiến một đảng cầm quyền dám nói mình đã sai?", tomtat: ["Từ những thửa ruộng khoán chui đến ba bước đột phá 1979, 1985, 1986. Mỗi bước chạm sâu hơn một tầng: động lực, cơ chế, rồi quan niệm. Có bước vấp ngã, và cú vấp ấy cũng dạy được nhiều điều.", "Phần sau là Đại hội VI: vì sao nhìn thẳng vào sự thật lại đi trước mọi chính sách, và Đổi mới thật ra đã trả lại điều gì cho người dân."] },
  { n: 4, ten: "Ai làm cho đất nước giàu lên?", cau: [8, 11], hoi: "Từ nhà máy theo lệnh đến tin vào người dân làm ăn, cách nghĩ đã đổi thế nào?", tomtat: ["Mười năm sau Đổi mới, nguy cơ lớn nhất là tụt hậu. Bài giảng đọc sáu quan điểm công nghiệp hóa của Đại hội VIII như sáu lời đáp cho những sai lầm cũ: ôm đồm, khép kín, quý máy hơn quý người.", "Phần sau kể hành trình của người dân làm ăn, từ chị bán hàng phải nhìn trước ngó sau đến Nghị quyết 2017 coi kinh tế tư nhân là một động lực quan trọng, và Nghị quyết 68 năm 2025."] },
  { n: 5, ten: "Giàu lên để thành một xã hội thế nào?", cau: [9, 10], hoi: "Văn hóa, con người, pháp quyền, và sợi chỉ nối cả 11 câu. Kèm cách viết bài tự luận.", tomtat: ["Khi đã khá lên, câu hỏi là sống thế nào cho đáng sống. Tập này giảng năm quan điểm văn hóa năm 1998 và tám đặc trưng của Cương lĩnh 2011, tập trung vào việc mỗi nét sửa nói lên điều gì.", "Phần cuối nối cả 11 câu bằng ba sợi chỉ, rồi bàn cách viết một bài tự luận: bốn bước nên làm và ba lỗi nên tránh."] }
];
// --- tập 3 ---
Object.assign(TAP[2], {
 "file": "audio/tap-3.mp3?v=e30354",
 "giay": 931,
 "phan": [
  {
   "ten": "Việc khó hơn đánh giặc",
   "cau": "",
   "t": 0.4,
   "chot": "Câu 6 là quá trình dò đường, câu 7 là lúc con đường được xác định. Học liền một mạch sẽ dễ nhớ hơn."
  },
  {
   "ten": "Cái áo thời chiến",
   "cau": "6",
   "t": 47.6,
   "chot": "Gốc của khủng hoảng là mất động lực: làm nhiều hay ít cũng hưởng gần như nhau. Con người không kém, cách tổ chức không còn phù hợp."
  },
  {
   "ten": "Khoán chui",
   "cau": "6",
   "t": 144.6,
   "chot": "Sáng kiến đến từ cơ sở. Vai trò của Đảng là lắng nghe, tổng kết, rồi nâng thành chủ trương."
  },
  {
   "ten": "Bước một, tháng tám năm 1979",
   "cau": "6",
   "t": 218.5,
   "chot": "Bước 1 (8/1979): chạm vào động lực. Từ khóa: làm cho sản xuất bung ra, Chỉ thị 100, Quyết định 25-CP và 26-CP."
  },
  {
   "ten": "Bước hai, tháng sáu năm 1985",
   "cau": "6",
   "t": 308.1,
   "chot": "Bước 2 (6/1985): chạm vào cơ chế. Chủ trương đúng, thực hiện không thành công, nhưng cho bài học là phải đổi mới đồng bộ."
  },
  {
   "ten": "Bước ba, tháng tám năm 1986",
   "cau": "6",
   "t": 423.1,
   "chot": "Bước 3 (8/1986): chạm vào quan niệm. Trục nhớ cả câu: động lực, cơ chế, quan niệm."
  },
  {
   "ten": "Một bản báo cáo được viết lại",
   "cau": "7",
   "t": 511.1,
   "chot": "Đại hội VI là sự chủ động đổi mới từ sức ép của thực tiễn trong nước, trước khi Liên Xô tan rã 5 năm."
  },
  {
   "ten": "Nhìn thẳng vào sự thật",
   "cau": "7",
   "t": 610.6,
   "chot": "Đổi mới bắt đầu từ thái độ với sự thật. Bốn bài học: lấy dân làm gốc, tôn trọng quy luật, dân tộc và thời đại, xây dựng Đảng."
  },
  {
   "ten": "Đổi mới thật ra đổi cái gì",
   "cau": "7",
   "t": 689.7,
   "chot": "Bốn chuyển đổi: nhiều thành phần, kế hoạch gắn thị trường, ba chương trình kinh tế lớn, mở cửa."
  },
  {
   "ten": "Ý nghĩa: trả lại cho dân quyền tự lo",
   "cau": "7",
   "t": 772.5,
   "chot": "Ý nghĩa: bước ngoặt của thời kỳ quá độ, đổi mới tư duy, mở đường ra khỏi khủng hoảng. Luôn nêu kèm hạn chế về phân phối, lưu thông."
  },
  {
   "ten": "Chốt lại tập ba",
   "cau": "",
   "t": 879.6,
   "chot": "Đổi mới là học từ thực tiễn, trả giá, rồi dám sửa đến tận gốc."
  }
 ]
});
// --- hết 3 ---
// --- tập 4 ---
Object.assign(TAP[3], {
 "file": "audio/tap-4.mp3?v=e4149d",
 "giay": 863,
 "phan": [
  {
   "ten": "Khỏi ốm chưa phải là khỏe",
   "cau": "",
   "t": 0.4,
   "chot": "Câu 8 và câu 11 cùng trả lời một câu hỏi: ai là người làm cho đất nước giàu lên."
  },
  {
   "ten": "Mười năm nhìn lại",
   "cau": "8",
   "t": 62.7,
   "chot": "Bối cảnh 1996 có hai vế: đã ra khỏi khủng hoảng, nhưng đứng trước nguy cơ tụt hậu. Công nghiệp hóa là cách giữ độc lập trong thời bình."
  },
  {
   "ten": "Bài học từ những nhà máy im tiếng",
   "cau": "8",
   "t": 149.5,
   "chot": "Cách học sáu quan điểm: mỗi quan điểm là câu trả lời cho một sai lầm của công nghiệp hóa thời trước Đổi mới."
  },
  {
   "ten": "Sáu quan điểm, sáu lời đáp",
   "cau": "8",
   "t": 218.3,
   "chot": "Sáu chữ khóa: tự chủ, toàn dân, con người, khoa học, hiệu quả, giữ nước."
  },
  {
   "ten": "Ý nghĩa: từ xây nhà máy đến xây năng lực",
   "cau": "8",
   "t": 359.4,
   "chot": "Ý nghĩa: chuyển chặng phát triển, đổi cách hiểu về công nghiệp hóa, đặt con người vào trung tâm. Khi liên hệ, nêu cả mục tiêu 2020 chưa đạt."
  },
  {
   "ten": "Người bán hàng phải nhìn trước ngó sau",
   "cau": "11",
   "t": 431.1,
   "chot": "Gốc của câu 11 là thay đổi cách xã hội nhìn người dân làm ăn, từ dè chừng đến thừa nhận và trân trọng."
  },
  {
   "ten": "Ba mươi năm đổi một cách gọi",
   "cau": "11",
   "t": 494.4,
   "chot": "Các bậc thang: đối tượng cải tạo, được thừa nhận (1986), một trong những động lực (2006), một động lực quan trọng (2017)."
  },
  {
   "ten": "Nghị quyết nói gì",
   "cau": "11",
   "t": 576.6,
   "chot": "Ba động tác: nhìn nhận (yêu cầu khách quan, động lực quan trọng), mở đường (xóa rào cản, định kiến), giữ cho ngay ngắn (giám sát, minh bạch)."
  },
  {
   "ten": "Ý nghĩa: tin vào người dân",
   "cau": "11",
   "t": 701.6,
   "chot": "Ý nghĩa theo ba tầng: lý luận (chủ đạo và động lực), thực tiễn (giải phóng nguồn lực trong dân), lòng tin (xóa định kiến). Liên hệ: Nghị quyết 68 năm 2025."
  },
  {
   "ten": "Chốt lại tập bốn",
   "cau": "",
   "t": 802.1,
   "chot": "Từ Nhà nước làm, đến toàn dân làm, đến gọi tên và trân trọng người dân làm ăn."
  }
 ]
});
// --- hết 4 ---
// --- tập 5 ---
Object.assign(TAP[4], {
 "file": "audio/tap-5.mp3?v=b4e153",
 "giay": 912,
 "phan": [
  {
   "ten": "Giàu lên để làm gì",
   "cau": "",
   "t": 0.4,
   "chot": "Câu 9 hỏi giàu lên để thành ai, câu 10 hỏi xã hội muốn xây trông thế nào."
  },
  {
   "ten": "Khi túi đầy hơn mà lòng vơi đi",
   "cau": "9",
   "t": 52.5,
   "chot": "Hoàn cảnh: kinh tế khá lên nhưng mặt trái của thị trường và mở cửa làm xói mòn lối sống, bản sắc. Cần nâng sức đề kháng văn hóa."
  },
  {
   "ten": "Năm quan điểm, nghe cho thấm",
   "cau": "9",
   "t": 131.2,
   "chot": "Năm ý: nền tảng, mục tiêu, động lực; tiên tiến và đậm đà bản sắc; thống nhất mà đa dạng; sự nghiệp của toàn dân; mặt trận lâu dài, lấy xây làm chính."
  },
  {
   "ten": "Ý nghĩa: thứ không thể đi vay",
   "cau": "9",
   "t": 267.2,
   "chot": "Ý nghĩa: đặt văn hóa ngang hàng kinh tế, chính trị; lời cảnh báo cho thời mở cửa; nền móng cho các nghị quyết về sau. Liên hệ: mạng xã hội và sức đề kháng của mỗi người."
  },
  {
   "ten": "Bức vẽ về ngôi nhà",
   "cau": "10",
   "t": 357.6,
   "chot": "Trọng tâm câu 10 là so sánh 1991 với 2011 và lý giải vì sao có từng thay đổi."
  },
  {
   "ten": "Tám đặc trưng, và những nét sửa",
   "cau": "10",
   "t": 428.3,
   "chot": "Bốn nét sửa cần lý giải: nhân dân làm chủ, quan hệ sản xuất phù hợp, dân chủ đặt trước công bằng, Nhà nước pháp quyền."
  },
  {
   "ten": "Ý nghĩa với hôm nay",
   "cau": "10",
   "t": 598.1,
   "chot": "Bốn ý nghĩa: đích đến và thước đo, mở đường cho kinh tế nhiều thành phần, củng cố đại đoàn kết, yêu cầu hoàn thiện nhà nước pháp quyền."
  },
  {
   "ten": "Sợi chỉ nối mười một câu",
   "cau": "",
   "t": 678.8,
   "chot": "Ba sợi chỉ: độc lập gắn với đời sống dân, thực tiễn thắng giáo điều, mở rộng đại đoàn kết."
  },
  {
   "ten": "Cầm bút viết bài",
   "cau": "",
   "t": 761.9,
   "chot": "Bốn bước: bối cảnh như bài toán, nội dung đủ ý kèm vì sao, ý nghĩa đáp lại bài toán, liên hệ một chuyện cụ thể."
  },
  {
   "ten": "Lời chia tay",
   "cau": "",
   "t": 859.2,
   "chot": "Học sử là tập đứng vào chỗ của người xưa mà lựa chọn."
  }
 ]
});
// --- hết 5 ---
// --- tập 1 ---
Object.assign(TAP[0], {
 "file": "audio/tap-1.mp3?v=db88d5",
 "giay": 1085,
 "phan": [
  {
   "ten": "Một câu hỏi để mở đầu",
   "cau": "",
   "t": 0.4,
   "chot": "Học một văn kiện là tìm ra câu hỏi mà nó trả lời. Biết câu hỏi thì nội dung tự có lý do để nhớ."
  },
  {
   "ten": "Yêu nước thôi chưa đủ",
   "cau": "1",
   "t": 56.3,
   "chot": "Khủng hoảng đường lối nghĩa là có thừa lòng yêu nước và sự hy sinh, nhưng chưa có con đường nào đi tới nơi."
  },
  {
   "ten": "Ba ngọn cờ quá giống nhau",
   "cau": "1",
   "t": 155.5,
   "chot": "Bối cảnh cần viết được hai vế: khủng hoảng đường lối và chia rẽ tổ chức. Phần ý nghĩa sẽ đáp lại đúng hai vế này."
  },
  {
   "ten": "Một văn bản rất ngắn",
   "cau": "1",
   "t": 244.1,
   "chot": "Nhớ bảy nội dung bằng các câu hỏi: đi đâu, làm gì trước, cùng ai, bằng cách nào, bạn bè ở đâu, ai dẫn đường, dựa vào lý luận nào."
  },
  {
   "ten": "Đi đâu, và làm gì trước",
   "cau": "1",
   "t": 313.3,
   "chot": "Nét sâu nhất của Cương lĩnh: gắn độc lập của nước với đời sống của từng người dân."
  },
  {
   "ten": "Cùng với ai, và bằng cách nào",
   "cau": "1",
   "t": 408.2,
   "chot": "Lực lượng: lấy công nông làm gốc, tranh thủ tối đa các tầng lớp khác. Đây là mầm của đại đoàn kết dân tộc."
  },
  {
   "ten": "Ý nghĩa: vì sao nó quan trọng đến thế",
   "cau": "1",
   "t": 505.9,
   "chot": "Ý nghĩa viết theo ba tầng: chấm dứt khủng hoảng, đóng góp lý luận cho cách mạng thuộc địa, mở đường tới Cách mạng Tháng Tám."
  },
  {
   "ten": "Mười một năm đi vòng",
   "cau": "2",
   "t": 596.4,
   "chot": "Mạch ngầm nối câu 1 với câu 2: Cương lĩnh đặt dân tộc lên trước, Luận cương nghiêng về giai cấp, Trung ương 8 đưa dân tộc trở lại vị trí hàng đầu."
  },
  {
   "ten": "Một cổ hai tròng",
   "cau": "2",
   "t": 664.9,
   "chot": "Dưới hai tầng áp bức, mọi giai cấp cùng mất quyền lợi. Vì thế mâu thuẫn dân tộc nổi lên trên mâu thuẫn giai cấp."
  },
  {
   "ten": "Gác lại một điều mình tin",
   "cau": "2",
   "t": 758.3,
   "chot": "Sáu nội dung mọc ra từ một gốc là giải phóng dân tộc trên hết: mâu thuẫn chủ yếu, nhiệm vụ, dân tộc tự quyết, Việt Minh, nhà nước của toàn dân, khởi nghĩa vũ trang."
  },
  {
   "ten": "Ý nghĩa: bốn năm trước mùa thu",
   "cau": "2",
   "t": 870.8,
   "chot": "Ý nghĩa viết theo ba tầng: quyết định thắng lợi Tháng Tám, hoàn chỉnh sự chuyển hướng chiến lược, trưởng thành về tư duy."
  },
  {
   "ten": "Mang được gì về cho hôm nay",
   "cau": "2",
   "t": 973.1,
   "chot": "Liên hệ nên có một tình huống cụ thể, và chỉ ra nó giống câu hỏi lịch sử ở chỗ nào."
  },
  {
   "ten": "Chốt lại tập một",
   "cau": "",
   "t": 1021.0,
   "chot": "1930 là gom lại thành một con đường. 1941 là mở con đường ấy ra cho cả dân tộc."
  }
 ]
});
// --- hết 1 ---
// --- tập 2 ---
Object.assign(TAP[1], {
 "file": "audio/tap-2.mp3?v=ee3b52",
 "giay": 1009,
 "phan": [
  {
   "ten": "Mở kho bạc ra",
   "cau": "",
   "t": 0.4,
   "chot": "Ba câu thi của tập này cùng một mạch: giành được rồi thì giữ bằng cách nào."
  },
  {
   "ten": "Ngàn cân treo sợi tóc",
   "cau": "3",
   "t": 61.3,
   "chot": "Khi phân tích khó khăn, hãy chỉ ra vòng xoáy: đói, dốt, kho rỗng và giặc ngoài làm trầm trọng lẫn nhau."
  },
  {
   "ten": "Sợi tóc bện bằng gì",
   "cau": "3",
   "t": 165.2,
   "chot": "Khó khăn thiên về vật chất, trước mắt. Thuận lợi thiên về chính trị, tinh thần, lâu dài. Vì thế hiểm nghèo nhưng không tuyệt vọng."
  },
  {
   "ten": "Việc đầu tiên là cơm và chữ",
   "cau": "4",
   "t": 250.3,
   "chot": "Kháng chiến và kiến quốc là hai mặt của một việc: lo được đời sống cho dân thì dân mới bảo vệ chính quyền."
  },
  {
   "ten": "Lá phiếu đầu tiên",
   "cau": "4",
   "t": 364.0,
   "chot": "Tổng tuyển cử và Hiến pháp 1946 tạo nền tảng pháp lý, khiến chính quyền thành nhà nước do dân bầu ra."
  },
  {
   "ten": "Nhân nhượng để giữ cái không thể mất",
   "cau": "4",
   "t": 440.5,
   "chot": "Nhân nhượng có nguyên tắc: nhường kinh tế, ghế, thời gian, không nhường chính quyền và độc lập. Hiệp ước Hoa – Pháp 28/2/1946 là bản lề của hai giai đoạn."
  },
  {
   "ten": "Khi không thể lùi thêm",
   "cau": "4",
   "t": 585.2,
   "chot": "Ý nghĩa: đúng kẻ thù chính, gắn kháng chiến với kiến quốc, tranh thủ được thời gian quý giá."
  },
  {
   "ten": "Một đất nước, hai bờ sông",
   "cau": "5",
   "t": 687.6,
   "chot": "Bối cảnh Đại hội III là một tình thế lưỡng nan: lo miền Bắc hay lo miền Nam, giữa lúc phe xã hội chủ nghĩa bất đồng."
  },
  {
   "ten": "Hậu phương và tiền tuyến",
   "cau": "5",
   "t": 768.2,
   "chot": "Miền Bắc quyết định nhất (rễ, hậu phương lớn). Miền Nam quyết định trực tiếp (cành, tiền tuyến lớn)."
  },
  {
   "ten": "Ý nghĩa, và một lời nhắc cho tập sau",
   "cau": "5",
   "t": 870.5,
   "chot": "Ý nghĩa: sáng tạo về đường lối, giương cao hai ngọn cờ, độc lập tự chủ. Mô hình thời chiến để lại vấn đề cho thời bình."
  },
  {
   "ten": "Chốt lại tập hai",
   "cau": "",
   "t": 954.4,
   "chot": "Giữ nước là biết rõ điều gì có thể cho đi và điều gì không bao giờ."
  }
 ]
});
// --- hết 2 ---
