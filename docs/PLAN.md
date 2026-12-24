# Xưởng Silicate · Góc xanh lớp mình

> Tài liệu lưu của bản 2D đã hoàn tất. Với lộ trình mới, xem [MEGAPLAN 3D](MEGAPLAN-3D.md) và [prompt 3D](PROMPTS-3D.md).

Kế hoạch triển khai trong 7 phiên độc lập. Đọc cùng [hướng dẫn](../agents.md), [tiến độ](STATUS.md), [prompt bàn giao](PROMPTS.md) và [nội dung bài học](reference/Bai-5.txt).

## 1. Đích đến

Một học sinh mở đường dẫn trên điện thoại, tự thổi lọ, tự trang trí chậu, đúc một chiếc bệ rồi nhận một bức tranh mang dấu ấn của mình. Người thuyết trình có thể điều khiển nhịp trên máy chiếu. Cả lớp có thể bắt kịp nhau mà không cần kết nối các thiết bị với nhau.

**Câu mở bài** — “Lọ hoa làm bằng thủy tinh. Trên chậu gốm bên cạnh cũng có thủy tinh. Theo các bạn, nó nằm ở đâu?” Giữ bí mật cho đến lúc kéo kính lúp qua lớp men. Sau đó kéo góc nhìn ra xa, để lộ vị trí còn thiếu của bệ.

| Mốc dự kiến | Việc chính | Câu hỏi của người nói |
|---|---|---|
| 0:00–0:30 | Mở trang, xem cảnh mẫu, vào xưởng | Thủy tinh ở đâu trên chậu gốm? |
| 0:30–1:50 | Chuẩn bị mẻ, nung, hạ nhiệt, thổi | Vì sao có thể thổi tạo hình lọ? |
| 1:50–3:40 | Làm chậu, dành khoảng 20 giây để vẽ, tráng men, nung | Men ở trên hay dưới hình vẽ trong mẫu này? |
| 3:40–5:10 | Làm xi măng, phân biệt vữa và bê tông | Chỉ có xi măng, nước và cát thì còn thiếu gì? |
| 5:10–6:00 | Giơ màn hình, ôn ba ý, lưu ảnh | Ai tìm được đủ ba vật liệu trên bệ cửa sổ? |

Đây là gợi ý nhịp nói. Không đếm ngược bắt học sinh bỏ dở nét vẽ. Bản 3 phút dùng các điểm vào thẳng thổi lọ → đóng dấu hoa sen và soi men → thêm sỏi → nhận tác phẩm. Mẫu có sẵn không được ghi đè bài đang vẽ.

## 2. Cách dựng hình

Xem [tranh tổng thể](reference/Goc-xanh.png) và [tranh xi măng](reference/Xi-mang.png) ở kích thước gốc. Mỗi tranh có ba khung ví dụ. Trên điện thoại chỉ hiển thị một cảnh phủ trọn màn hình. Tranh đầu cho thấy hai thao tác và một kết quả, không phải toàn bộ quy trình.

| Chi tiết | Cách thể hiện bằng code | Kiểm tra bằng mắt |
|---|---|---|
| Khung trên | Mũi tên quay lại, tiến độ 01 / 03 đến 03 / 03, nút âm thanh. Tiêu đề đậm trên mảng màu kem vẽ tay | Không chạm tai thỏ, dấu tiếng Việt nguyên vẹn. Dễ đọc trên nền nhiều màu |
| Không gian | Nền sáng, cửa sổ, kệ dụng cụ theo nghề, vật thể chính, cạnh bàn gần người chơi. Mảng sáng từ một phía, lớp xa giảm tương phản | Thu nhỏ ảnh vẫn nhận ra xưởng và hành động cần làm |
| Thủy tinh | Nhiều đường cong SVG, vành dày, lớp trong suốt, vệt sáng trắng chạy theo biên, phản chiếu lò và bóng xanh trên bàn | Khi thân phồng lên, cổ nối liên tục với ống và phản chiếu đi theo thành lọ |
| Gốm | Miệng elip trong tối, vành nổi, thân thuôn có vùng sáng rộng, chân đế, bàn xoay gỗ có vân. Nét vẽ nằm giữa thân và lớp men | Có cảm giác thể tích, không lọt nét lên miệng hoặc bàn. Sau nung thấy rõ tranh cũ qua ánh men |
| Xi măng | Hạt đá góc cạnh, đất sét màu gạch, lò hình trụ có đai thép, clinker sẫm, khuôn gỗ và bệ lấm tấm sỏi | Nhận ra khác biệt giữa bột, hạt, vữa ướt và bệ đã cứng |
| Hàng dụng cụ | Khay sáng, biểu tượng tự vẽ, màu chọn có vòng và dấu tích, nút hành động có cạnh dưới sẫm và vệt sáng | Ngón cái không che vật chính. Nhấn thấy nút lún ngay. Nút bị khóa có lý do |
| Thành phẩm | Cửa sổ, nền trời, tia nắng, bệ, lọ cắm hoa, chậu có cây và bóng tiếp xúc | Hai món đứng vững cùng mặt phẳng. Nhìn rõ đúng nét vẽ và dáng lọ của lượt chơi |

