// Nội dung ôn tập. Mỗi mục là một câu hỏi thi.
// boi: bối cảnh · nd: nội dung · yn: ý nghĩa · neu: nếu không có nó · noi: mạch nối · mo/ket: gợi ý mở bài, kết bài · sua: chỗ đề cương cần sửa
const CHUONG = [
  { n: 1, ten: "Đảng ra đời và lãnh đạo giành chính quyền", nam: "1930–1945" },
  { n: 2, ten: "Hai cuộc kháng chiến và thống nhất đất nước", nam: "1945–1975" },
  { n: 3, ten: "Cả nước đi lên chủ nghĩa xã hội và Đổi mới", nam: "1975 đến nay" }
];

const CAU = [
{
  n: 1, ch: 1, nam: "1930", ten: "Cương lĩnh chính trị đầu tiên", tap: 1,
  hoi: "Nội dung và ý nghĩa Cương lĩnh chính trị đầu tiên của Đảng Cộng sản Việt Nam.",
  cot: "Trước 1930, người Việt không thiếu lòng yêu nước, mà thiếu một con đường đúng và một tổ chức đủ sức đi hết con đường ấy. Cương lĩnh trả lời cả hai.",
  boi: [
    ["Khủng hoảng đường lối", "Cần Vương, Phan Bội Châu, Phan Châu Trinh, Việt Nam Quốc dân Đảng lần lượt không thành. Câu hỏi cứu nước bằng cách nào vẫn để ngỏ."],
    ["Khủng hoảng tổ chức", "Năm 1929 có ba tổ chức cộng sản cùng hoạt động: Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng, Đông Dương Cộng sản Liên đoàn. Cùng mục tiêu nhưng tranh giành ảnh hưởng của nhau."],
    ["Hội nghị hợp nhất", "Từ 6/1 đến 7/2/1930, tại Hương Cảng, Nguyễn Ái Quốc chủ trì. Hội nghị thông qua Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt, Điều lệ vắn tắt. Chánh cương và Sách lược hợp thành Cương lĩnh."]
  ],
  nd: [
    ["Mục tiêu chiến lược", "Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản. Độc lập là chặng đầu, chủ nghĩa xã hội là hướng đi tiếp."],
    ["Nhiệm vụ trước mắt", "Đánh đổ đế quốc Pháp và phong kiến, làm cho nước Nam hoàn toàn độc lập. <b>Xã hội:</b> tự do tổ chức, nam nữ bình quyền, phổ thông giáo dục theo công nông hóa. <b>Kinh tế:</b> thủ tiêu quốc trái, tịch thu sản nghiệp lớn của tư bản đế quốc, chia ruộng đất của đế quốc cho dân cày nghèo, bỏ sưu thuế cho dân cày nghèo, ngày làm tám giờ."],
    ["Lực lượng", "Công nhân và nông dân là gốc. Lôi kéo tiểu tư sản, trí thức, trung nông. Với phú nông, trung tiểu địa chủ, tư bản An Nam chưa rõ mặt phản cách mạng thì lợi dụng, ít ra làm cho họ trung lập. Ai đã ra mặt phản cách mạng thì đánh đổ."],
    ["Phương pháp", "Bạo lực cách mạng của quần chúng. Cứng về nguyên tắc (không nhượng lợi ích công nông để thỏa hiệp), mềm về sách lược (tranh thủ các tầng lớp khác)."],
    ["Quan hệ quốc tế", "Cách mạng Việt Nam là một bộ phận của cách mạng thế giới. Liên lạc với các dân tộc bị áp bức và giai cấp vô sản thế giới, nhất là vô sản Pháp."],
    ["Lãnh đạo", "Giai cấp vô sản lãnh đạo thông qua đội tiên phong là Đảng Cộng sản Việt Nam. Đảng phải thu phục được đại bộ phận giai cấp mình và dân chúng."],
    ["Nền tảng lý luận", "Vận dụng sáng tạo chủ nghĩa Mác – Lênin vào một nước thuộc địa: giải quyết quan hệ dân tộc và giai cấp, chống đế quốc và chống phong kiến."]
  ],
  bang: ["Trước Cương lĩnh", "Sau Cương lĩnh", [
    ["Nhiều ngọn cờ, mỗi nhóm một hướng", "Một đường lối chung, viết ra được"],
    ["Ba tổ chức cộng sản cạnh tranh", "Một Đảng duy nhất"],
    ["Yêu nước chủ yếu dựa vào sĩ phu, hội kín", "Công nông là gốc, mở cửa cho các tầng lớp khác"],
    ["Đấu tranh đơn độc", "Gắn với phong trào cách mạng thế giới"]
  ]],
  yn: [
    ["Chấm dứt khủng hoảng", "Kết thúc tình trạng bế tắc về đường lối và tổ chức kéo dài từ cuối thế kỷ 19. Đây là ý nghĩa cần nói đầu tiên, vì nó đáp đúng vào bối cảnh."],
    ["Giá trị lý luận", "Không chép lại mô hình có sẵn. Ở một nước thuộc địa, Cương lĩnh đặt độc lập dân tộc lên hàng đầu, qua đó bổ sung cho lý luận Mác – Lênin về cách mạng thuộc địa và mang đậm dấu ấn tư tưởng Hồ Chí Minh."],
    ["Giá trị thực tiễn", "Biến lòng yêu nước phân tán thành sức mạnh có tổ chức, mở đường cho các phong trào 1930–1945 và Cách mạng Tháng Tám."],
    ["Giá trị lâu dài", "Đặt ra trục độc lập dân tộc gắn với chủ nghĩa xã hội, sợi chỉ chạy suốt các văn kiện sau này."]
  ],
  neu: "Ba tổ chức có thể tiếp tục giành nhau từng chi bộ, và người dân phải chọn giữa những ngọn cờ rất giống nhau. Giá trị của Cương lĩnh nằm ở chỗ nó gom lại được, chứ không chỉ ở chỗ nó đúng.",
  noi: "Luận cương tháng 10/1930 nhấn mạnh đấu tranh giai cấp và chưa nêu bật mâu thuẫn dân tộc. Phải đến Hội nghị Trung ương 8 (1941, câu 2), tinh thần của Cương lĩnh mới trở lại trọn vẹn. Nêu được vòng đi này, bài viết sẽ có chiều sâu.",
  mo: "Đầu năm 1930, điều cách mạng Việt Nam thiếu không phải là lòng yêu nước, mà là một đường lối đúng và một tổ chức thống nhất. Cương lĩnh chính trị đầu tiên ra đời để trả lời đúng hai thiếu hụt ấy.",
  ket: "Giá trị bền nhất của Cương lĩnh là cách đặt vấn đề: bắt đầu từ thực tế của chính dân tộc mình, rồi mới tìm đến lý luận để giải quyết.",
  sua: ["Đề cương ghi “thâu tóm ruộng đất của thực dân”. Chữ trong văn kiện là thâu hết ruộng đất của đế quốc chủ nghĩa làm của công, chia cho dân cày nghèo."]
},
{
  n: 2, ch: 1, nam: "1941", ten: "Hội nghị Trung ương 8", tap: 2,
  hoi: "Hoàn cảnh lịch sử, nội dung và ý nghĩa Hội nghị Trung ương 8 của Đảng (5/1941).",
  cot: "Đảng dám gác lại một mục tiêu mình rất tin, là cách mạng ruộng đất, để dồn toàn lực cho việc sống còn: giải phóng dân tộc.",
  boi: [
    ["Thế giới", "Chiến tranh thế giới thứ hai bùng nổ tháng 9/1939. Tháng 6/1940, Pháp thua Đức. Chính quyền thuộc địa suy yếu nhưng đàn áp mạnh hơn."],
    ["Trong nước", "Tháng 9/1940, Nhật vào Đông Dương, Pháp nhanh chóng nhượng bộ rồi cùng Nhật cai trị. Dân ta chịu cảnh một cổ hai tròng. Các cuộc nổi dậy Bắc Sơn, Nam Kỳ, Đô Lương nổ ra nhưng bị dìm trong máu."],
    ["Hội nghị", "Từ 10 đến 19/5/1941 tại Pác Bó, Cao Bằng. Nguyễn Ái Quốc chủ trì, vài tháng sau khi về nước sau ba mươi năm xa Tổ quốc."]
  ],
  nd: [
    ["Mâu thuẫn chủ yếu", "Giữa toàn thể dân tộc Việt Nam với đế quốc phát xít Pháp – Nhật. Quyền lợi của mọi giai cấp đều bị tước đoạt."],
    ["Nhiệm vụ hàng đầu", "Giải phóng dân tộc. Tiếp tục tạm gác khẩu hiệu cách mạng ruộng đất, chỉ tịch thu ruộng đất của đế quốc và Việt gian. Quyền lợi bộ phận, giai cấp đặt dưới sự tồn vong của dân tộc."],
    ["Dân tộc tự quyết", "Giải quyết vấn đề dân tộc trong khuôn khổ từng nước Đông Dương. Mỗi nước lập một mặt trận riêng, ba dân tộc vẫn đoàn kết chống kẻ thù chung."],
    ["Mặt trận Việt Minh", "Tập hợp mọi người yêu nước, không phân biệt thợ thuyền, dân cày, phú nông, địa chủ, tư bản bản xứ. Thành lập ngày 19/5/1941."],
    ["Nhà nước tương lai", "Lập nước Việt Nam Dân chủ Cộng hòa, nhà nước chung của toàn dân, không lập chính quyền Xô viết của riêng công nông."],
    ["Khởi nghĩa vũ trang", "Là nhiệm vụ trung tâm. Đi từ khởi nghĩa từng phần đến tổng khởi nghĩa, chuẩn bị sẵn lực lượng để đón thời cơ."]
  ],
  bang: ["Trước (từ Luận cương 10/1930)", "Từ Trung ương 8 (5/1941)", [
    ["Nghiêng về nhiệm vụ giai cấp", "Dân tộc đặt trên hết"],
    ["Vấn đề dân tộc tính chung cho Đông Dương", "Giải quyết trong từng nước"],
    ["Hướng tới chính quyền Xô viết công nông", "Nhà nước dân chủ cộng hòa của toàn dân"],
    ["Lực lượng chính là công nông", "Ai yêu nước thương nòi đều có chỗ đứng"]
  ]],
  yn: [
    ["Hoàn chỉnh sự chuyển hướng", "Hoàn tất quá trình bắt đầu từ Trung ương 6 (11/1939) và Trung ương 7 (11/1940), khắc phục hạn chế của Luận cương 10/1930."],
    ["Trở về với Cương lĩnh đầu tiên", "Khẳng định tư tưởng đặt dân tộc lên hàng đầu của Nguyễn Ái Quốc là đúng, sau hơn mười năm chưa được hiểu hết."],
    ["Quyết định thắng lợi Tháng Tám", "Chuẩn bị đủ bốn thứ cho năm 1945: đường lối, mặt trận, lực lượng vũ trang và hình dung về nhà nước mới."],
    ["Trưởng thành về tư duy", "Vượt qua bệnh giáo điều, tả khuynh. Biết phân biệt cái phải giữ (mục tiêu) với cái có thể đổi (khẩu hiệu, bước đi)."]
  ],
  bai: [
    ["Lợi ích dân tộc trên hết", "Khi đất nước lâm nguy, lợi ích bộ phận phải nhường chỗ."],
    ["Kiên định chiến lược, linh hoạt sách lược", "Gác lại không có nghĩa là từ bỏ."],
    ["Đại đoàn kết", "Mở rộng mặt trận tới mức rộng nhất có thể."],
    ["Nắm thời cơ và đổi mới tư duy", "Thời cơ chỉ có ích với người đã chuẩn bị."]
  ],
  neu: "Tháng 8/1945, khi Nhật đầu hàng, khoảng trống quyền lực chỉ mở ra trong thời gian rất ngắn. Nếu chưa có Việt Minh và lực lượng chuẩn bị từ 1941, thời cơ ấy có thể trôi qua.",
  noi: "Câu này là nhịp cầu giữa Cương lĩnh 1930 (câu 1) và chính quyền 1945 (câu 3, 4). Cách nghĩ “gác lại để giữ điều lớn hơn” sẽ trở lại ở sách lược hòa hoãn năm 1946.",
  mo: "Có những lúc, trung thành với mục tiêu đòi hỏi phải thay đổi con đường. Hội nghị Trung ương 8 tháng 5/1941 là một thời khắc như vậy của cách mạng Việt Nam.",
  ket: "Hội nghị cho thấy một đảng trưởng thành khi dám sửa chính mình trước yêu cầu sống còn của dân tộc.",
  sua: [
    "Đề cương xếp việc Đức tấn công Liên Xô (22/6/1941) vào bối cảnh của Hội nghị. Sự kiện này xảy ra <b>sau</b> Hội nghị hơn một tháng. Chỉ nên viết là Hội nghị dự báo chiến tranh sẽ lan rộng.",
    "Đề cương ghi Pháp đầu hàng một ngày sau khi Nhật đánh vào. Nên viết rõ đó là Pháp ở Đông Dương nhượng bộ Nhật (9/1940), để không lẫn với việc nước Pháp thua Đức (6/1940)."
  ]
},
{
  n: 3, ch: 2, nam: "1945", ten: "Tình hình sau Cách mạng Tháng Tám", tap: 3,
  hoi: "Hãy phân tích tình hình Việt Nam (những thuận lợi và khó khăn) sau Cách mạng tháng 8/1945.",
  cot: "Giành được chính quyền trong khoảng nửa tháng, nhưng giữ được nó mới là thử thách. Khó khăn đến cùng một lúc, còn thuận lợi lớn nhất là lòng dân.",
  boi: [
    ["Thời điểm", "Ngày 2/9/1945, nước Việt Nam Dân chủ Cộng hòa ra đời. Đây là nhà nước non trẻ, chưa nước nào công nhận, bước ngay vào thế “ngàn cân treo sợi tóc”."]
  ],
  nd: [
    ["Thuận lợi quốc tế", "Chủ nghĩa phát xít sụp đổ. Liên Xô lớn mạnh, nhiều nước Đông và Trung Âu đi theo con đường xã hội chủ nghĩa. Phong trào giải phóng dân tộc và phong trào hòa bình, dân chủ dâng cao."],
    ["Thuận lợi trong nước", "Dân từ thân phận nô lệ thành người làm chủ, tin và ủng hộ chính quyền mới. Có Đảng và Hồ Chí Minh lãnh đạo, có hệ thống chính quyền từ trung ương tới cơ sở, có lực lượng vũ trang đang lớn lên."],
    ["Khó khăn: giặc ngoài", "Từ vĩ tuyến 16 ra Bắc có khoảng 20 vạn quân Tưởng kéo theo Việt Quốc, Việt Cách. Từ vĩ tuyến 16 vào Nam có quân Anh, mở đường cho Pháp. Cả nước còn khoảng 6 vạn quân Nhật. Ngày 23/9/1945, Pháp nổ súng ở Sài Gòn."],
    ["Khó khăn: cô lập", "Chưa nước nào công nhận nền độc lập và đặt quan hệ ngoại giao."],
    ["Khó khăn: giặc đói", "Nạn đói cuối 1944 đầu 1945 làm khoảng hai triệu người chết. Hơn một nửa ruộng đất bỏ hoang, công nghiệp đình đốn."],
    ["Khó khăn: ngân khố trống", "Kho bạc gần như rỗng. Tiền mất giá vì quân Tưởng tung tiền quan kim, quốc tệ vào lưu hành."],
    ["Khó khăn: giặc dốt", "Khoảng 95% dân số mù chữ, hủ tục và tệ nạn còn nặng."],
    ["Khó khăn: bộ máy non trẻ", "Chính quyền mới lập, thiếu kinh nghiệm quản lý, lực lượng vũ trang còn yếu."]
  ],
  bang: ["Khó khăn là", "Nó đe dọa điều gì?", [
    ["Giặc đói", "Sự sống của dân, và lòng tin vào chế độ mới"],
    ["Giặc dốt", "Khả năng tự làm chủ. Người mù chữ khó thực hiện quyền của mình"],
    ["Giặc ngoại xâm", "Chính sự tồn tại của nền độc lập"],
    ["Ngân khố trống", "Khả năng làm bất cứ việc gì của chính quyền"],
    ["Cô lập ngoại giao", "Tư cách pháp lý, khi có chuyện không ai lên tiếng giúp"]
  ]],
  yn: [
    ["Khó khăn gắn vào nhau", "Dân đói thì khó đánh giặc, mù chữ thì khó làm chủ, kho rỗng thì không nuôi được quân. Phân tích được vòng xoáy này thì hơn hẳn việc kể từng mục."],
    ["Thuận lợi có chiều sâu", "Khó khăn nằm ở vật chất và trước mắt. Thuận lợi nằm ở chính trị, tinh thần và lâu dài. Vì vậy tình thế hiểm nghèo nhưng không tuyệt vọng."],
    ["Cơ sở của mọi quyết sách sau đó", "Nhận định đúng tình hình thì mới có Chỉ thị Kháng chiến – Kiến quốc và sách lược phân hóa kẻ thù."]
  ],
  neu: "Nếu chỉ nhìn vào sức mạnh vật chất, kết luận hợp lý sẽ là chính quyền này khó đứng nổi vài tháng. Việc nó đứng được cho thấy lòng dân là lực lượng có thật, chứ không phải lời nói đẹp.",
  noi: "Câu này là phần đặt vấn đề, câu 4 là lời giải. Nếu đề hỏi câu 4, tóm câu 3 trong một đoạn làm bối cảnh.",
  mo: "Độc lập không kết thúc vào ngày tuyên bố. Ngay sau mùa thu 1945, chính quyền cách mạng bước vào một thử thách còn ngặt nghèo hơn lúc giành nó.",
  ket: "Thế “ngàn cân treo sợi tóc” nói lên hai điều: sức nặng của khó khăn, và sợi tóc đã không đứt vì được bện bằng lòng dân.",
  sua: ["Phần khó khăn trong nước của đề cương chỉ nhắc quân Anh ở phía Nam, thiếu khoảng 20 vạn quân Tưởng từ vĩ tuyến 16 trở ra Bắc. Ý này bắt buộc phải có."]
},
{
  n: 4, ch: 2, nam: "1945–1946", ten: "Xây dựng và bảo vệ chính quyền", tap: 4,
  hoi: "Nội dung, ý nghĩa của chủ trương xây dựng và bảo vệ chính quyền cách mạng (1945–1946).",
  cot: "Vừa kháng chiến vừa kiến quốc. Trong nước thì dựa vào dân, với bên ngoài thì nhân nhượng có nguyên tắc, để không phải đánh nhiều kẻ thù cùng lúc.",
  boi: [
    ["Tình thế", "Giặc đói, giặc dốt, giặc ngoại xâm cùng lúc (xem câu 3). Ngày 3/9/1945, Chính phủ lâm thời họp phiên đầu và nêu các nhiệm vụ cấp bách."],
    ["Văn kiện gốc", "Chỉ thị Kháng chiến – Kiến quốc của Ban Chấp hành Trung ương, ngày 25/11/1945."]
  ],
  nd: [
    ["Mục tiêu", "Vẫn là giải phóng dân tộc, nhưng lúc này là <b>giữ vững</b> độc lập đã giành được."],
    ["Kẻ thù chính", "Thực dân Pháp xâm lược. Phải tập trung mũi nhọn vào Pháp, lập mặt trận dân tộc thống nhất, mở rộng Việt Minh, đoàn kết Việt – Miên – Lào."],
    ["Bốn nhiệm vụ", "Củng cố chính quyền, chống thực dân Pháp, bài trừ nội phản, cải thiện đời sống nhân dân."],
    ["Chống giặc đói", "Tăng gia sản xuất, hũ gạo tiết kiệm, Tuần lễ vàng, Quỹ Độc lập, bỏ thuế vô lý, giảm tô, chia ruộng của đế quốc và Việt gian. Đầu 1946, nạn đói cơ bản bị đẩy lùi."],
    ["Chống giặc dốt", "Bình dân học vụ, bài trừ hủ tục. Cuối 1946, hơn 2,5 triệu người biết đọc, biết viết."],
    ["Xây dựng chính quyền", "Tổng tuyển cử 6/1/1946, hơn 89% cử tri đi bầu, 333 đại biểu. Quốc hội họp phiên đầu 2/3/1946. Hiến pháp đầu tiên thông qua 9/11/1946."],
    ["Hòa với Tưởng để đánh Pháp", "Từ 9/1945 đến 3/1946. Chủ trương Hoa – Việt thân thiện: cung cấp lương thực, nhận tiền của họ, nhường 70 ghế Quốc hội, Đảng tuyên bố tự giải tán (11/1945), thực chất rút vào bí mật."],
    ["Hòa với Pháp để đuổi Tưởng", "Ngày 28/2/1946, Hoa – Pháp ký Hiệp ước Trùng Khánh, cho Pháp ra Bắc thay Tưởng. Ta ký Hiệp định Sơ bộ 6/3/1946, rồi đàm phán ở Đà Lạt, Phông-ten-nơ-blô, ký Tạm ước 14/9/1946."],
    ["Khi không thể nhân nhượng thêm", "Pháp gửi tối hậu thư. Tối 19/12/1946, kháng chiến toàn quốc bùng nổ. Lời kêu gọi của Chủ tịch Hồ Chí Minh được phát trên đài sáng 20/12/1946."]
  ],
  bang: ["Ta nhân nhượng", "Ta giữ bằng được", [
    ["Gạo, tiền, 70 ghế Quốc hội", "Chính quyền và vai trò lãnh đạo"],
    ["Đảng rút vào bí mật", "Tổ chức Đảng vẫn hoạt động"],
    ["15.000 quân Pháp ra Bắc, có thời hạn", "Quân Tưởng phải rút, tránh đánh hai kẻ thù"],
    ["Một số quyền lợi kinh tế, văn hóa của Pháp", "Nguyên tắc độc lập và thời gian chuẩn bị"]
  ]],
  yn: [
    ["Xác định đúng kẻ thù chính", "Nhiều thế lực cùng có mặt, mỗi bên có mục đích riêng. Chỉ đúng kẻ nguy hiểm nhất thì mới biết hòa với ai, đánh ai."],
    ["Gắn kháng chiến với kiến quốc", "Dựng nước đi cùng giữ nước. Một chính quyền lo được cơm và chữ cho dân thì mới có dân đứng ra bảo vệ."],
    ["Dựng nền pháp lý cho nhà nước", "Tổng tuyển cử và Hiến pháp khiến chính quyền trở thành nhà nước do dân bầu ra, có tư cách đàm phán với nước ngoài."],
    ["Mua được thời gian", "Hơn một năm hòa hoãn giúp đẩy 20 vạn quân Tưởng về nước, củng cố lực lượng, bước vào kháng chiến với tư thế chủ động hơn."]
  ],
  bai: [
    ["Dựa vào dân", "Đại đoàn kết để xây dựng và bảo vệ chính quyền."],
    ["Khai thác mâu thuẫn đối phương", "Chĩa mũi nhọn vào kẻ thù chính. Nhân nhượng có nguyên tắc cũng là đấu tranh."],
    ["Hòa hoãn để mạnh lên", "Tận dụng thời gian xây lực lượng, luôn cảnh giác khi đối phương bội ước."]
  ],
  neu: "Nếu đánh cả Tưởng lẫn Pháp ngay từ cuối 1945, chính quyền mới vài tháng tuổi phải đối đầu với hai đội quân mạnh hơn hẳn. Nếu nhân nhượng cả nguyên tắc độc lập, thì cũng không còn gì để giữ.",
  noi: "Cách nghĩ này nối với Trung ương 8 (câu 2): biết điều gì là cốt lõi thì mới dám nhường những điều còn lại.",
  mo: "Mười sáu tháng sau Cách mạng Tháng Tám là bài học hiếm có về việc một chính quyền yếu về vật chất tồn tại giữa nhiều kẻ thù mạnh. Lời giải nằm trong bốn chữ kháng chiến, kiến quốc.",
  ket: "Nhân nhượng mà không mất nguyên tắc, cứng rắn mà không liều lĩnh: đó là giá trị lớn nhất của đường lối 1945–1946.",
  sua: [
    "Đề cương ghi khẩu hiệu “Độc lập về chính trị, nhân nhượng về kinh tế” là với quân Anh. Theo giáo trình, đó là sách lược với <b>Pháp</b>.",
    "Đề cương ghi Lời kêu gọi phát lúc 7 giờ tối 20/12. Kháng chiến nổ ra khoảng 20 giờ ngày 19/12/1946, Lời kêu gọi được phát trên đài sáng 20/12/1946.",
    "Đề cương bỏ sót Hiệp ước Hoa – Pháp 28/2/1946. Thiếu mốc này thì không giải thích được vì sao ta chuyển từ hòa Tưởng sang hòa Pháp."
  ]
},
{
  n: 5, ch: 2, nam: "1960", ten: "Đại hội III", tap: 5,
  hoi: "Nội dung, ý nghĩa Đại hội đại biểu toàn quốc lần thứ III của Đảng (9/1960).",
  cot: "Một đất nước bị chia đôi, hai miền có hai nhiệm vụ khác nhau, nhưng chung một mục tiêu là thống nhất. Đại hội III biến tình thế bị chia cắt thành một chiến lược.",
  boi: [
    ["Thế giới", "Phong trào giải phóng dân tộc ở Á, Phi, Mỹ Latinh dâng cao. Ngược lại, bất đồng Liên Xô – Trung Quốc gây chia rẽ trong phong trào cộng sản."],
    ["Trong nước", "Sau Hiệp định Giơ-ne-vơ 1954, tổng tuyển cử thống nhất không diễn ra. Miền Bắc khôi phục kinh tế, bước vào xây dựng chủ nghĩa xã hội. Miền Nam có phong trào Đồng khởi (1959–1960), cách mạng chuyển sang thế tiến công."],
    ["Đại hội", "Từ 5 đến 10/9/1960 tại Hà Nội. Là đại hội xây dựng chủ nghĩa xã hội ở miền Bắc và đấu tranh hòa bình thống nhất nước nhà."]
  ],
  nd: [
    ["Đường lối chung", "Tiến hành <b>đồng thời</b> hai chiến lược: cách mạng xã hội chủ nghĩa ở miền Bắc, cách mạng dân tộc dân chủ nhân dân ở miền Nam."],
    ["Mục tiêu chung", "Giải phóng miền Nam, hòa bình, thống nhất đất nước."],
    ["Miền Bắc", "Căn cứ địa của cả nước, hậu phương lớn. Giữ vai trò <b>quyết định nhất</b> đối với toàn bộ cách mạng và sự nghiệp thống nhất."],
    ["Miền Nam", "Tiền tuyến lớn. Giữ vai trò <b>quyết định trực tiếp</b> đối với việc đánh đổ ách thống trị của Mỹ và tay sai."],
    ["Hòa bình và thống nhất", "Kiên trì con đường hòa bình, nhưng luôn sẵn sàng. Nếu Mỹ và tay sai gây chiến tranh thì cả nước đứng lên đánh."],
    ["Triển vọng", "Cuộc đấu tranh gay go, gian khổ, phức tạp, lâu dài, nhưng nhất định thắng lợi."],
    ["Xây dựng miền Bắc", "Từ nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội, bỏ qua giai đoạn phát triển tư bản chủ nghĩa. Cải tạo đi đôi với xây dựng. Công nghiệp hóa là nhiệm vụ trung tâm. Có cách mạng tư tưởng và văn hóa. Kế hoạch 5 năm lần thứ nhất 1961–1965."]
  ],
  bang: ["Miền Bắc", "Miền Nam", [
    ["Cách mạng xã hội chủ nghĩa", "Cách mạng dân tộc dân chủ nhân dân"],
    ["Hậu phương lớn", "Tiền tuyến lớn"],
    ["Vai trò quyết định nhất", "Vai trò quyết định trực tiếp"],
    ["Xây dựng tiềm lực, chi viện", "Trực tiếp đánh đổ ách thống trị"]
  ]],
  yn: [
    ["Giải một bài toán chưa có tiền lệ", "Trong một nước, một Đảng lãnh đạo cùng lúc hai cuộc cách mạng khác nhau. Đây là nét sáng tạo nổi bật nhất."],
    ["Giương cao hai ngọn cờ", "Độc lập dân tộc và chủ nghĩa xã hội. Nhờ vậy vừa phát huy sức mạnh cả nước, vừa tranh thủ được Liên Xô và Trung Quốc dù hai nước bất đồng."],
    ["Độc lập, tự chủ về đường lối", "Không vì sức ép bên ngoài mà bỏ miền Nam, cũng không vì miền Nam mà bỏ xây dựng miền Bắc."],
    ["Cơ sở cho thắng lợi 1975", "Quan hệ hậu phương – tiền tuyến được xác định từ đây, chuẩn bị cho kháng chiến chống Mỹ."]
  ],
  neu: "Chỉ lo miền Bắc thì nguy cơ chia cắt kéo dài. Chỉ lo miền Nam thì không có hậu phương để đánh lâu dài. Đường lối đồng thời giữ cho hai miền là điều kiện của nhau.",
  noi: "Cùng trục độc lập dân tộc gắn với chủ nghĩa xã hội của câu 1. Mô hình kinh tế xây dựng ở miền Bắc lúc này, khi áp dụng ra cả nước sau 1975, sẽ là nguyên nhân của khủng hoảng ở câu 6.",
  mo: "Làm thế nào để một dân tộc bị chia làm hai vẫn đi chung một con đường? Đại hội III, tháng 9/1960, trả lời câu hỏi ấy bằng đường lối tiến hành đồng thời hai chiến lược cách mạng.",
  ket: "Đại hội III biến vĩ tuyến 17 từ một đường chia cắt thành ranh giới phân công giữa hậu phương và tiền tuyến của cùng một cuộc đấu tranh.",
  sua: ["Câu về tính chất Đại hội trong đề cương bị thiếu chữ. Nguyên ý là đại hội xây dựng chủ nghĩa xã hội ở miền Bắc và đấu tranh hòa bình <b>thống nhất</b> nước nhà."]
},
{
  n: 6, ch: 3, nam: "1979–1986", ten: "Ba bước đột phá đổi mới kinh tế", tap: 6,
  hoi: "Nội dung cơ bản và ý nghĩa của ba bước đột phá đổi mới kinh tế của Đảng thể hiện tại: Hội nghị Trung ương 6 (8/1979), Hội nghị Trung ương 8 (6/1985) và Hội nghị Bộ Chính trị (8/1986).",
  cot: "Đổi mới không bật ra trong một ngày. Nó đi từ cởi trói sản xuất, sang phá cơ chế bao cấp, rồi tới thay đổi quan niệm về nền kinh tế. Mỗi bước đều học từ thực tiễn, kể cả từ thất bại.",
  boi: [
    ["Sau 1975", "Hậu quả chiến tranh nặng nề. Mô hình kế hoạch hóa tập trung, bao cấp được áp dụng ra cả nước."],
    ["Khủng hoảng", "Hợp tác xã thiếu động lực, ruộng bỏ hoang, hàng hóa khan hiếm. Chiến tranh biên giới và bao vây cấm vận làm khó khăn thêm chồng chất."],
    ["Thực tiễn đi trước", "Nông dân nhiều nơi khoán chui. Điều bị coi là sai lại cho ra nhiều thóc hơn."]
  ],
  nd: [
    ["Bước 1 · Trung ương 6 khóa IV (8/1979)", "<b>Làm cho sản xuất bung ra.</b> Ổn định nghĩa vụ lương thực 5 năm, phần vượt được bán cho Nhà nước hoặc lưu thông tự do. Khuyến khích tận dụng đất hoang. Phân phối theo lao động, bỏ chia theo định suất. Xóa ngăn sông cấm chợ."],
    ["Cụ thể hóa bước 1", "Chỉ thị 100-CT/TW (13/1/1981) khoán sản phẩm đến nhóm và người lao động. Quyết định 25-CP và 26-CP (21/1/1981) mở quyền chủ động cho xí nghiệp quốc doanh, trả lương khoán, lương sản phẩm, tiền thưởng."],
    ["Bước 2 · Trung ương 8 khóa V (6/1985)", "<b>Xóa cơ chế tập trung quan liêu, hành chính, bao cấp</b>, lấy giá – lương – tiền làm khâu đột phá. Tính đúng, tính đủ chi phí. Chuyển sang hạch toán, kinh doanh xã hội chủ nghĩa. Thừa nhận sản xuất hàng hóa và quy luật của nó."],
    ["Thực hiện bước 2", "Tháng 9/1985 tổng điều chỉnh giá – lương – tiền, có đổi tiền. Cuộc cải cách không thành công, lạm phát phi mã."],
    ["Bước 3 · Bộ Chính trị khóa V (8/1986)", "<b>Kết luận về ba quan điểm kinh tế.</b> Cơ cấu: nông nghiệp là mặt trận hàng đầu, tập trung lương thực thực phẩm, hàng tiêu dùng, hàng xuất khẩu, công nghiệp nặng có chọn lọc. Cải tạo: thừa nhận nền kinh tế nhiều thành phần là đặc trưng của thời kỳ quá độ. Cơ chế: kế hoạch hóa đi cùng quan hệ hàng hóa – tiền tệ, cơ sở được tự chủ."]
  ],
  bang: ["Bước đột phá", "Chạm tới tầng nào?", [
    ["8/1979: cho sản xuất bung ra", "Động lực: người làm được hưởng phần mình làm ra"],
    ["6/1985: bỏ bao cấp", "Cơ chế: giá cả phải nói thật"],
    ["8/1986: nhiều thành phần kinh tế", "Quan niệm: thế nào là nền kinh tế thời quá độ"]
  ]],
  yn: [
    ["Từng bước", "<b>1979</b> mở đầu đổi mới tư duy kinh tế, khơi lại động lực từ cơ sở. <b>1985</b> dứt khoát với cơ chế bao cấp. <b>1986</b> định hướng trực tiếp cho văn kiện Đại hội VI."],
    ["Chung cả ba", "Tư duy đổi từ ngọn đến gốc: từ sửa chính sách, sửa cơ chế, tới sửa quan niệm. Chuẩn bị lý luận và thực tiễn cho Đổi mới toàn diện."],
    ["Vai trò của nhân dân", "Sáng kiến đến từ dưới lên. Đảng lắng nghe, tổng kết rồi nâng thành chủ trương."],
    ["Giá trị của thất bại", "Cú vấp giá – lương – tiền 1985 chứng minh sửa từng mảnh là không đủ, phải đổi mới toàn bộ quan niệm."]
  ],
  neu: "Không có ba lần tìm tòi này, Đại hội VI khó có đủ bằng chứng và sự đồng thuận để dứt khoát với mô hình cũ.",
  noi: "Ba bước này là con đường đi tới Đại hội VI (câu 7). Hãy viết theo trục động lực – cơ chế – quan niệm, tránh kể ba hội nghị rời nhau.",
  mo: "Trước khi trở thành đường lối, Đổi mới đã là những cuộc thử nghiệm, có bước thành công, có bước trả giá. Ba bước đột phá 1979, 1985, 1986 ghi lại quá trình ấy.",
  ket: "Giá trị chung của ba bước là một cách làm: lấy thực tiễn làm thước đo, sai thì sửa, và sửa đến tận gốc.",
  sua: [
    "Đề cương viết khoán chui bắt đầu từ cuối 1979. Hiện tượng này có từ trước, tiêu biểu là khoán hộ ở Vĩnh Phúc những năm 1966–1968.",
    "Đề cương dùng cụm “kinh tế thị trường” cho năm 1981 và 1985. Lúc đó Đảng mới nói đến sản xuất hàng hóa và hạch toán kinh doanh xã hội chủ nghĩa. “Kinh tế thị trường định hướng xã hội chủ nghĩa” được nêu chính thức tại Đại hội IX (2001)."
  ]
},
{
  n: 7, ch: 3, nam: "1986", ten: "Đại hội VI và đường lối Đổi mới", tap: 7,
  hoi: "Hoàn cảnh lịch sử, nội dung và ý nghĩa của đường lối đổi mới về kinh tế tại Đại hội đại biểu toàn quốc lần thứ VI của Đảng (12/1986).",
  cot: "Đại hội dám nhìn thẳng vào sự thật, nhận sai trước dân, rồi đổi cách nghĩ về kinh tế: thừa nhận nhiều thành phần, thừa nhận hàng hóa và thị trường.",
  boi: [
    ["Thế giới", "Cách mạng khoa học – kỹ thuật phát triển nhanh, các nước chạy đua về kinh tế. Các nước xã hội chủ nghĩa trì trệ và tìm đường cải cách, cải tổ. Liên Xô bắt đầu cải tổ từ 1985."],
    ["Trong nước", "Khủng hoảng kinh tế – xã hội trầm trọng. Lạm phát năm 1986 lên tới 774,7%. Lương thực, hàng tiêu dùng khan hiếm. Đất nước bị bao vây, cấm vận. Cải cách giá – lương – tiền thất bại."],
    ["Đại hội", "Từ 15 đến 18/12/1986 tại Hà Nội, bầu Nguyễn Văn Linh làm Tổng Bí thư."]
  ],
  nd: [
    ["Nhìn thẳng vào sự thật", "Đánh giá đúng sự thật, nói rõ sự thật. Chỉ ra sai lầm nghiêm trọng, kéo dài về chủ trương, chính sách lớn, chỉ đạo chiến lược và tổ chức thực hiện. Căn bệnh là chủ quan duy ý chí, nóng vội."],
    ["Bốn bài học", "(1) Lấy dân làm gốc. (2) Xuất phát từ thực tế, tôn trọng quy luật khách quan. (3) Kết hợp sức mạnh dân tộc với sức mạnh thời đại. (4) Chăm lo xây dựng Đảng."],
    ["Chủ trương kinh tế", "Phát triển nhất quán kinh tế nhiều thành phần. Xóa cơ chế tập trung quan liêu, bao cấp, chuyển sang hạch toán kinh doanh, kết hợp kế hoạch với thị trường."],
    ["Ba chương trình kinh tế lớn", "Lương thực – thực phẩm, hàng tiêu dùng, hàng xuất khẩu."],
    ["Năm phương hướng lớn", "Bố trí lại cơ cấu sản xuất. Điều chỉnh cơ cấu đầu tư, củng cố quan hệ sản xuất. Sử dụng và cải tạo đúng đắn các thành phần kinh tế. Đổi mới cơ chế quản lý, phát huy khoa học – kỹ thuật. Mở rộng kinh tế đối ngoại."],
    ["Các thành phần kinh tế", "Kinh tế xã hội chủ nghĩa (quốc doanh, tập thể), tiểu sản xuất hàng hóa, tư bản tư nhân, tư bản nhà nước, kinh tế tự nhiên tự cấp tự túc."],
    ["Kinh tế đối ngoại", "Khuyến khích nước ngoài và Việt kiều đầu tư, ưu tiên ngành kỹ thuật cao và hàng xuất khẩu."]
  ],
  bang: ["Cách nghĩ cũ", "Cách nghĩ từ Đại hội VI", [
    ["Ưu tiên công nghiệp nặng", "Nông nghiệp là mặt trận hàng đầu"],
    ["Chỉ quốc doanh và tập thể", "Nhiều thành phần cùng tồn tại"],
    ["Kế hoạch là mệnh lệnh", "Kế hoạch kết hợp thị trường"],
    ["Hướng nội, khép kín", "Mở rộng kinh tế đối ngoại"]
  ]],
  yn: [
    ["Bước ngoặt của thời kỳ quá độ", "Khởi xướng đổi mới toàn diện, lấy kinh tế làm trọng tâm. Mở đường để đất nước ra khỏi khủng hoảng."],
    ["Giá trị của sự trung thực", "Một đảng cầm quyền công khai nhận sai đã lấy lại niềm tin. Đổi mới bắt đầu từ thái độ với sự thật, rồi mới tới chính sách."],
    ["Trả lại vai trò chủ thể cho dân", "Người dân được sản xuất, buôn bán, làm giàu hợp pháp. Năng lượng bị nén lâu năm được giải phóng."],
    ["Kiểm chứng bằng kết quả", "Năm 1989, Việt Nam từ nước thiếu ăn trở thành nước xuất khẩu gạo."],
    ["Hạn chế", "Chưa tìm ra giải pháp hiệu quả tháo gỡ tình trạng rối ren trong phân phối, lưu thông."]
  ],
  neu: "Kéo dài cơ chế cũ thêm vài năm, nước ta sẽ bước vào lúc Liên Xô tan rã (1991) với một nền kinh tế kiệt quệ và không còn nguồn viện trợ.",
  noi: "Kết tinh ba bước đột phá (câu 6), mở ra công nghiệp hóa kiểu mới (câu 8) và kinh tế tư nhân (câu 11). Đây là câu bản lề của cả chương 3.",
  mo: "Khó nhất với một đảng cầm quyền là nói với dân rằng mình đã sai. Đại hội VI làm điều đó, và đường lối Đổi mới bắt đầu từ chính sự trung thực ấy.",
  ket: "Di sản sâu nhất của Đại hội VI là một thái độ: nhìn thẳng vào sự thật, tôn trọng quy luật và tin ở dân.",
  sua: [
    "Đề cương viết “sau đảo chính của Goócbachốp, 1987”. Ông lên lãnh đạo Liên Xô năm 1985 và khởi xướng cải tổ. Cuộc đảo chính năm 1991 là nhằm <b>chống</b> ông.",
    "Liên Xô sụp đổ năm 1991, sau Đại hội VI năm năm. Đừng đưa vào hoàn cảnh ra đời của Đại hội VI.",
    "“Kinh tế tư bản tư sản” trong đề cương cần sửa thành kinh tế tư bản tư nhân."
  ]
},
{
  n: 8, ch: 3, nam: "1996", ten: "Quan điểm công nghiệp hóa của Đại hội VIII", tap: 8,
  hoi: "Các quan điểm về công nghiệp hóa của Đảng được nêu tại Đại hội đại biểu toàn quốc lần thứ VIII (1996).",
  cot: "Công nghiệp hóa không còn là việc riêng của Nhà nước theo mệnh lệnh kế hoạch. Nó là việc của toàn dân, lấy con người làm gốc, khoa học làm động lực, hiệu quả làm thước đo.",
  boi: [
    ["Thế giới", "Nguy cơ chiến tranh thế giới giảm nhưng xung đột cục bộ còn nhiều. Cách mạng khoa học – công nghệ và quốc tế hóa kinh tế tăng nhanh."],
    ["Trong nước", "Sau 10 năm Đổi mới, đất nước ra khỏi khủng hoảng kinh tế – xã hội, phá được thế bao vây, tạo tiền đề về vốn, nhân lực, quan hệ quốc tế để đẩy mạnh công nghiệp hóa."],
    ["Bốn nguy cơ", "Tụt hậu xa hơn về kinh tế, diễn biến hòa bình, quan liêu tham nhũng, chệch hướng xã hội chủ nghĩa."],
    ["Đại hội", "Từ 28/6 đến 1/7/1996 tại Hà Nội, 1.198 đại biểu thay mặt gần 2 triệu 130 nghìn đảng viên."]
  ],
  nd: [
    ["1 · Độc lập tự chủ đi đôi với mở rộng hợp tác quốc tế", "Đa phương hóa, đa dạng hóa quan hệ. Nguồn lực trong nước là chính, tranh thủ tối đa nguồn lực bên ngoài."],
    ["2 · Sự nghiệp của toàn dân, mọi thành phần kinh tế", "Kinh tế nhà nước giữ vai trò chủ đạo. Trước đây Nhà nước làm theo chỉ tiêu pháp lệnh, nay nhiều chủ thể cùng làm, nguồn lực phân bổ chủ yếu theo thị trường."],
    ["3 · Phát huy nguồn lực con người", "Là yếu tố cơ bản cho phát triển nhanh và bền vững. Tăng trưởng gắn với cải thiện đời sống, văn hóa, giáo dục, công bằng xã hội, môi trường."],
    ["4 · Khoa học và công nghệ là động lực", "Kết hợp công nghệ truyền thống với hiện đại, tranh thủ đi nhanh vào hiện đại ở những khâu quyết định."],
    ["5 · Hiệu quả kinh tế là tiêu chuẩn cơ bản", "Dùng để chọn phương án phát triển, dự án đầu tư, công nghệ. Ưu tiên quy mô vừa và nhỏ, công nghệ tiên tiến, thu hồi vốn nhanh, kèm một số công trình lớn thật cần thiết."],
    ["6 · Kết hợp kinh tế với quốc phòng, an ninh", "Kinh tế mạnh để giữ nước, đất nước yên để làm kinh tế. Hai nhiệm vụ chiến lược xây dựng và bảo vệ Tổ quốc."]
  ],
  bang: ["Công nghiệp hóa trước Đổi mới", "Công nghiệp hóa từ Đại hội VIII", [
    ["Nhà nước làm, theo chỉ tiêu pháp lệnh", "Toàn dân, mọi thành phần cùng làm"],
    ["Thiên về công nghiệp nặng, quy mô lớn", "Chọn theo hiệu quả, ưu tiên vừa và nhỏ"],
    ["Khép kín, dựa vào viện trợ và đất đai, lao động", "Mở cửa, dựa vào con người và khoa học"],
    ["Chỉ nói công nghiệp hóa", "Gắn công nghiệp hóa với hiện đại hóa"]
  ]],
  yn: [
    ["Chuyển giai đoạn", "Khẳng định đất nước đã ra khỏi khủng hoảng, chuyển sang thời kỳ đẩy mạnh công nghiệp hóa, hiện đại hóa."],
    ["Rút bài học từ quá khứ", "Mỗi quan điểm trả lời một sai lầm cũ: ôm đồm, duy ý chí, lãng phí, khép kín. Thấy được điều này là hiểu câu hỏi."],
    ["Đặt con người vào trung tâm", "Máy móc mua được, người biết dùng máy thì phải tự đào tạo."],
    ["Nền cho hội nhập", "Tạo cơ sở cho các bước phát triển về sau: kinh tế thị trường định hướng xã hội chủ nghĩa, hội nhập quốc tế, kinh tế tri thức."]
  ],
  neu: "Ra khỏi khủng hoảng mà không có hướng đi tiếp thì dễ hài lòng với việc đủ ăn, trong khi các nước xung quanh đã đi xa. Tụt hậu chính là nguy cơ hàng đầu Đại hội nêu ra.",
  noi: "Câu 7 trả lời làm sao thoát khủng hoảng, câu 8 trả lời thoát rồi thì đi đâu. Quan điểm 2 dẫn thẳng tới kinh tế tư nhân (câu 11), quan điểm 3 dẫn tới văn hóa (câu 9).",
  mo: "Mười năm Đổi mới đưa đất nước ra khỏi khủng hoảng. Câu hỏi của năm 1996 là đi tiếp bằng cách nào để không lặp lại sai lầm cũ. Sáu quan điểm về công nghiệp hóa là câu trả lời.",
  ket: "Sáu quan điểm gộp lại thành một cách nghĩ mới: công nghiệp hóa là nâng năng lực của cả một dân tộc, chứ không chỉ xây thêm nhà máy.",
  sua: [
    "Đề cương ghi Đại hội VI năm “1968” và Đại hội VIII năm “1966”. Đúng là <b>1986</b> và <b>1996</b>.",
    "“Kinh tế tri thức” được đề cập nhiều từ Đại hội IX, X. Nếu dùng, hãy viết ở phần liên hệ về sau, đừng viết như nội dung của Đại hội VIII."
  ]
},
{
  n: 9, ch: 3, nam: "1998", ten: "Quan điểm văn hóa của Trung ương 5 khóa VIII", tap: 9,
  hoi: "Các quan điểm về văn hóa của Đảng tại Hội nghị Trung ương 5 khóa VIII (1998).",
  cot: "Khi đất nước bắt đầu giàu lên và mở cửa, câu hỏi trở thành: giàu lên để trở thành ai? Văn hóa được đặt vào chỗ nền tảng, mục tiêu và động lực.",
  boi: [
    ["Trong nước", "Kinh tế tăng trưởng, đời sống khá lên. Mặt trái của thị trường lộ ra: lối sống thực dụng, xói mòn đạo đức, tệ nạn, thương mại hóa văn hóa."],
    ["Quốc tế", "Giao lưu mở rộng đem tới tinh hoa nhân loại, kèm theo sản phẩm độc hại và nguy cơ phai nhạt bản sắc."],
    ["Nghị quyết", "Hội nghị Trung ương 5 khóa VIII ban hành Nghị quyết 03-NQ/TW ngày 16/7/1998 về xây dựng và phát triển nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc."]
  ],
  nd: [
    ["1 · Nền tảng tinh thần của xã hội", "Văn hóa vừa là mục tiêu, vừa là động lực thúc đẩy phát triển kinh tế – xã hội."],
    ["2 · Tiên tiến, đậm đà bản sắc dân tộc", "<b>Tiên tiến:</b> yêu nước, tiến bộ, cốt lõi là độc lập dân tộc và chủ nghĩa xã hội, tất cả vì con người. <b>Bản sắc:</b> những giá trị bền vững của cộng đồng các dân tộc Việt Nam, vun đắp qua lịch sử dựng nước và giữ nước."],
    ["3 · Thống nhất mà đa dạng", "Văn hóa của cộng đồng 54 dân tộc. Mỗi dân tộc có sắc thái riêng, làm phong phú nền văn hóa chung."],
    ["4 · Sự nghiệp của toàn dân do Đảng lãnh đạo", "Đội ngũ trí thức giữ vai trò quan trọng trong sáng tạo, truyền bá và phản biện."],
    ["5 · Văn hóa là một mặt trận", "Là sự nghiệp cách mạng lâu dài, đòi hỏi ý chí cách mạng và sự kiên trì, thận trọng. Xây đi đôi với chống, lấy xây làm chính."]
  ],
  bang: ["Hai chữ dễ hiểu nhầm", "Hiểu cho đúng", [
    ["Tiên tiến", "Không phải chạy theo phương Tây, mà là tiến bộ, nhân văn, vì con người"],
    ["Bản sắc", "Không phải giữ nguyên mọi cái cũ. Hủ tục thì phải bỏ"],
    ["Thống nhất", "Không phải đồng nhất. 54 dân tộc, 54 sắc thái"],
    ["Mặt trận", "Không phải cấm đoán là chính. Lấy cái đẹp dẹp cái xấu"]
  ]],
  yn: [
    ["Đặt văn hóa ngang kinh tế, chính trị", "Văn hóa không còn là phần trang trí khi đã dư dả. Nó quyết định chất lượng của phát triển."],
    ["Lời cảnh báo cho thời mở cửa", "Kinh tế tụt lại còn đuổi kịp được, bản sắc đã mất thì khó tìm lại."],
    ["Văn kiện nền móng", "Thường được xem là chiến lược văn hóa của thời kỳ Đổi mới, cơ sở cho các nghị quyết sau, như Nghị quyết 33 (2014) về văn hóa và con người."],
    ["Ý nghĩa hôm nay", "Thời mạng xã hội, sức đề kháng văn hóa của mỗi người còn cần hơn năm 1998."]
  ],
  neu: "Nếu chỉ đo phát triển bằng tăng trưởng, một xã hội có thể giàu hơn mà con người lại nghèo đi về niềm tin và nhân cách.",
  noi: "Kế thừa Đề cương về văn hóa Việt Nam 1943 (dân tộc, khoa học, đại chúng). Trở thành một đặc trưng của xã hội xã hội chủ nghĩa trong Cương lĩnh 2011 (câu 10).",
  mo: "Một dân tộc có thể vay vốn, nhập máy, học công nghệ, nhưng không thể vay một tâm hồn. Hội nghị Trung ương 5 khóa VIII đặt câu hỏi văn hóa đúng vào lúc đất nước mở cửa.",
  ket: "Năm quan điểm cùng nói một điều: kinh tế cho biết ta có gì, văn hóa cho biết ta là ai.",
  sua: [
    "Đề cương để trống phần hoàn cảnh. Nội dung trên là phần viết bổ sung, hãy đối chiếu thêm với giáo trình.",
    "Đề cương nói sự thống nhất dựa vào “một tiếng nói chung”. Nên viết thận trọng hơn: các dân tộc có tiếng nói riêng, tiếng Việt là ngôn ngữ giao tiếp chung."
  ]
},
{
  n: 10, ch: 3, nam: "2011", ten: "Đặc trưng xã hội XHCN trong Cương lĩnh 2011", tap: 10,
  hoi: "Các đặc trưng của xã hội XHCN do nhân dân ta xây dựng được xác định trong Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH (bổ sung và phát triển năm 2011) được thông qua tại Đại hội XI (2011). Từ đó rút ra ý nghĩa của nó đối với quá trình đổi mới của nước ta hiện nay.",
  cot: "Từ 6 đặc trưng (1991) lên 8 đặc trưng (2011). Hai chỗ đáng chú ý nhất: chủ nhân của xã hội mở rộng thành “nhân dân”, và Nhà nước pháp quyền trở thành một đặc trưng.",
  boi: [
    ["Thế giới", "Hòa bình, hợp tác vẫn là xu thế lớn, nhưng xung đột, tranh chấp lãnh thổ, khủng hoảng kinh tế toàn cầu và biến đổi khí hậu diễn biến phức tạp."],
    ["Trong nước", "25 năm Đổi mới, 20 năm thực hiện Cương lĩnh 1991. Thực tiễn mới đòi hỏi nhận thức rõ hơn về chủ nghĩa xã hội Việt Nam."],
    ["Đại hội XI", "Từ 12 đến 19/1/2011 tại Hà Nội, thông qua Cương lĩnh bổ sung, phát triển."]
  ],
  nd: [
    ["1 · Dân giàu, nước mạnh, dân chủ, công bằng, văn minh", "<i>Bổ sung so với 1991.</i> Đưa dân chủ lên trước công bằng: dân chủ vừa là mục tiêu, vừa là động lực."],
    ["2 · Do nhân dân làm chủ", "<i>Điều chỉnh.</i> Trước là nhân dân lao động làm chủ. Nội hàm rộng hơn, mở cho đại đoàn kết toàn dân tộc."],
    ["3 · Kinh tế phát triển cao", "<i>Điều chỉnh.</i> Dựa trên lực lượng sản xuất hiện đại và <b>quan hệ sản xuất tiến bộ phù hợp</b>, thay cho chế độ công hữu về tư liệu sản xuất chủ yếu. Sở hữu chỉ là một trong ba mặt của quan hệ sản xuất."],
    ["4 · Văn hóa tiên tiến, đậm đà bản sắc dân tộc", "<i>Giữ nguyên</i> tinh thần năm 1991."],
    ["5 · Con người ấm no, tự do, hạnh phúc", "<i>Điều chỉnh.</i> Có điều kiện phát triển toàn diện. Bỏ cụm giải phóng khỏi áp bức, bóc lột, làm theo năng lực, hưởng theo lao động."],
    ["6 · Các dân tộc bình đẳng, đoàn kết, tôn trọng, giúp nhau cùng phát triển", "<i>Điều chỉnh.</i> Các dân tộc trong cộng đồng Việt Nam. Thêm chữ tôn trọng, cùng tiến bộ thành cùng phát triển."],
    ["7 · Nhà nước pháp quyền xã hội chủ nghĩa", "<i>Bổ sung.</i> Của nhân dân, do nhân dân, vì nhân dân, do Đảng Cộng sản lãnh đạo."],
    ["8 · Quan hệ hữu nghị, hợp tác với các nước trên thế giới", "<i>Điều chỉnh.</i> Trước là với nhân dân tất cả các nước."]
  ],
  bang: ["Cương lĩnh 1991", "Cương lĩnh 2011", [
    ["Nhân dân lao động làm chủ", "Nhân dân làm chủ"],
    ["Công hữu về tư liệu sản xuất chủ yếu", "Quan hệ sản xuất tiến bộ phù hợp"],
    ["Chưa có", "Dân giàu, nước mạnh, dân chủ, công bằng, văn minh"],
    ["Chưa có", "Nhà nước pháp quyền xã hội chủ nghĩa"]
  ]],
  yn: [
    ["Định hướng cho Đổi mới", "Vẽ rõ hơn hình dung về đích đến, để mỗi chính sách có chỗ đối chiếu: nó có làm dân giàu hơn, dân chủ hơn, công bằng hơn không?"],
    ["Mở đường cho thực tiễn kinh tế", "Cách nói quan hệ sản xuất tiến bộ phù hợp tạo cơ sở lý luận cho nhiều hình thức sở hữu, nhiều thành phần, trong đó có kinh tế tư nhân."],
    ["Củng cố đại đoàn kết", "Chữ nhân dân bao gồm cả trí thức, doanh nhân, đồng bào ở nước ngoài."],
    ["Yêu cầu hoàn thiện thể chế", "Nhà nước pháp quyền đòi hỏi quyền lực bị kiểm soát bằng pháp luật. Đây là nền để cải cách tư pháp, cải cách hành chính, chống tham nhũng."],
    ["Khẳng định sự kiên định có phát triển", "Mục tiêu giữ nguyên, nhận thức về con đường thì bổ sung từ thực tiễn. Chủ nghĩa xã hội được hiểu qua đời sống con người, bớt đi tính công thức."]
  ],
  neu: "Nếu giữ nguyên cách nói 1991, lý luận sẽ đi sau thực tiễn. Kinh tế nhiều thành phần đã phát triển mạnh mà mô hình vẫn chỉ nói tới công hữu.",
  noi: "Đặc trưng 3 nối với câu 7 và 11, đặc trưng 4 nối với câu 9, mục tiêu chung nối về câu 1. Đây là câu tốt nhất để thể hiện cái nhìn toàn môn.",
  mo: "Xã hội mà chúng ta muốn xây sẽ trông như thế nào? Cương lĩnh 2011 trả lời bằng tám đặc trưng, kết tinh từ hai mươi năm vừa đi vừa nhận thức lại.",
  ket: "Từ 6 lên 8 đặc trưng, điều thay đổi lớn nhất là cách nhìn: chủ nghĩa xã hội được đo bằng cuộc sống của con người.",
  sua: [
    "Hai đặc trưng mới được nêu lần đầu tại Đại hội X (2006), rồi Cương lĩnh 2011 chính thức đưa vào. Nên viết rõ là mới <b>so với Cương lĩnh 1991</b>.",
    "Đề cương không liệt kê đủ 8 đặc trưng (thiếu đặc trưng văn hóa) và để trống phần ý nghĩa. Cả hai đã được viết bổ sung ở trên."
  ]
},
{
  n: 11, ch: 3, nam: "2017", ten: "Kinh tế tư nhân là một động lực quan trọng", tap: 11,
  hoi: "Quan điểm của Đảng về phát triển kinh tế tư nhân trở thành một động lực quan trọng của nền kinh tế thị trường định hướng XHCN tại Hội nghị Trung ương 5 khóa XII (2017).",
  cot: "Từ đối tượng phải cải tạo, kinh tế tư nhân được thừa nhận, rồi được xem là một động lực quan trọng. Đó là ba mươi năm đổi cách nhìn về người dân làm ăn.",
  boi: [
    ["Đóng góp lớn nhưng vướng", "Kinh tế tư nhân phát triển mạnh, tạo phần lớn việc làm, nhưng chưa phát huy hết vai trò động lực. Đa số là hộ kinh doanh, doanh nghiệp nhỏ và siêu nhỏ."],
    ["Còn định kiến và rào cản", "Khó tiếp cận đất đai, vốn, thông tin. Chính sách chưa đồng bộ."],
    ["Mặt trái", "Cạnh tranh không lành mạnh, vi phạm pháp luật, lợi ích nhóm, nên cần khung pháp luật vừa khuyến khích vừa quản lý."],
    ["Nghị quyết", "Nghị quyết 10-NQ/TW ngày 3/6/2017."]
  ],
  nd: [
    ["Yêu cầu khách quan", "Phát triển kinh tế tư nhân lành mạnh theo cơ chế thị trường là yêu cầu khách quan, vừa cấp thiết vừa lâu dài."],
    ["Một động lực quan trọng", "Tạo thuận lợi để phát triển nhanh, bền vững, đa dạng, tăng cả số lượng, quy mô, chất lượng và tỷ trọng trong GDP."],
    ["Xóa rào cản, định kiến", "Khuyến khích hộ kinh doanh tự nguyện liên kết thành tổ chức hợp tác hoặc doanh nghiệp."],
    ["Phát huy mặt tích cực, ngăn mặt tiêu cực", "Tăng cường kiểm tra, giám sát, công khai, minh bạch."],
    ["Góp vốn, mua cổ phần", "Khuyến khích tư nhân tham gia khi doanh nghiệp nhà nước cổ phần hóa, Nhà nước thoái vốn."],
    ["Liên kết chuỗi giá trị", "Liên kết với kinh tế nhà nước, tập thể, doanh nghiệp có vốn nước ngoài để nhận chuyển giao công nghệ, quản trị hiện đại."],
    ["Mục tiêu bằng số", "Ít nhất 1 triệu doanh nghiệp năm 2020, hơn 1,5 triệu năm 2025, ít nhất 2 triệu năm 2030. Đóng góp khoảng 50%, 55%, rồi 60–65% GDP."]
  ],
  bang: ["Mốc", "Cách nhìn về kinh tế tư nhân", [
    ["Trước 1986", "Đối tượng phải cải tạo"],
    ["Đại hội VI (1986)", "Được thừa nhận trong nền kinh tế nhiều thành phần"],
    ["Đại hội X (2006)", "Một trong những động lực của nền kinh tế"],
    ["Trung ương 5 khóa XII (2017)", "Một động lực quan trọng"],
    ["Nghị quyết 68 của Bộ Chính trị (2025)", "Một động lực quan trọng nhất"]
  ]],
  yn: [
    ["Gỡ nút thắt tư tưởng", "Nói thẳng rằng phải xóa định kiến. Rào cản lớn nhất nhiều khi nằm trong cách nghĩ, trước cả luật."],
    ["Giải phóng nguồn lực trong dân", "Vốn, sáng kiến, tinh thần kinh doanh của hàng triệu hộ được khuyến khích đưa vào sản xuất."],
    ["Hoàn thiện lý luận", "Làm rõ hơn nền kinh tế thị trường định hướng xã hội chủ nghĩa: kinh tế nhà nước chủ đạo, kinh tế tư nhân là động lực, hai bên bổ sung cho nhau."],
    ["Nhìn từ thực tế", "Mốc 1 triệu doanh nghiệp năm 2020 không đạt đúng hạn. Chủ trương đúng vẫn cần thể chế đủ mạnh. Đó là một lý do có Nghị quyết 68 năm 2025."]
  ],
  neu: "Nền kinh tế sẽ phụ thuộc nhiều hơn vào khu vực nhà nước và vốn nước ngoài, còn sức dân, nguồn lực gần nhất, vẫn nằm yên.",
  noi: "Nối tiếp kinh tế nhiều thành phần (câu 6, 7), sự nghiệp của toàn dân (câu 8), và chữ “nhân dân” của Cương lĩnh 2011 (câu 10).",
  mo: "Hành trình của kinh tế tư nhân, từ chỗ bị cải tạo đến chỗ được gọi là động lực, phản chiếu hành trình đổi mới tư duy của Đảng về chính người dân.",
  ket: "Tin vào kinh tế tư nhân, xét đến cùng, là tin rằng người dân biết cách làm cho đời mình và đất nước khá lên, khi luật chơi công bằng.",
  sua: [
    "Đề cương có lỗi gõ “phát triển nhanh, bền vững, đa Đảng”. Đúng là <b>đa dạng</b>. Chép nhầm chỗ này trong bài thi rất tai hại.",
    "Đề cương không có phần ý nghĩa và các mục tiêu bằng số. Cả hai đã được bổ sung."
  ]
}
];
