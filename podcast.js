// Danh sách tập. Tập đã thu có file, giay và phan; tập chưa thu chỉ có dàn ý.
const TAP = [
  { n: 1, ten: "Tìm đường", cau: [1, 2], hoi: "Vì sao yêu nước thôi chưa đủ, và vì sao có lúc phải gác lại điều mình tin?" },
  { n: 2, ten: "Giữ nước", cau: [3, 4, 5], hoi: "Một chính quyền tay trắng đứng vững bằng cách nào, và một đất nước bị chia đôi đi chung đường ra sao?" },
  { n: 3, ten: "Nhìn thẳng vào sự thật", cau: [6, 7], hoi: "Điều gì khiến một đảng cầm quyền dám nói mình đã sai?" },
  { n: 4, ten: "Ai làm cho đất nước giàu lên?", cau: [8, 11], hoi: "Từ nhà máy theo lệnh đến tin vào người dân làm ăn, cách nghĩ đã đổi thế nào?" },
  { n: 5, ten: "Giàu lên để thành một xã hội thế nào?", cau: [9, 10], hoi: "Văn hóa, con người, pháp quyền, và sợi chỉ nối cả 11 câu. Kèm cách viết bài tự luận." }
];
// --- tập 1 ---
Object.assign(TAP[0], {
 "file": "audio/tap-1.mp3",
 "giay": 1083,
 "phan": [
  {
   "ten": "Một câu hỏi để mở đầu",
   "doan": [
    {
     "t": 0.4,
     "x": "Chào các bạn. Hôm nay chúng ta bắt đầu học môn Lịch sử Đảng, và tôi muốn xin các bạn một việc. Hãy tạm gấp cuốn đề cương lại."
    },
    {
     "t": 9.7,
     "x": "Nhiều người sợ môn này, vì nghĩ rằng nó là một dãy năm tháng và nghị quyết phải học thuộc. Nhưng hãy thử nghĩ thế này. Mỗi nghị quyết, trước khi nằm trong sách, từng là câu trả lời của những con người đang rất bối rối. Họ không biết mình sẽ thắng. Họ cũng không biết sau này có ai học về mình."
    },
    {
     "t": 31.0,
     "x": "Vậy thì cách học tốt nhất, là quay về đứng cạnh họ, và hỏi, lúc ấy, điều gì đang làm họ mất ngủ?"
    },
    {
     "t": 37.4,
     "x": "Tập này có hai câu chuyện. Một chuyện năm 1930, một chuyện năm 1941. Chuyện thứ nhất trả lời câu hỏi, vì sao yêu nước thôi chưa đủ. Chuyện thứ hai trả lời câu hỏi, vì sao có lúc người ta phải gác lại một điều mình rất tin."
    }
   ],
   "chot": "Học một văn kiện là tìm ra câu hỏi mà nó trả lời. Biết câu hỏi thì nội dung tự có lý do để nhớ."
  },
  {
   "ten": "Yêu nước thôi chưa đủ",
   "doan": [
    {
     "t": 55.9,
     "x": "Chúng ta lùi về cuối thế kỷ mười chín. Nước mất. Và ngay lập tức, có người đứng lên."
    },
    {
     "t": 63.4,
     "x": "Các văn thân, sĩ phu theo tiếng gọi Cần Vương, đánh Pháp để khôi phục ngai vàng. Họ rất dũng cảm, và họ thua. Rồi đến cụ Phan Bội Châu, cụ tìm sang Nhật, mong nhờ một nước châu Á đã mạnh lên. Cụ Phan Châu Trinh thì nghĩ khác, cụ muốn mở mang dân trí trước, dựa vào luật pháp của chính nước Pháp để đòi cải cách. Sau nữa là Việt Nam Quốc dân Đảng, với cuộc khởi nghĩa Yên Bái tháng hai năm 1930, cũng bị dập tắt trong máu."
    },
    {
     "t": 95.5,
     "x": "Các bạn để ý nhé. Những con người ấy không thiếu lòng yêu nước. Họ cũng không thiếu can đảm, có người bước lên máy chém mà vẫn hiên ngang. Vậy họ thiếu cái gì?"
    },
    {
     "t": 108.2,
     "x": "Cần Vương thiếu một mục tiêu còn sức gọi người, vì chế độ cũ đã không bảo vệ nổi dân. Con đường nhờ người ngoài thì phụ thuộc vào lòng tốt của người ngoài. Con đường cải cách thì trông chờ kẻ cai trị tự nới tay. Còn khởi nghĩa Yên Bái thì nổ ra, khi phần đông dân chúng còn đứng ở bên ngoài."
    },
    {
     "t": 132.0,
     "x": "Khi viết bài thi, các bạn sẽ gọi điều này là khủng hoảng về đường lối cứu nước. Nhưng đừng viết cụm từ ấy như một câu khẩu hiệu. Hãy hiểu rằng, đằng sau nó là mấy thế hệ người giỏi nhất, tốt nhất của đất nước, đã thử gần hết các cánh cửa mà họ nhìn thấy, và cửa nào cũng đóng."
    }
   ],
   "cau": "1",
   "chot": "Khủng hoảng đường lối nghĩa là có thừa lòng yêu nước và sự hy sinh, nhưng chưa có con đường nào đi tới nơi."
  },
  {
   "ten": "Ba ngọn cờ quá giống nhau",
   "doan": [
    {
     "t": 155.3,
     "x": "Đến cuối những năm 1920, một cánh cửa mới hé ra. Nguyễn Ái Quốc tìm đến chủ nghĩa Mác – Lênin, mở lớp đào tạo cán bộ ở Quảng Châu, in cuốn Đường Kách mệnh. Phong trào công nhân, nông dân trong nước lớn rất nhanh."
    },
    {
     "t": 171.6,
     "x": "Nhưng lớn nhanh thì sinh chuyện. Chỉ trong nửa sau năm 1929, trong nước có tới ba tổ chức cộng sản. Đông Dương Cộng sản Đảng. An Nam Cộng sản Đảng. Và Đông Dương Cộng sản Liên đoàn."
    },
    {
     "t": 185.8,
     "x": "Các bạn thử đặt mình vào vai một người thợ ở nhà máy sợi Nam Định lúc ấy. Hôm nay có người đến vận động anh, nói về độc lập, về quyền của thợ. Anh thấy đúng quá. Tuần sau, một người khác đến, cũng nói về độc lập, về quyền của thợ, nhưng lại bảo nhóm kia chưa phải là cộng sản thật. Anh sẽ nghĩ gì? Có lẽ anh về nhà, và không theo ai cả."
    },
    {
     "t": 211.0,
     "x": "Cái nguy của sự chia rẽ nằm ở đó. Nó không chỉ làm lực lượng nhỏ đi. Nó làm người ta mất lòng tin, đúng vào lúc cần lòng tin nhất."
    },
    {
     "t": 222.0,
     "x": "Vậy là đầu năm 1930, cách mạng Việt Nam có hai khoảng trống cùng lúc. Một khoảng trống về đường lối, là đi đường nào. Và một khoảng trống về tổ chức, là ai dẫn đi. Các bạn nhớ hai khoảng trống này, vì toàn bộ ý nghĩa của Cương lĩnh, chính là lấp hai khoảng trống ấy."
    }
   ],
   "cau": "1",
   "chot": "Bối cảnh cần viết được hai vế: khủng hoảng đường lối và chia rẽ tổ chức. Phần ý nghĩa sẽ đáp lại đúng hai vế này."
  },
  {
   "ten": "Một văn bản rất ngắn",
   "doan": [
    {
     "t": 242.1,
     "x": "Nguyễn Ái Quốc, với tư cách phái viên của Quốc tế Cộng sản, tới Hương Cảng. Từ mùng sáu tháng một đến mùng bảy tháng hai năm 1930, ông chủ trì hội nghị hợp nhất. Các tổ chức bỏ thành kiến cũ, lập ra một đảng duy nhất, lấy tên là Đảng Cộng sản Việt Nam."
    },
    {
     "t": 261.0,
     "x": "Hội nghị thông qua Chánh cương vắn tắt, Sách lược vắn tắt, cùng Chương trình tóm tắt và Điều lệ vắn tắt. Chánh cương và Sách lược hợp lại, chính là Cương lĩnh chính trị đầu tiên."
    },
    {
     "t": 275.5,
     "x": "Hãy để ý chữ vắn tắt. Chánh cương chỉ dài chừng ba trăm chữ, ngắn hơn một trang giấy thi của các bạn. Vì sao lại ngắn thế? Vì nó viết cho người phải giấu trong người, phải học thuộc, phải nói lại cho người không biết chữ. Ngắn, mà trả lời đủ những câu hỏi lớn nhất. Đi đâu? Đánh ai? Cùng với ai? Bằng cách nào? Ai dẫn đường?"
    },
    {
     "t": 301.6,
     "x": "Ta đi lần lượt nhé, và các bạn sẽ thấy, bảy nội dung trong đề cương thật ra chỉ là trả lời cho những câu hỏi ấy."
    }
   ],
   "cau": "1",
   "chot": "Nhớ bảy nội dung bằng các câu hỏi: đi đâu, làm gì trước, cùng ai, bằng cách nào, bạn bè ở đâu, ai dẫn đường, dựa vào lý luận nào."
  },
  {
   "ten": "Đi đâu, và làm gì trước",
   "doan": [
    {
     "t": 311.4,
     "x": "Câu hỏi thứ nhất, đi đâu? Cương lĩnh viết, làm tư sản dân quyền cách mạng và thổ địa cách mạng, để đi tới xã hội cộng sản."
    },
    {
     "t": 321.9,
     "x": "Nghe thì khó, nhưng ý rất rõ. Có hai chặng. Chặng đầu, giành độc lập và ruộng đất. Chặng sau, xây một xã hội không còn người bóc lột người. Điểm mới là hai chặng ấy nối liền nhau. Trước đó, người ta đánh Pháp, rồi sao nữa thì chưa rõ. Lần đầu tiên có một đường lối trả lời luôn cả câu, độc lập rồi thì đời người dân sẽ khác đi thế nào."
    },
    {
     "t": 348.8,
     "x": "Câu hỏi thứ hai, làm gì trước? Đánh đổ đế quốc Pháp và phong kiến, làm cho nước Nam hoàn toàn độc lập. Các bạn gạch chân giúp tôi ba chữ hoàn toàn độc lập, và để ý rằng, việc đánh đế quốc được đặt lên trước."
    },
    {
     "t": 365.4,
     "x": "Rồi văn bản ngắn ngủi ấy nói tiếp đến những chuyện rất đời thường. Nam nữ bình quyền. Ai cũng được đi học. Ngày làm tám giờ. Bỏ sưu thuế cho dân cày nghèo. Lấy ruộng của đế quốc chia cho họ."
    },
    {
     "t": 380.2,
     "x": "Tôi mong các bạn dừng ở đây một chút. Một chị công nhân phải làm việc từ tờ mờ sáng đến tối mịt, mà nghe thấy có người viết ra rằng, chị chỉ nên làm tám giờ một ngày. Với chị, độc lập không còn là một chữ xa xôi nữa. Nó là được về nhà sớm với con. Đó là lý do cùng nói hai tiếng độc lập, mà lần này, người nghèo đi theo."
    }
   ],
   "cau": "1",
   "chot": "Nét sâu nhất của Cương lĩnh: gắn độc lập của nước với đời sống của từng người dân."
  },
  {
   "ten": "Cùng với ai, và bằng cách nào",
   "doan": [
    {
     "t": 405.8,
     "x": "Câu hỏi thứ ba, cùng với ai? Cương lĩnh nói, công nhân và nông dân là gốc. Điều này dễ hiểu, vì họ đông nhất, và khổ nhất."
    },
    {
     "t": 414.4,
     "x": "Nhưng cái khéo nằm ở phần sau. Với tiểu tư sản, trí thức, trung nông, thì phải lôi kéo về phía mình. Với phú nông, trung tiểu địa chủ, tư bản An Nam, nếu họ chưa ra mặt phản cách mạng, thì lợi dụng, ít ra cũng làm cho họ đứng trung lập. Chỉ ai đã ra mặt chống lại, mới đánh đổ."
    },
    {
     "t": 436.5,
     "x": "Các bạn thấy không, đây là cách nghĩ của người hiểu xứ mình. Ở một nước thuộc địa, ông địa chủ nhỏ và anh tá điền có mâu thuẫn, nhưng cả hai đều mất nước. Cương lĩnh nhìn thấy điều chung ấy. Mầm của tư tưởng đại đoàn kết nằm ngay ở đây."
    },
    {
     "t": 456.0,
     "x": "Câu hỏi thứ tư, bằng cách nào? Bằng sức mạnh của quần chúng, bằng bạo lực cách mạng. Cứng ở nguyên tắc, là không đem lợi ích của công nông ra đổi lấy thỏa hiệp. Mềm ở cách làm, là tranh thủ mọi người có thể tranh thủ."
    },
    {
     "t": 472.5,
     "x": "Còn lại ba câu hỏi, ta đi nhanh hơn. Bạn bè ở đâu? Cách mạng Việt Nam là một bộ phận của cách mạng thế giới, phải liên lạc với các dân tộc bị áp bức, và với chính giai cấp vô sản Pháp. Nghĩa là, kẻ thù là chế độ thực dân, không phải người dân Pháp. Ai dẫn đường? Giai cấp vô sản, thông qua đảng của mình. Dựa vào lý luận nào? Chủ nghĩa Mác – Lênin, nhưng vận dụng vào một nước thuộc địa, chứ không bê nguyên về."
    }
   ],
   "cau": "1",
   "chot": "Lực lượng: lấy công nông làm gốc, tranh thủ tối đa các tầng lớp khác. Đây là mầm của đại đoàn kết dân tộc."
  },
  {
   "ten": "Ý nghĩa: vì sao nó quan trọng đến thế",
   "doan": [
    {
     "t": 503.1,
     "x": "Bây giờ đến phần nhiều điểm nhất, mà cũng hay bị viết sáo nhất. Ý nghĩa."
    },
    {
     "t": 507.6,
     "x": "Tôi bày cho các bạn một mẹo. Khi muốn hiểu ý nghĩa của một sự kiện, hãy thử bỏ nó ra khỏi lịch sử, xem cái gì sụp xuống."
    },
    {
     "t": 516.9,
     "x": "Bỏ hội nghị đầu năm 1930 đi. Ba tổ chức tiếp tục tranh giành từng chi bộ, người thợ Nam Định của chúng ta vẫn không biết theo ai. Lòng yêu nước vẫn đầy, nhưng chảy theo trăm ngả. Vậy ý nghĩa đầu tiên của Cương lĩnh, là chấm dứt cuộc khủng hoảng về đường lối và tổ chức. Các bạn thấy chưa, nó đáp đúng vào hai khoảng trống ta nói lúc đầu."
    },
    {
     "t": 543.2,
     "x": "Ý nghĩa thứ hai, về lý luận. Mác viết chủ yếu về các nước công nghiệp châu Âu. Còn ở đây là một nước thuộc địa, chín mươi phần trăm là nông dân. Cương lĩnh không chép lại. Nó đặt giải phóng dân tộc lên trước, và như thế là góp thêm vào kho lý luận một câu trả lời cho các nước thuộc địa."
    },
    {
     "t": 566.3,
     "x": "Ý nghĩa thứ ba, về thực tiễn. Mười lăm năm sau, tháng tám năm 1945, người dân cả nước đứng dậy. Cái tổ chức dẫn họ đi, và cái hướng mà họ đi, bắt đầu từ mấy trang giấy vắn tắt này."
    },
    {
     "t": 582.6,
     "x": "Nếu chỉ được nhớ một câu, hãy nhớ câu này. Cương lĩnh 1930 biến lòng yêu nước từ một tình cảm, thành một con đường."
    }
   ],
   "cau": "1",
   "chot": "Ý nghĩa viết theo ba tầng: chấm dứt khủng hoảng, đóng góp lý luận cho cách mạng thuộc địa, mở đường tới Cách mạng Tháng Tám."
  },
  {
   "ten": "Mười một năm đi vòng",
   "doan": [
    {
     "t": 593.6,
     "x": "Chúng ta sang câu chuyện thứ hai. Nhưng giữa hai chuyện có một khúc quanh mà đề cương nói rất ít, trong khi nó lại là chìa khóa."
    },
    {
     "t": 603.0,
     "x": "Chỉ tám tháng sau hội nghị hợp nhất, tháng mười năm 1930, Đảng có một văn kiện mới, là Luận cương chính trị. Luận cương có nhiều điểm đúng, nhưng nó đặt nặng đấu tranh giai cấp, chưa nêu bật được rằng, ở xứ này, mâu thuẫn lớn nhất là giữa cả dân tộc với đế quốc. Nó cũng e dè với các tầng lớp ngoài công nông. Cách nghĩ rộng rãi của Cương lĩnh, trong nhiều năm, bị xem là chưa đủ tính giai cấp."
    },
    {
     "t": 635.9,
     "x": "Tôi kể điều này không phải để chê ai. Những người viết Luận cương còn rất trẻ, rất tận tụy, nhiều người đã hy sinh trong tù. Tôi kể, để các bạn thấy rằng, đường lối đúng không tự nhiên được công nhận. Nó phải đi một vòng mười một năm, rồi mới trở về."
    },
    {
     "t": 657.0,
     "x": "Và nơi nó trở về, là một lán nhỏ giữa núi rừng Pác Bó."
    }
   ],
   "cau": "2",
   "chot": "Mạch ngầm nối câu 1 với câu 2: Cương lĩnh đặt dân tộc lên trước, Luận cương nghiêng về giai cấp, Trung ương 8 đưa dân tộc trở lại vị trí hàng đầu."
  },
  {
   "ten": "Một cổ hai tròng",
   "doan": [
    {
     "t": 662.0,
     "x": "Hãy nhìn thế giới lúc ấy. Tháng chín năm 1939, chiến tranh thế giới bùng nổ. Tháng sáu năm 1940, nước Pháp, cái đế quốc mà người Việt tưởng không gì đánh nổi, thua Đức chỉ sau vài tuần."
    },
    {
     "t": 677.5,
     "x": "Ở Đông Dương, tháng chín năm 1940, quân Nhật kéo vào. Chính quyền Pháp ở đây nhanh chóng nhượng bộ, rồi cùng Nhật cai trị. Người dân từ chỗ đeo một cái tròng, nay đeo hai. Pháp thu thuế, Nhật bắt nhổ lúa trồng đay. Nông dân khổ đã đành, mà người buôn bán, chủ xưởng, cả một số địa chủ cũng điêu đứng."
    },
    {
     "t": 702.4,
     "x": "Chính chỗ này là mấu chốt. Khi ách áp bức đè lên tất cả mọi người, thì điều chia rẽ họ, tự nhiên nhỏ lại. Điều chung, là mất nước, thì lớn lên."
    },
    {
     "t": 713.7,
     "x": "Cùng lúc đó, lòng dân đã sôi. Bắc Sơn, Nam Kỳ, Đô Lương, ba cuộc nổi dậy trong vòng chưa đầy nửa năm. Tất cả đều bị dìm trong máu. Người ta sẵn sàng chết, nhưng sức còn lẻ tẻ, và thời cơ chưa tới."
    },
    {
     "t": 729.3,
     "x": "Đầu năm 1941, Nguyễn Ái Quốc về nước, sau ba mươi năm xa Tổ quốc. Tháng năm, ông chủ trì Hội nghị Trung ương lần thứ tám."
    },
    {
     "t": 740.1,
     "x": "À, các bạn cẩn thận một chi tiết. Đức tấn công Liên Xô ngày hai mươi hai tháng sáu năm 1941, tức là sau hội nghị hơn một tháng. Nhiều đề cương viết nó thành bối cảnh của hội nghị. Các bạn đừng viết theo."
    }
   ],
   "cau": "2",
   "chot": "Dưới hai tầng áp bức, mọi giai cấp cùng mất quyền lợi. Vì thế mâu thuẫn dân tộc nổi lên trên mâu thuẫn giai cấp."
  },
  {
   "ten": "Gác lại một điều mình tin",
   "doan": [
    {
     "t": 756.2,
     "x": "Bây giờ, hãy hình dung cuộc họp ấy. Ngồi quanh đó là những người cộng sản. Họ vào Đảng vì tin rằng người cày phải có ruộng. Nhiều người đã ở tù vì niềm tin đó. Và hôm nay, họ phải quyết định, tạm gác khẩu hiệu cách mạng ruộng đất lại."
    },
    {
     "t": 773.1,
     "x": "Khó chứ. Gác một điều mình không tin thì dễ. Gác một điều mình rất tin, vì một điều còn lớn hơn, mới là khó."
    },
    {
     "t": 781.4,
     "x": "Lý lẽ của hội nghị rất thẳng. Nếu không giải phóng được dân tộc, thì quyền lợi của giai cấp, đến vạn năm cũng không đòi lại được. Nói theo cách của ta, khi cả ngôi nhà đang cháy, thì đừng cãi nhau xem ai ở phòng nào."
    },
    {
     "t": 798.5,
     "x": "Từ quyết định gốc ấy, những nội dung khác nối ra rất tự nhiên. Các bạn nghe xem có phải không nhé."
    },
    {
     "t": 805.7,
     "x": "Đã đặt dân tộc lên trên hết, thì phải tập hợp tất cả mọi người yêu nước. Thế là có Mặt trận Việt Minh, không phân biệt thợ thuyền, dân cày, phú nông, địa chủ, tư bản bản xứ."
    },
    {
     "t": 820.1,
     "x": "Đã là việc của dân tộc, thì mỗi dân tộc phải tự quyết lấy mình. Thế là vấn đề được giải quyết trong khuôn khổ từng nước, Việt Nam, Lào, Campuchia, mỗi nước một mặt trận riêng, mà vẫn đoàn kết với nhau."
    },
    {
     "t": 835.7,
     "x": "Đã là công của toàn dân, thì nhà nước sau này cũng phải là của toàn dân. Thế là không nói lập chính quyền Xô viết công nông nữa, mà nói lập nước Việt Nam Dân chủ Cộng hòa."
    },
    {
     "t": 847.9,
     "x": "Và đã muốn thắng, thì phải có lực lượng, có thời cơ. Thế là khởi nghĩa vũ trang trở thành nhiệm vụ trung tâm, đi từ khởi nghĩa từng phần, đến tổng khởi nghĩa."
    },
    {
     "t": 861.5,
     "x": "Sáu nội dung, nhưng chỉ có một gốc. Học như vậy, các bạn không cần học thuộc, vì ý này gọi ý kia."
    }
   ],
   "cau": "2",
   "chot": "Sáu nội dung mọc ra từ một gốc là giải phóng dân tộc trên hết: mâu thuẫn chủ yếu, nhiệm vụ, dân tộc tự quyết, Việt Minh, nhà nước của toàn dân, khởi nghĩa vũ trang."
  },
  {
   "ten": "Ý nghĩa: bốn năm trước mùa thu",
   "doan": [
    {
     "t": 869.3,
     "x": "Ta lại dùng mẹo cũ. Thử bỏ hội nghị này đi."
    },
    {
     "t": 872.4,
     "x": "Tháng tám năm 1945, Nhật đầu hàng Đồng minh. Ở Việt Nam, Pháp thì đã bị Nhật lật đổ từ tháng ba, Nhật thì vừa thua trận, còn quân Đồng minh thì chưa kịp vào. Một khoảng trống quyền lực mở ra, và nó chỉ mở trong vài tuần."
    },
    {
     "t": 889.0,
     "x": "Cơ hội như thế, có thể một trăm năm mới đến một lần. Nhưng cơ hội đến với mọi người như nhau. Vì sao có người nắm được? Vì họ đã có sẵn một mặt trận, có đội vũ trang, có khu căn cứ, có lá cờ, và có cả tên của nhà nước tương lai. Tất cả những thứ đó, được đặt nền từ tháng năm năm 1941."
    },
    {
     "t": 915.9,
     "x": "Vậy ý nghĩa lớn nhất của Hội nghị Trung ương tám, là có ý nghĩa quyết định đối với thắng lợi của Cách mạng Tháng Tám. Khi viết câu ấy, các bạn nhớ viết thêm vì sao, như ta vừa nói."
    },
    {
     "t": 930.3,
     "x": "Ý nghĩa thứ hai, hội nghị hoàn chỉnh sự chuyển hướng chiến lược, đã bắt đầu từ Hội nghị Trung ương sáu, tháng mười một năm 1939. Nó khắc phục hạn chế của Luận cương, và trở về với tinh thần của Cương lĩnh đầu tiên."
    },
    {
     "t": 949.5,
     "x": "Ý nghĩa thứ ba, tôi nghĩ là sâu nhất, là sự trưởng thành. Một tổ chức non trẻ thường nghĩ rằng, trung thành nghĩa là không bao giờ thay đổi. Một tổ chức trưởng thành thì phân biệt được, cái gì là đích, cái gì là đường. Đích thì giữ. Đường thì có thể đổi."
    }
   ],
   "cau": "2",
   "chot": "Ý nghĩa viết theo ba tầng: quyết định thắng lợi Tháng Tám, hoàn chỉnh sự chuyển hướng chiến lược, trưởng thành về tư duy."
  },
  {
   "ten": "Mang được gì về cho hôm nay",
   "doan": [
    {
     "t": 971.6,
     "x": "Nếu đề hỏi bài học, các bạn có thể viết bốn ý. Lợi ích dân tộc là trên hết. Kiên định mục tiêu, nhưng linh hoạt cách làm. Đại đoàn kết, mở rộng tới mức rộng nhất có thể. Và chuẩn bị sẵn để đón thời cơ."
    },
    {
     "t": 986.4,
     "x": "Phần liên hệ thì đừng viết chung chung. Hãy lấy một chuyện cụ thể. Ví dụ, khi nước ta mở cửa hội nhập, có những ngành phải chịu cạnh tranh gắt gao, lợi ích ngành này khác lợi ích ngành kia. Câu hỏi đặt ra vẫn là câu hỏi năm 1941. Lợi ích nào là lợi ích chung lâu dài, và ai sẽ được hỗ trợ khi phải nhường bước? Viết được như thế, người chấm sẽ biết là bạn hiểu, chứ không phải bạn thuộc."
    }
   ],
   "cau": "2",
   "chot": "Liên hệ nên có một tình huống cụ thể, và chỉ ra nó giống câu hỏi lịch sử ở chỗ nào."
  },
  {
   "ten": "Chốt lại tập một",
   "doan": [
    {
     "t": 1019.1,
     "x": "Trước khi chia tay, ta nối hai câu chuyện lại."
    },
    {
     "t": 1022.5,
     "x": "Năm 1930, những người yêu nước tìm ra một con đường chung. Năm 1941, chính họ dám điều chỉnh con đường ấy, để cả dân tộc cùng đi được. Lần đầu là gom lại. Lần sau là mở ra."
    },
    {
     "t": 1038.0,
     "x": "Các bạn thử làm một việc nhỏ. Tắt tập này đi, lấy một tờ giấy trắng, và viết ra hai câu. Câu thứ nhất, Cương lĩnh 1930 lấp những khoảng trống nào? Câu thứ hai, năm 1941, Đảng gác lại điều gì, và để giữ điều gì? Viết được hai câu ấy bằng lời của mình, là các bạn đã nắm xương sống của hai câu hỏi thi."
    },
    {
     "t": 1063.1,
     "x": "Ở tập sau, chúng ta sẽ đến với mùa thu năm 1945. Giành được chính quyền rồi, người ta mở kho bạc ra, và thấy nó gần như trống không. Một chính quyền tay trắng, đứng giữa mấy đội quân nước ngoài, thì sống bằng cách nào? Hẹn gặp lại các bạn."
    }
   ],
   "chot": "1930 là gom lại thành một con đường. 1941 là mở con đường ấy ra cho cả dân tộc."
  }
 ]
});
// --- hết 1 ---
// --- tập 2 ---
Object.assign(TAP[1], {
 "file": "audio/tap-2.mp3",
 "giay": 1007,
 "phan": [
  {
   "ten": "Mở kho bạc ra",
   "doan": [
    {
     "t": 0.4,
     "x": "Chào các bạn, chúng ta gặp lại nhau ở tập hai."
    },
    {
     "t": 3.4,
     "x": "Tập trước dừng ở mùa thu năm 1945. Cờ đỏ sao vàng bay khắp nơi, và ngày mùng hai tháng chín, bản Tuyên ngôn Độc lập được đọc ở Ba Đình. Nếu đây là một bộ phim, thì chữ hết sẽ hiện ra ở đó."
    },
    {
     "t": 20.0,
     "x": "Nhưng lịch sử không dừng ở cảnh đẹp nhất. Hãy hình dung buổi sáng hôm sau. Những người vừa tuyên bố độc lập ngồi vào bàn làm việc, và phải trả lời những câu hỏi rất trần trụi. Trong kho còn bao nhiêu tiền? Gần như không còn gì. Dân có gì ăn không? Nhiều nơi không. Có nước nào công nhận mình không? Chưa một nước nào."
    },
    {
     "t": 43.8,
     "x": "Giành chính quyền mất khoảng nửa tháng. Giữ được nó, mới là câu chuyện của tập này. Chúng ta sẽ đi qua ba câu hỏi thi, và cả ba xoay quanh một câu hỏi lớn. Khi trong tay có rất ít, thì nên giữ cái gì, và chịu mất cái gì?"
    }
   ],
   "chot": "Ba câu thi của tập này cùng một mạch: giành được rồi thì giữ bằng cách nào."
  },
  {
   "ten": "Ngàn cân treo sợi tóc",
   "doan": [
    {
     "t": 60.6,
     "x": "Câu ba hỏi về thuận lợi và khó khăn sau Cách mạng Tháng Tám. Hầu hết bài làm sẽ kẻ hai cột rồi liệt kê. Chúng ta đi cách khác, ta xem những khó khăn ấy nối với nhau thế nào."
    },
    {
     "t": 72.6,
     "x": "Bắt đầu từ cái đói. Mùa xuân năm ấy, khoảng hai triệu người đã chết vì đói. Hơn nửa ruộng đất bỏ hoang. Người còn sống thì yếu, mà người yếu thì không cày được, không cày được thì vụ sau lại đói. Cái đói tự nuôi chính nó."
    },
    {
     "t": 91.6,
     "x": "Rồi đến cái dốt. Hơn chín phần mười dân số không biết chữ. Các bạn thử nghĩ, một nước vừa tuyên bố rằng dân là chủ, mà người chủ ấy không đọc nổi tên ứng cử viên trên lá phiếu. Cho nên mù chữ khi ấy không chỉ là chuyện giáo dục. Nó là chuyện quyền làm chủ có thật hay không."
    },
    {
     "t": 111.4,
     "x": "Rồi đến kho tiền trống rỗng. Không có tiền thì không nuôi được quân, không mở được trường, không mua được gạo."
    },
    {
     "t": 121.1,
     "x": "Và trùm lên tất cả là giặc ngoài. Từ vĩ tuyến mười sáu ra Bắc, khoảng hai mươi vạn quân Tưởng Giới Thạch, kéo theo các nhóm Việt Quốc, Việt Cách. Từ vĩ tuyến mười sáu vào Nam, quân Anh, mở đường cho Pháp trở lại. Cả nước còn khoảng sáu vạn quân Nhật chưa giải giáp. Ngày hai mươi ba tháng chín, mới ba tuần sau lễ độc lập, súng Pháp đã nổ ở Sài Gòn."
    },
    {
     "t": 150.2,
     "x": "Đói thì khó đánh giặc. Dốt thì khó quản lý. Nghèo thì khó làm cả hai. Mà giặc thì không đợi. Đó mới thật sự là ngàn cân treo sợi tóc, không phải vì có nhiều khó khăn, mà vì chúng siết vào nhau."
    }
   ],
   "cau": "3",
   "chot": "Khi phân tích khó khăn, hãy chỉ ra vòng xoáy: đói, dốt, kho rỗng và giặc ngoài làm trầm trọng lẫn nhau."
  },
  {
   "ten": "Sợi tóc bện bằng gì",
   "doan": [
    {
     "t": 164.1,
     "x": "Vậy thuận lợi ở đâu?"
    },
    {
     "t": 165.7,
     "x": "Ở bên ngoài, chủ nghĩa phát xít vừa sụp đổ, Liên Xô lớn mạnh lên, và khắp Á, Phi, Mỹ Latinh, các dân tộc thuộc địa cùng đứng dậy. Gió đang đổi chiều. Nhưng các bạn nhớ, gió thuận không có nghĩa là có người chèo hộ. Không nước lớn nào công nhận ta cả."
    },
    {
     "t": 185.3,
     "x": "Ở trong nước, thuận lợi lớn nhất là một thứ không cân đo được. Đó là lòng dân. Một người hôm qua còn là dân nô lệ, hôm nay được gọi là công dân. Một người tá điền, lần đầu có người hỏi ý kiến anh về việc nước. Khi người ta được trao một phẩm giá mà cả đời chưa từng có, người ta sẽ giữ nó bằng mọi giá."
    },
    {
     "t": 211.3,
     "x": "Ta còn có Đảng, có Chủ tịch Hồ Chí Minh, có chính quyền từ trung ương tới làng xã, có lực lượng vũ trang đang lớn lên."
    },
    {
     "t": 221.3,
     "x": "Hãy so hai bên. Khó khăn thì nằm ở vật chất, ở trước mắt. Thuận lợi thì nằm ở lòng người, ở lâu dài. Nếu chỉ đếm súng và tiền, ai cũng đoán chính quyền này không sống nổi vài tháng. Nó đã sống. Điều ấy cho ta thấy, lòng dân không phải là một cách nói cho hay. Nó là một lực lượng có thật. Nhưng với một điều kiện, chính quyền phải biết làm gì với nó."
    }
   ],
   "cau": "3",
   "chot": "Khó khăn thiên về vật chất, trước mắt. Thuận lợi thiên về chính trị, tinh thần, lâu dài. Vì thế hiểm nghèo nhưng không tuyệt vọng."
  },
  {
   "ten": "Việc đầu tiên là cơm và chữ",
   "doan": [
    {
     "t": 248.6,
     "x": "Chính quyền đã làm gì? Ngày mùng ba tháng chín, một ngày sau lễ độc lập, Chính phủ họp phiên đầu. Và các bạn để ý, việc được nêu lên trước hết không phải là súng đạn. Mà là cứu đói, rồi diệt dốt."
    },
    {
     "t": 262.9,
     "x": "Ngày hai mươi lăm tháng mười một, Trung ương ra Chỉ thị Kháng chiến – Kiến quốc. Các bạn nhớ giúp tôi, đây là văn kiện trung tâm của câu bốn. Tên của nó đã nói hết. Kháng chiến là giữ nước. Kiến quốc là dựng nước. Hai việc làm cùng lúc, vì thiếu việc này thì việc kia không đứng được."
    },
    {
     "t": 285.4,
     "x": "Chỉ thị nói, mục tiêu vẫn là giải phóng dân tộc, nhưng lúc này là giữ vững độc lập. Nó nêu bốn nhiệm vụ. Củng cố chính quyền. Chống thực dân Pháp xâm lược. Bài trừ nội phản. Và cải thiện đời sống nhân dân."
    },
    {
     "t": 301.1,
     "x": "Chống đói thì làm thế nào? Nhà nào cũng có một cái hũ. Trước khi nấu cơm, bốc ra một nắm gạo, bỏ vào hũ, để dành cho người đói hơn mình. Một nắm gạo thì nhỏ. Nhưng khi triệu nhà cùng làm, nó vừa cứu người, vừa làm một việc khác lớn hơn. Nó dạy cho một dân tộc cảm giác rằng, chúng ta thuộc về nhau. Rồi tăng gia sản xuất, bỏ các thứ thuế vô lý, giảm tô, chia ruộng của đế quốc và Việt gian. Đầu năm 1946, nạn đói cơ bản được đẩy lùi."
    },
    {
     "t": 334.8,
     "x": "Chống dốt thì có Bình dân học vụ. Tối đến, sau một ngày làm lụng, ông bà, cha mẹ, con cái cùng ngồi đánh vần bên ngọn đèn dầu. Đến cuối năm 1946, hơn hai triệu rưỡi người biết đọc, biết viết."
    },
    {
     "t": 348.1,
     "x": "Viết đến đây trong bài thi, các bạn thêm cho tôi một câu. Chính quyền chứng minh rằng nó là của dân, không phải bằng lời hứa, mà bằng cơm và bằng chữ. Cho nên khi cần, dân mới đứng ra giữ nó."
    }
   ],
   "cau": "4",
   "chot": "Kháng chiến và kiến quốc là hai mặt của một việc: lo được đời sống cho dân thì dân mới bảo vệ chính quyền."
  },
  {
   "ten": "Lá phiếu đầu tiên",
   "doan": [
    {
     "t": 362.2,
     "x": "Còn một việc nữa, mà ý nghĩa của nó sâu hơn nhiều người nghĩ. Đó là bầu cử."
    },
    {
     "t": 368.1,
     "x": "Giữa lúc miền Nam đang đánh nhau, kho bạc trống không, người ta vẫn quyết tổ chức Tổng tuyển cử. Ngày mùng sáu tháng một năm 1946, người dân đủ mười tám tuổi, không phân biệt gái trai, giàu nghèo, đi bỏ phiếu. Hơn tám mươi chín phần trăm cử tri tham gia. Ở Nam Bộ, có nơi đi bầu dưới làn bom đạn, có cán bộ đã hy sinh để giữ hòm phiếu."
    },
    {
     "t": 395.3,
     "x": "Vì sao phải làm gấp, làm ngay lúc khó nhất?"
    },
    {
     "t": 397.9,
     "x": "Vì một chính quyền do cách mạng dựng lên, người ngoài có thể nói, đó chỉ là một nhóm người tự xưng. Còn một chính quyền do dân bầu ra, thì có tư cách để nói chuyện với bất kỳ nước nào. Lá phiếu hôm ấy biến khí thế của mùa thu, thành nền tảng pháp lý của một nhà nước."
    },
    {
     "t": 417.9,
     "x": "Ba trăm ba mươi ba đại biểu được bầu. Ngày mùng hai tháng ba, Quốc hội họp phiên đầu, lập Chính phủ chính thức. Ngày mùng chín tháng mười một, bản Hiến pháp đầu tiên được thông qua. Từ lúc ấy, nước Việt Nam mới không chỉ có lá cờ và bài hát. Nó có luật gốc của mình."
    }
   ],
   "cau": "4",
   "chot": "Tổng tuyển cử và Hiến pháp 1946 tạo nền tảng pháp lý, khiến chính quyền thành nhà nước do dân bầu ra."
  },
  {
   "ten": "Nhân nhượng để giữ cái không thể mất",
   "doan": [
    {
     "t": 439.2,
     "x": "Giờ ta đến phần căng thẳng nhất, cũng là phần hay bị nhớ nhầm nhất. Đối ngoại."
    },
    {
     "t": 444.3,
     "x": "Trước mặt là nhiều đội quân. Nếu đánh tất cả, thì chắc chắn thua. Vậy câu hỏi không phải là đánh hay không đánh, mà là, ai mới là kẻ nguy hiểm nhất?"
    },
    {
     "t": 455.1,
     "x": "Chỉ thị trả lời rất rõ. Kẻ thù chính là thực dân Pháp. Quân Tưởng thì tham, thì quấy phá, nhưng trước sau họ sẽ phải rút về, vì nội chiến bên nước họ. Còn Pháp thì muốn ở lại làm chủ. Một bên đến để lấy của. Một bên đến để lấy nước."
    },
    {
     "t": 473.3,
     "x": "Cho nên bước thứ nhất, hòa với Tưởng, để đánh Pháp ở miền Nam. Khẩu hiệu là Hoa – Việt thân thiện. Ta cung cấp lương thực cho họ, trong khi dân mình còn đói. Ta nhận tiền mất giá của họ. Ta nhường bảy mươi ghế trong Quốc hội cho các đảng thân Tưởng. Và tháng mười một năm 1945, Đảng tuyên bố tự giải tán, thật ra là rút vào hoạt động bí mật, để đối phương không còn cớ gây sự."
    },
    {
     "t": 504.6,
     "x": "Các bạn thử nghĩ xem, những người trong cuộc thấy thế nào? Chắc là đau. Nhưng hãy nhìn kỹ, họ nhường những gì. Gạo, tiền, ghế, cái tên. Và họ không nhường gì? Chính quyền."
    },
    {
     "t": 517.7,
     "x": "Rồi tình thế đổi. Ngày hai mươi tám tháng hai năm 1946, ở Trùng Khánh, Pháp và Tưởng ký với nhau một hiệp ước. Pháp được ra Bắc thay quân Tưởng. Hai nước lớn mua bán với nhau, trên lưng nước thứ ba. Đề cương của các bạn quên mất mốc này, mà thiếu nó thì không hiểu được bước tiếp theo."
    },
    {
     "t": 542.6,
     "x": "Lúc này chỉ còn hai cách. Một là đánh Pháp ngay, khi quân Tưởng còn ở đó, nghĩa là có thể phải đánh cả hai. Hai là bắt tay tạm với Pháp, để đẩy quân Tưởng về nước. Ta chọn cách hai. Ngày mùng sáu tháng ba, Hiệp định Sơ bộ được ký. Mười lăm nghìn quân Pháp được ra Bắc, có thời hạn. Đổi lại, hai mươi vạn quân Tưởng phải đi."
    },
    {
     "t": 569.1,
     "x": "Hòa với Tưởng để đánh Pháp. Rồi hòa với Pháp để đuổi Tưởng. Nhìn bên ngoài thì như đổi ý. Nhìn bên trong thì chỉ có một ý, không bao giờ để mình phải đánh hai kẻ thù cùng lúc."
    }
   ],
   "cau": "4",
   "chot": "Nhân nhượng có nguyên tắc: nhường kinh tế, ghế, thời gian, không nhường chính quyền và độc lập. Hiệp ước Hoa – Pháp 28/2/1946 là bản lề của hai giai đoạn."
  },
  {
   "ten": "Khi không thể lùi thêm",
   "doan": [
    {
     "t": 584.6,
     "x": "Hòa hoãn không phải là tin vào lòng tốt của đối phương. Ta đàm phán ở Đà Lạt, không thành. Chủ tịch Hồ Chí Minh sang Pháp, phái đoàn ta họp ở Phông-ten-nơ-blô suốt mùa hè, cũng không thành. Trước khi về, Người ký bản Tạm ước mười bốn tháng chín, nhượng thêm một ít quyền lợi kinh tế, văn hóa, để có thêm vài tháng nữa."
    },
    {
     "t": 608.6,
     "x": "Vài tháng thì đáng gì? Đáng lắm. Mỗi tháng là thêm thóc vào kho, thêm một lớp cán bộ, thêm một xưởng vũ khí được đưa lên chiến khu."
    },
    {
     "t": 619.6,
     "x": "Rồi Pháp gây hấn ở Hải Phòng, Lạng Sơn, gây đổ máu ở Hà Nội, và gửi tối hậu thư đòi ta hạ vũ khí. Đến đó, thứ bị đòi không còn là gạo hay ghế nữa. Nó là chính cái điều không thể nhường. Tối ngày mười chín tháng mười hai năm 1946, kháng chiến toàn quốc bùng nổ. Sáng hôm sau, Lời kêu gọi của Chủ tịch Hồ Chí Minh vang lên trên đài phát thanh."
    },
    {
     "t": 646.1,
     "x": "Vậy ý nghĩa của đường lối những năm ấy là gì? Các bạn viết ba ý. Một, xác định đúng kẻ thù chính, nhờ đó mới biết hòa với ai, đánh ai. Hai, gắn kháng chiến với kiến quốc, một bước lớn từ giành chính quyền sang giữ và xây chính quyền. Ba, mua được thời gian, đẩy được hai mươi vạn quân Tưởng ra khỏi miền Bắc, và bước vào kháng chiến trong tư thế đã chuẩn bị."
    },
    {
     "t": 675.6,
     "x": "Còn nếu phải nói bằng một câu. Người yếu muốn sống giữa những kẻ mạnh, thì phải biết rất rõ, điều gì mình có thể cho đi, và điều gì thì không."
    }
   ],
   "cau": "4",
   "chot": "Ý nghĩa: đúng kẻ thù chính, gắn kháng chiến với kiến quốc, tranh thủ được thời gian quý giá."
  },
  {
   "ten": "Một đất nước, hai bờ sông",
   "doan": [
    {
     "t": 686.7,
     "x": "Ta đi nhanh qua chín năm. Điện Biên Phủ, năm 1954. Hiệp định Giơ-ne-vơ. Và một dòng sông nhỏ ở Quảng Trị, tên là Bến Hải, trở thành đường chia đôi đất nước."
    },
    {
     "t": 700.1,
     "x": "Theo hiệp định thì chỉ tạm chia hai năm, rồi tổng tuyển cử. Nhưng cuộc bầu cử ấy không bao giờ diễn ra. Ở miền Nam, Mỹ thay chân Pháp, chính quyền Ngô Đình Diệm đàn áp những người kháng chiến cũ. Hai năm thành hai mươi mốt năm. Có những người chồng ra Bắc tập kết, giơ hai ngón tay hẹn vợ hai năm nữa về, và rồi có người không bao giờ về nữa."
    },
    {
     "t": 726.1,
     "x": "Đến cuối những năm năm mươi, sức chịu đựng đã cạn. Năm 1960, phong trào Đồng khởi bùng lên từ Bến Tre, rồi lan khắp miền Nam. Còn ở miền Bắc, đất nước vừa qua chiến tranh, đang bắt tay vào xây dựng."
    },
    {
     "t": 742.6,
     "x": "Và tháng chín năm 1960, Đại hội ba của Đảng họp ở Hà Nội, trước một câu hỏi vô cùng khó. Nếu dồn sức cho miền Nam, thì miền Bắc nghèo mãi, lấy gì mà chi viện. Nếu chỉ lo xây miền Bắc, thì bỏ đồng bào miền Nam, và chia cắt có thể thành vĩnh viễn. Bên ngoài, Liên Xô và Trung Quốc lại đang bất đồng, mỗi bên một lời khuyên."
    },
    {
     "t": 764.4,
     "x": "Các bạn sẽ chọn gì?"
    }
   ],
   "cau": "5",
   "chot": "Bối cảnh Đại hội III là một tình thế lưỡng nan: lo miền Bắc hay lo miền Nam, giữa lúc phe xã hội chủ nghĩa bất đồng."
  },
  {
   "ten": "Hậu phương và tiền tuyến",
   "doan": [
    {
     "t": 766.7,
     "x": "Đại hội ba không chọn một trong hai. Đại hội chọn cả hai, và chỉ ra rằng, hai việc ấy thật ra là một."
    },
    {
     "t": 772.7,
     "x": "Miền Bắc làm cách mạng xã hội chủ nghĩa. Miền Nam làm cách mạng dân tộc dân chủ nhân dân. Hai chiến lược khác nhau, tiến hành đồng thời, cùng nhắm một mục tiêu trước mắt, là giải phóng miền Nam, thống nhất đất nước."
    },
    {
     "t": 787.9,
     "x": "Ở đây có hai cụm từ rất hay lẫn, tôi giúp các bạn nhớ. Miền Bắc giữ vai trò quyết định nhất. Miền Nam giữ vai trò quyết định trực tiếp."
    },
    {
     "t": 799.2,
     "x": "Vì sao lại có hai chữ quyết định? Hãy nghĩ đến một cái cây. Quả mọc ở trên cành, hái được quả là nhờ cành, đó là trực tiếp. Nhưng cành sống được là nhờ rễ. Bỏ rễ, thì cành và quả đều không còn. Miền Bắc là rễ, là căn cứ địa của cả nước. Miền Nam là cành, là nơi trực tiếp đánh đổ ách thống trị của Mỹ và tay sai."
    },
    {
     "t": 824.1,
     "x": "Về con đường thống nhất, Đại hội nói, kiên trì con đường hòa bình, nhưng luôn sẵn sàng nếu đối phương gây chiến tranh. Và Đại hội không hứa hẹn dễ dàng. Cuộc đấu tranh sẽ gay go, gian khổ, lâu dài, nhưng nhất định thắng lợi. Nói trước với dân rằng sẽ rất lâu, và rất khổ, đó cũng là một cách tôn trọng dân."
    },
    {
     "t": 847.7,
     "x": "Với miền Bắc, Đại hội chủ trương đi lên chủ nghĩa xã hội từ một nền nông nghiệp lạc hậu, không qua giai đoạn tư bản chủ nghĩa. Lấy công nghiệp hóa làm nhiệm vụ trung tâm, và bắt đầu kế hoạch năm năm lần thứ nhất, từ 1961 đến 1965."
    }
   ],
   "cau": "5",
   "chot": "Miền Bắc quyết định nhất (rễ, hậu phương lớn). Miền Nam quyết định trực tiếp (cành, tiền tuyến lớn)."
  },
  {
   "ten": "Ý nghĩa, và một lời nhắc cho tập sau",
   "doan": [
    {
     "t": 867.8,
     "x": "Ta lại thử bỏ Đại hội ba ra khỏi lịch sử. Không có một miền Bắc được xác định là hậu phương, thì đường Trường Sơn nối từ đâu? Không có chủ trương tiến công ở miền Nam, thì hậu phương ấy nuôi ai? Mùa xuân năm 1975 bắt đầu từ cách phân công này."
    },
    {
     "t": 889.0,
     "x": "Viết thành ý, các bạn có ba điểm. Một, đây là sự sáng tạo hiếm có, một Đảng lãnh đạo cùng lúc hai cuộc cách mạng khác nhau, trong một đất nước tạm bị chia cắt. Hai, giương cao hai ngọn cờ độc lập dân tộc và chủ nghĩa xã hội, nhờ đó vừa kết hợp được sức mạnh trong nước, vừa tranh thủ được sự giúp đỡ của cả Liên Xô và Trung Quốc. Ba, thể hiện tinh thần độc lập tự chủ, tự mình quyết định đường đi của nước mình."
    },
    {
     "t": 923.2,
     "x": "Nhưng học sử cho thật lòng, thì phải nói cả điều này. Mô hình kinh tế mà miền Bắc xây dựng khi ấy, hợp tác hóa nhanh, kế hoạch hóa tập trung, rất hợp với việc dồn sức người sức của cho chiến tranh. Nhưng khi hòa bình trở lại, nó bộc lộ những nhược điểm lớn. Cùng một cái áo, mặc lúc ra trận thì vừa, mà mặc lúc làm ăn thì chật."
    },
    {
     "t": 948.2,
     "x": "Cái áo chật ấy, chính là câu chuyện của tập sau."
    }
   ],
   "cau": "5",
   "chot": "Ý nghĩa: sáng tạo về đường lối, giương cao hai ngọn cờ, độc lập tự chủ. Mô hình thời chiến để lại vấn đề cho thời bình."
  },
  {
   "ten": "Chốt lại tập hai",
   "doan": [
    {
     "t": 952.0,
     "x": "Ba câu thi, một mạch nghĩ. Năm 1945, nhìn cho rõ mình có gì và thiếu gì. Năm 1946, biết cái gì có thể nhường, cái gì phải giữ. Năm 1960, biến một đất nước bị chia đôi, thành hai phần của cùng một cuộc đấu tranh."
    },
    {
     "t": 968.9,
     "x": "Các bạn lấy giấy ra, và thử trả lời ba câu. Thứ nhất, vì sao nói khó khăn sau tháng tám năm 1945 siết vào nhau? Thứ hai, ta đã nhân nhượng những gì, và không nhân nhượng điều gì? Thứ ba, quyết định nhất với quyết định trực tiếp, khác nhau ở đâu?"
    },
    {
     "t": 988.5,
     "x": "Nếu trả lời được mà không cần mở sách, thì các bạn đã sẵn sàng cho chương hai rồi."
    },
    {
     "t": 995.6,
     "x": "Ở tập tới, chúng ta đến với một việc mà tôi nghĩ còn khó hơn đánh giặc. Đó là tự nhận rằng mình đã sai. Hẹn gặp lại các bạn."
    }
   ],
   "chot": "Giữ nước là biết rõ điều gì có thể cho đi và điều gì không bao giờ."
  }
 ]
});
// --- hết 2 ---