**Màu xuất phát** — mực #142044, kem #FFF5D9, ngọc #008D85, lam #184EB3, đất nung #D5502F, vàng #FFC65B. Chỉnh theo độ tương phản thực tế. Chữ nút trắng cần nền đủ đậm. Dùng font tròn đậm có tiếng Việt kèm giấy phép khi đóng gói, font hệ thống dự phòng. Tạo chi tiết bằng mảng màu, đường cong, bóng và hạt nhẹ cố định. Tránh bộ lọc nặng chạy mỗi khung hình.

**Mốc bố cục thử 390 × 844** — vùng trên khoảng 130 px, sân khấu khoảng 500 px, khay dụng cụ và hành động khoảng 190 px, phần còn lại làm khoảng thở. Dùng kích thước linh hoạt theo chiều cao khả dụng và safe area. Ở 320 × 568 thu trang trí trước, gom công cụ phụ vào khay mở rộng. Ở 16:9 mở rộng bối cảnh và dành chỗ cho lời dẫn khi bật trình chiếu. Không kéo giãn đồ vật.

## 3. Kỹ thuật vừa đủ cho web nhỏ

- Có thể dùng Vite vanilla với ES modules để phát triển và build tĩnh, hoặc HTML/CSS/JS thuần có bước xuất thư mục riêng. Chọn ở Phase 1, ghi lệnh thật vào README. Hỗ trợ đường dẫn con như /Pottery/. Không tạo sẵn hệ thống plugin hay thư mục rỗng cho phase sau.
- Tách phần điều hướng, âm thanh và lưu trạng thái khỏi từng xưởng. Mỗi xưởng có bước hiện tại, dữ liệu đang làm, kết quả đã chốt và hàm dọn sự kiện khi rời. Hành động hợp lệ thay đổi trạng thái trước, hiệu ứng phản ánh kết quả. Nhấn đúp không chạy hai lần. Có thể bỏ qua cảnh chuyển mà không bỏ điều kiện kiến thức.
- Nút dùng HTML thật. SVG dùng chung một viewBox cho hình và vùng thao tác. Nét vẽ có thể dùng Canvas hoặc đường SVG. Quy đổi tọa độ bằng ma trận nghịch đảo của SVG hoặc phép biến đổi khớp cả phần đệm. Lưu tọa độ chuẩn hóa, không lưu ảnh toàn màn hình. Dùng chung hàm tạo biên chậu cho thân, mặt nạ và kết quả xuất.
- Pointer Events cho chạm, chuột và bút. Theo dõi một pointer chủ động, capture đúng lúc. Hoàn tất hoặc hủy an toàn khi pointercancel, lostpointercapture, mất focus, ẩn tab. Lấy mẫu gộp khi có. Chỉ vẽ lại phần đang đổi trong requestAnimationFrame. Giới hạn độ phân giải canvas tương tác theo máy, gợi ý tối đa 2×. Xuất ảnh riêng ở độ phân giải cao.
- Lưu nháp khi kết thúc thao tác hoặc chuyển bước. Dữ liệu có phiên bản và được kiểm tra trước khi phục hồi. Lưu hình dạng, màu, đường nét, dấu và thao tác tẩy theo thứ tự. Giới hạn số điểm bằng đơn giản hóa nhẹ. Nếu thiếu dung lượng hoặc bị chặn, tiếp tục trong bộ nhớ và báo ngắn gọn. Không ghi toàn bộ dữ liệu vào mỗi lần di chuyển.
- Có thể dùng Web Audio tạo tiếng gió, cọ, tiếng chạm và tiếng mở lò bằng code. Âm lượng vừa, ngừng khi rời bước. Không tự phát khi mới mở trang. Giảm chuyển động thay chuyển cảnh dài bằng kết quả tức thời. Không dùng rung hoặc âm thanh làm tín hiệu duy nhất.
- Mục tiêu ban đầu cho tài nguyên tải lần đầu là dưới 1,5 MB sau nén, tối ưu cho khoảng 60 khung hình/giây khi vẽ. Đây là ngân sách thiết kế. Ghi số đo kèm thiết bị, điều kiện và cách đo trước khi kết luận. Không tải lại ảnh tài liệu hoặc phông chữ từ bên ngoài khi chơi.

### Dữ liệu trao đổi giữa các phase

| Dữ liệu | Tạo ở đâu | Cần dùng lại ở đâu |
|---|---|---|
| Phiên bản, xưởng, bước, âm thanh, cài đặt | 1, mở rộng dần | Mở lại trang, quay về đúng bước |
| Chậu gồm hình dáng, chuỗi nét và dấu, trạng thái men, nung | 1–2 | Kính lúp, góc xanh, xuất ảnh, chơi lại |
| Lọ gồm thông số hình dáng và trạng thái hoàn thiện | 3 | Cắm hoa, góc xanh, xuất ảnh |
| Bệ gồm trạng thái đúc, họa tiết hoặc hạt giống cố định | 4 | Góc xanh, xuất ảnh không tự đổi hoa văn |
| Tiến độ ba xưởng, tên tác phẩm, câu đã trả lời | 5 | Tiếp tục, chơi lại từng xưởng, lưu ảnh |
| Chế độ trình chiếu và thao tác thử mẫu | 6 | Giữ tách biệt với tác phẩm học sinh |

## 4. Bảy phiên thực hiện

### Phase 1 · Chơi được ngay ở màn Vẽ lên chậu

**Mục tiêu** — Kiểm chứng nét vẽ và chất lượng mỹ thuật ở phần khó nhất trước khi nhân rộng. Mở đường dẫn gốc vào thẳng màn trang trí của xưởng 02 / 03. Chưa xây trang giới thiệu, menu ba xưởng hoặc cả quy trình gốm.

1. Chọn bộ công cụ nhẹ, tạo cách chạy, build, kiểm tra và README. Bố trí mã theo trách nhiệm thực tế. Dựng nền xưởng gốm sáng ấm, kệ có vài vật mẫu, bàn xoay, chậu trơn màu ngà đủ lớn. Tự vẽ nút, biểu tượng, đất và gỗ. Hình ở khung giữa bức Góc xanh là mục tiêu thẩm mỹ.
2. Tạo vùng vẽ chính xác theo thân chậu. Chạm ra chấm, rê ra nét mượt, rời biên không nối tắt qua vùng cấm. Có lam, ngọc, san hô, vàng, hai độ dày hoặc thanh cỡ cọ gọn, tẩy, hoàn tác, dấu hoa sen, lá và sóng. Đặt dấu bằng chạm, có cách đặt giữa chậu bằng bàn phím. Hoàn tác theo từng cử chỉ kể cả tẩy hoặc đặt dấu.
3. Dùng hàng công cụ chính cho bốn màu và hoàn tác, mở công cụ phụ gọn khi cần. Nút “Tráng men” tạo lớp phản sáng theo đường cong của chậu. Cho quay lại sửa, giữ nguyên tranh. Ở bước vẽ, nút quay lại mở lựa chọn tiếp tục hoặc làm lại có xác nhận. Khi sang Phase 2 kết nối nút với bước tạo hình. Tiến độ là nhãn. Nút âm thanh thực sự bật/tắt phản hồi.
4. Lưu nháp, phục hồi sau tải lại, resize và đổi hướng. Thử nhấn nhanh, kéo ra ngoài, chạm hai ngón, chuyển tab, chọn dấu, đổi màu, tẩy, hoàn tác, xem men rồi quay lại. Không cho vệt tẩy xóa lớp thân gốm.

**Đạt khi** — Một bạn lần đầu mở trang có thể vẽ, đặt dấu, sửa, xem men, tải lại và tiếp tục mà không đọc hướng dẫn dài. Kiểm tra bằng cảm ứng mô phỏng và chuột. Xem ảnh chụp ở 320 × 568, 390 × 844 và 1366 × 768. Kiểm tra bản build không chứa hai tranh. Ghi chênh lệch hình thức so với concept, giới hạn thật và prompt Phase 2.

### Phase 2 · Làm chậu từ đất và khám phá lớp men

**Đầu vào** — Màn vẽ và dữ liệu nháp Phase 1. Giữ khả năng mở lại tranh cũ.

1. Thêm cảnh nhào đất sét với nước, loại tạp chất bằng vuốt hoặc bấm. Đất chuyển từ lổn nhổn sang mịn. Bàn xoay đổi dáng bằng kéo hoặc chọn hai mẫu tròn và loe. Giới hạn biên dạng hợp lý, không tự cắt. Mô phỏng làm khô trước khi vẽ.
2. Dùng lại trình vẽ. Đổi dáng sau khi đã vẽ phải giữ tỉ lệ vị trí nét hoặc cho xem trước trước khi xác nhận. Vuốt phủ men, kèm nút phủ tự động. Nung khoảng hai giây có bỏ qua, kết quả còn nguyên nét. Gắn nhãn “Nung ở nhiệt độ cao”.
3. Làm kính lúp kéo được và một nút soi tự động. Hiện mặt cắt gồm men trong, hoa văn dưới men, thân gốm. Chốt “Men gốm là lớp thủy tinh mỏng phủ trên thân gốm.” Lưu chậu hoàn chỉnh và cho chơi lại.

**Đạt khi** — Thử hai dáng với tranh có nét ở sát biên, đi lùi rồi tới, xem men, nung, soi và tải lại. Lớp phủ nằm đúng vị trí. Dữ liệu cũ mở được. Không có lối cụt vì chưa làm xưởng khác.

### Phase 3 · Thủy tinh từ cát đến lọ hoa

1. Cho chọn cát trắng SiO₂, soda Na₂CO₃ và đá vôi CaCO₃ bằng chạm hoặc kéo. Nghiền riêng, phối trộn. Hiện lò gạch và thước nhiệt có nhãn. Nung phối liệu 1.500–1.800 °C, sinh bọt CO₂. Chạm bọt xem hai phản ứng CaCO₃ và Na₂CO₃ với SiO₂ theo nguồn.
2. Hạ nhiệt khoảng 700–1.200 °C theo tài liệu để có độ nhớt phù hợp. Thủy tinh mềm dần khi đun nóng và không có nhiệt độ nóng chảy xác định. Tách nhiệt độ quy trình khỏi thuộc tính vật liệu.
3. Giữ nút để thổi, thả để chốt. Có cách bấm một lần tự thổi và chọn dáng. Thanh hơi hiển thị thay đổi theo thời gian thực, tăng đến giới hạn mềm. Cổ, thân, độ dày, bóng và điểm sáng biến đổi cùng nhau. Cho thử lại rồi hoàn thiện lọ, dựng đứng và cắm hoa. Nối 01 sang 02, không làm mất chậu đã có.

**Đạt khi** — Thử hai thời lượng khác nhau cho hai dáng nhận ra được sau tải lại. Ngắt cử chỉ và chuyển tab không kẹt nút. Kiểm tra thứ tự nhiệt, chỉ số dưới, khí thoát ra và đường trở lại màn gốm.

### Phase 4 · Sản xuất xi măng và đúc bệ

1. Dựng ba bối cảnh trong tranh Xi măng. Kéo tỉ lệ hai khay đá vôi và đất sét, tổng luôn 100%. Hướng tới khoảng 80% và 20%, hỗ trợ chạm mốc, phím mũi tên và nhãn rõ ràng. Không đòi hỏi độ chính xác đến từng điểm ảnh. Biểu diễn nghiền nhỏ rồi phối trộn.
2. Lò quay khoảng 1.450 °C cho clinker. Các viên rơi theo quỹ đạo ngắn vào băng chuyền. Tạm dừng với câu “Đóng bao được chưa?”. Cho bật khí làm nguội, thêm thạch cao, nghiền mịn, chuyển vào silo và đóng bao. Tách rõ cảnh nhà máy với cảnh sử dụng bao xi măng.
3. Trộn xi măng, nước và cát tạo vữa. Đặt câu hỏi trước khi lộ đáp án. Chọn thêm nước sẽ thấy lời nhắc về cốt liệu thô, chọn sỏi hoặc đá nhỏ sẽ thấy hỗn hợp bê tông. Đổ khuôn, tua nhanh đông kết và cứng dần, nhấc khuôn lấy bệ. Lưu thành phẩm. Không trừ điểm hay bắt chơi lại từ đầu.

**Đạt khi** — Không thể nhầm clinker với xi măng đã đóng bao. Thử cả hai lựa chọn khi đã trộn vữa, nhấn đúp, tải lại giữa bước, thực hiện không cần kéo. Kết thúc thấy được bệ. Hai sản phẩm trước vẫn còn.

### Phase 5 · Ghép hành trình, ôn bài và xuất bưu thiếp

1. Trang mở là bậu cửa đầy nắng và ba đồ vật mẫu. Một hành động chính “Vào xưởng” hoặc “Chơi tiếp”. Hiện câu hỏi mở bài. Khi có bản nháp, cho lựa chọn bắt đầu lại có xác nhận. Thêm chuyển cảnh từ từng xưởng về góc xanh, tiến độ và lối quay lại từng món. Cho nhảy xưởng để theo kịp lớp.
2. Dùng kết quả thật cho lọ, chậu, bệ. Thêm nhành hoa, cây, bóng đổ và vài đốm sáng ngắn. Nếu bỏ qua một xưởng, phân biệt rõ đồ mẫu và món tự làm, không đánh dấu đã hoàn thành thay học sinh. Khi chơi lại một xưởng, chỉ thay món cũ lúc xác nhận kết quả.
3. Ôn nhanh bằng cách chạm ba vật. Hỏi liệu 1.500–1.800 °C có phải nhiệt độ nóng chảy xác định của thủy tinh, lớp nào là thủy tinh trên chậu, và vữa cần thêm gì để thành bê tông theo ví dụ. Đáp án lần lượt là không, lớp men, sỏi hoặc đá nhỏ. Sai có gợi ý và thử lại tại chỗ. Luôn có nút thay cho điểm chạm.
4. Cho đặt tên tùy chọn, giới hạn độ dài và xử lý như văn bản. Xuất PNG dọc, gợi ý 1080 × 1350. Tái sử dụng đường cong, nét vẽ, mặt nạ và thứ tự lớp, đợi font sẵn sàng. Ảnh chỉ có tác phẩm, tên và tiêu đề gọn. Nếu trình duyệt chặn tải, mở ảnh để nhấn giữ lưu. Không tải lên mạng.

**Đạt khi** — Chơi từ đầu đến cuối, tải lại giữa chừng, làm lại duy nhất chậu, so hình và dữ liệu hai món còn lại. Mở chính file PNG xuất ra, kiểm tra màu, chữ Việt dài, tên trống, ký tự đặc biệt, đúng nét, không dính nút hoặc bị cắt. Thử khi lưu trữ bị chặn.

### Phase 6 · Sổ tay và chế độ thuyết trình

1. Sổ tay mở theo ngữ cảnh, giữ vị trí và tạm ngừng thao tác nền. Mỗi mục có tranh nhỏ, một ý chính, xem sâu nếu cần. Nút đóng trả focus đúng nơi. Dùng nội dung trong bảng bên dưới. Tránh lặp đoạn dài trên sân khấu.
2. Chế độ trình chiếu 16:9 bật rõ ràng, không tự bật chỉ vì màn hình ngang. Hiện sân khấu lớn và quy trình với chữ dễ đọc. Có chọn xưởng/bước, lùi, tiến, tạm dừng, hiện câu chốt, dùng mẫu và trở lại. Hỗ trợ phím mũi tên và Escape, không chiếm phím khi đang nhập tên hoặc dùng thanh trượt.
3. Cung cấp lộ trình 6 phút và 3 phút, giữ bộ dữ liệu trình diễn riêng. Chọn mẫu hoàn thành phần bị bỏ qua một cách hợp lý, không làm mất tranh học sinh. Mỗi máy chạy độc lập, người nói có thể gọi cả lớp vào một xưởng cụ thể.
4. Chuẩn bị ô QR ở màn đầu khi có URL học sinh truy cập được. Sinh cục bộ bằng thư viện nhỏ có giấy phép nếu cần. URL trỏ vào chế độ học sinh, giữ đường dẫn con, loại bỏ tham số trình chiếu. Với localhost, URL riêng tư chưa kiểm chứng hoặc chưa có nơi đăng, ẩn QR phát cho lớp. Có thể kiểm thử logic mã hóa và giải mã bằng URL ví dụ nội bộ.

**Đạt khi** — Mở sổ giữa bài rồi quay về không mất trạng thái. Đi hết cả hai lộ trình bằng bàn phím. Chạy thử trên 1366 × 768 và 1920 × 1080. Thoát trình chiếu khôi phục bản học sinh. Không để QR hỏng hay nội dung đọc thêm chặn trò chơi.

### Phase 7 · Diễn tập, tối ưu và bàn giao

1. Chạy lại toàn bộ hành trình từ dữ liệu trống, nháp cũ và dữ liệu lỗi. Đọc lại nguồn, kiểm tra chính tả, công thức, nhiệt độ, trạng thái chưa/đã hoàn thành, đường dẫn, giấy phép và tài nguyên tải ngoài. Chụp các cảnh tương ứng sáu khung mẫu và tinh chỉnh những điểm lệch dễ thấy.
2. Kiểm tra khung hình, dung lượng, lỗi mạng và console, tải lại dưới đường dẫn con, tốc độ chuyển xưởng và bộ nhớ sau nhiều lượt. Giảm vẽ lại, dừng hiệu ứng ngoài màn hình. Chỉ bổ sung cache ngoại tuyến nếu có cách cập nhật an toàn. Đảm bảo có gói tĩnh dự phòng chạy qua máy chủ cục bộ trên máy chiếu, thử khi không có Internet.
3. Hoàn thiện README gồm lệnh cài, chạy, build, kiểm tra, chạy bản dự phòng và cách điều khiển khi đứng lớp. Giao thư mục build đã thử hoặc ZIP tải về bên ngoài Git. Không kèm docs, font thừa, mã nháp và bộ phụ thuộc. Có bản hướng dẫn ngắn diễn tập.
4. Đẩy mã lên main theo quyền đã cấp. Nếu đã có địa chỉ công khai được phép dùng, xác minh URL và QR từ thiết bị hoặc phiên độc lập trước khi công bố. Khi chưa có, bàn giao gói chạy được và ghi rõ tình trạng. Không đổi quyền truy cập repo hoặc kích hoạt dịch vụ công khai khi chưa được yêu cầu.

**Đạt khi** — Có kết quả kiểm thử cụ thể, những hạn chế được nêu đúng, bản phát hành mở được, ảnh xuất đúng, không còn lỗi chặn bài thuyết trình. Bàn giao commit, gói web, hướng dẫn và liên kết thực tế nếu có.

## 5. Nội dung dành cho sổ tay

| Mục | Hiện khi chạm | Ghi chú |
|---|---|---|
| Thủy tinh thông thường | Khoảng 75% SiO₂, còn có Na₂O, CaO và phụ gia. Trong suốt, dễ tạo hình, chịu lực và chịu nhiệt kém | Dùng cho kính cửa sổ, chai lọ, bóng đèn. Không dùng 75% để chấm lượng cát |
| Kính an toàn | Kính nhiều lớp có lớp giữ mảnh. Kính tôi được gia nhiệt và làm nguội nhanh, bền hơn, vỡ thành mảnh có cạnh tù | Minh họa bằng kính xe hoặc cửa |
| Borosilicate và pha lê | Borosilicate có B₂O₃, chịu nhiệt tốt hơn thủy tinh thường. Pha lê có PbO, lấp lánh, dễ vỡ, chịu nhiệt kém | Xem thành phần đầy đủ trong nguồn. Ghép dụng cụ thí nghiệm và đồ trang trí |
| Nấu thủy tinh | CaCO₃ + SiO₂ → CaSiO₃ + CO₂↑ và Na₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂↑ | Thêm riêng trường hợp K₂CO₃ + SiO₂ → K₂SiO₃ + CO₂↑ |
| Thân gốm | Chủ yếu SiO₂ và Al₂O₃. Cứng, giòn, cách điện, chịu nhiệt, chống mài mòn, bền hóa học, không có từ tính | Gạch, ngói, đồ gốm, đồ sứ |
| Men gốm | SiO₂ tạo nền, Al₂O₃ tăng độ nhớt, oxide kim loại kiềm hoặc kiềm thổ hạ nhiệt độ nóng chảy của hỗn hợp, oxide kim loại chuyển tiếp tạo màu | Có cả vẽ trên men. Trò chơi chọn vẽ dưới men |
| Xi măng | Thành phần biểu diễn theo CaO, SiO₂, Al₂O₃, Fe₂O₃. Tạo hỗn hợp sệt với nước rồi đông kết, cứng dần, vẫn bền dưới nước sau khi cứng | Phân biệt nguyên liệu thô, clinker, xi măng, vữa, bê tông |
| Nghề Việt Nam | Thổi thủy tinh thủ công từ thủy tinh vụn. Bát Tràng có men lam, men rạn, men ngọc. Chu Đậu nổi bật với vẽ dưới men. Bàu Trúc nặn tay không bàn xoay, nung lộ thiên | Nhà máy Xi măng Hải Phòng minh họa quy mô công nghiệp, khác với làng nghề |

Nguồn chính là [tệp bài học](reference/Bai-5.txt). Tham chiếu bổ sung về [bố cục Bài 5](https://vietjack.com/chuyen-de-hoa-12/bai-5-cong-nghiep-silicate-kntt.jsp). Cảm hứng tương tác từ [Oekaki Pizza](https://asobi-dojo.com/oekaki-pizza/) và [Hamburg](https://piko2game.com/hamburg/?v=2). Hai tranh do AI tạo chỉ để xem trong tài liệu thiết kế. Tất cả vật thể và giao diện sản phẩm cần dựng mới.

## 6. Ma trận kiểm thử xuyên suốt

Chạy những hàng liên quan khi làm từng phase, chạy đủ trong Phase 7. Mỗi phiên kiểm tra cả bản build có thể tương tác. Lưu bằng chứng ở workspace, ghi kết quả ngắn trong STATUS.md.

| Tình huống | Kết quả cần thấy |
|---|---|
| 320 × 568, 360 × 800, 390 × 844, 430 × 932 | Không tràn ngang, tiêu đề còn dấu, thấy hành động chính, khay không che chậu. Chạm đúng cả ở mép |
| Xoay dọc sang ngang rồi trở lại, màn hình mật độ cao | Vật thể đúng tỉ lệ, nét không lệch, nháp không mất |
| Chromium cảm ứng mô phỏng, WebKit khi có, chuột, bàn phím | Không phụ thuộc hover. Cử chỉ có lựa chọn bấm. Chỉ ghi đã thử iPhone hoặc Android khi thực sự có máy |
| Nhấn đúp, rời vùng, đổi tab lúc giữ, mở sổ khi đang chạy | Không sinh hai kết quả, không kẹt hoạt cảnh hoặc âm thanh |
| Giảm chuyển động, tắt tiếng, tăng cỡ chữ, tab qua nút | Luôn biết bước, tiến độ, lựa chọn, cách tiếp tục. Hộp thoại đóng được |
| Tải lại, bộ nhớ bị khóa hoặc hỏng, chơi lại từng món | Không trắng trang, có đường phục hồi, hai món không liên quan giữ nguyên |
| 1366 × 768, 1920 × 1080, thử đường dẫn con | Nhìn rõ từ xa, không lỗi tài nguyên, chạy được bằng phím |
| Xuất PNG, chạy gói dự phòng và mở QR khi có | Kiểm tra file ảnh thực, tải được tài nguyên nội bộ, liên kết học sinh đúng chế độ |
