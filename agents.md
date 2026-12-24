# Xưởng Silicate · Hướng dẫn cho từng phiên

Đây là tệp `agents.md` viết thường theo yêu cầu chủ repo. Đọc tệp này bằng tay khi công cụ không tự nạp. Viết giao diện, tài liệu sử dụng, báo cáo và prompt bàn giao bằng tiếng Việt có dấu.

## Lộ trình 3D mới

- Bản 2D đã xong 7 phase. Số phase của bản 3D bắt đầu lại từ 1 (lò gốm) và kết thúc ở 10. Xem mục 3D đầu [STATUS](docs/STATUS.md).
- Dựng cảnh và vật thể 3D thật, ưu tiên Three.js cục bộ. Dùng HTML cho điều khiển, giữ SVG và Canvas cho chi tiết, nét vẽ và đường dự phòng. Theo hướng mỹ thuật mới ở mục 3 của MEGAPLAN. Hai tranh cũ chỉ gợi ý bố cục và vật liệu. Giữ các giới hạn kiến thức, tính truy cập, dữ liệu và quy tắc phát hành.
- Web đã chạy trên GitHub Pages. Đẩy thay đổi trong `app/**`, `build.py` hoặc workflow lên main sẽ tự phát hành. Kiểm tra bản build và luồng cũ trước khi đẩy.

## Bắt đầu phiên

1. Đọc [tiến độ](docs/STATUS.md), [MEGAPLAN](docs/MEGAPLAN-3D.md) và phần tương ứng trong [các prompt](docs/PROMPTS-3D.md). [Kế hoạch](docs/PLAN.md) và [prompt](docs/PROMPTS.md) 2D chỉ dùng để tra cứu bản cũ. Kiểm tra nhánh, thay đổi cục bộ và lịch sử thật. Phiên mới có thể không còn lịch sử chat. Lấy phiên bản mới nhất của `origin/main` khi có thể, giữ nguyên mọi việc dang dở của người dùng.
2. Xem trực tiếp hai tranh [Góc xanh](docs/reference/Goc-xanh.png) và [Xi măng](docs/reference/Xi-mang.png) khi làm giao diện. Đọc [nội dung được cung cấp](docs/reference/Bai-5.txt) khi viết câu chữ và công thức. Mọi đường dẫn trong tài liệu tính từ repo, không phụ thuộc môi trường của phiên trước.
3. Mỗi phiên làm **một phase** theo lời người dùng. Số phase là thứ tự phát triển. Trong trò chơi, thứ tự luôn là 01 thủy tinh → 02 gốm → 03 xi măng → góc xanh. Chỉ làm phần dùng chung cần thiết cho phase hiện tại. Nếu có lỗi cũ cản trở, sửa tối thiểu và ghi lại.
4. Khi nhận prompt triển khai, bắt tay vào code, kiểm thử và sửa ngay trong phiên. Không dừng ở phân tích. Nếu yêu cầu mới của người dùng thay đổi thiết kế, ưu tiên yêu cầu đó và cập nhật tài liệu tương ứng.

## Trải nghiệm bản 2D và các yêu cầu dùng chung

- Web nhỏ phục vụ Bài 5 Công nghiệp silicate, Chuyên đề học tập Hóa học 12, Kết nối tri thức. Học sinh chơi độc lập, người trình bày có màn hình riêng. Mỗi lượt khoảng 6 phút, có lối tắt 3 phút. Một thao tác chính, một hiện tượng nhìn thấy, một câu chốt mỗi bước. Để chi tiết trong sổ tay.
- Bản 2D dựng tay bằng HTML, CSS, JavaScript mô-đun, SVG nhiều lớp và Canvas 2D. Cả hai bản ưu tiên ít phụ thuộc, dùng được trên hosting tĩnh ở thư mục con. Không cần đăng nhập, cơ sở dữ liệu, phòng chơi, quảng cáo, phân tích người dùng hay micro.
- **Không dùng ảnh AI cho giao diện.** Hai PNG chỉ là tài liệu so bố cục, ánh sáng, cảm giác vật liệu. Không nhúng, cắt, đồ lại tự động, đưa vào texture, dùng làm nền, mã hóa vào mã nguồn hay xuất trong bản phát hành. Vẽ hình học, hoạ tiết và biểu tượng riêng bằng code. Không sao chép asset hoặc mã của hai trò chơi tham khảo. Không đặt nút trong suốt lên ảnh.
- Giữ không khí ấm, ánh sáng cửa sổ, bóng tiếp xúc và dụng cụ theo từng xưởng. Viền xanh mực dày thuộc phong cách cũ. Vật thể phải phản ứng ngay tại chỗ chạm. Tránh màn hình dạng bảng điều khiển, lưới thẻ, khung điện thoại giả, emoji thay hình, chữ thừa hay nút chưa có tác dụng.
- Bố cục dọc, có vùng an toàn điện thoại, chạm tối thiểu 48 × 48 CSS px. Một màn chơi vừa chiều cao khả dụng ở cỡ chữ mặc định. Cho cuộn phần đọc, tôn trọng phóng to chữ. Chỉ chặn cuộn trên vùng thao tác cần thiết. Luôn có cách bấm thay kéo hoặc giữ. Hỗ trợ chuột, bàn phím, nét focus, tên truy cập, giảm chuyển động, chơi im lặng. Chỉ phát âm sau cử chỉ của người chơi.
- Vị trí nét vẽ lưu theo hệ tọa độ vật thể, tách biệt độ phân giải màn hình. Giữ dáng lọ, chậu, nét vẽ khi xoay máy, chuyển bước, đóng sổ, chơi lại xưởng khác và xuất ảnh. Xử lý mất con trỏ, chuyển tab, ngắt tiếng và lỗi bộ nhớ. Không gửi tên, ảnh hoặc dữ liệu chơi ra ngoài.
- Đóng gói tài nguyên cục bộ có giấy phép phù hợp. Tách tài liệu, ảnh tham khảo và bài kiểm thử khỏi thư mục phát hành. Không đưa khóa, file môi trường, bộ nhớ đệm, thư mục phụ thuộc, kết quả build hoặc log vào Git. Ghi cách chạy và kiểm thử thật trong README từ Phase 1.

## Giới hạn kiến thức

- Tệp bài học là nguồn chính. Chưa có bản chụp SGK để đối chiếu từng dòng. Không tự điền bảng nhiệt độ nung gốm bị trống hoặc đặt tên cho làng thổi thủy tinh chưa nêu. Dùng khoảng 1.200 °C riêng cho ví dụ sứ Bát Tràng. Tránh gán chất cụ thể cho lớp giữ mảnh của kính nhiều lớp khi chưa xác thực.
- 1.500–1.800 °C là khoảng nung phối liệu thủy tinh. Thủy tinh vô định hình, không có nhiệt độ nóng chảy xác định. Phân biệt thành phần thủy tinh và nguyên liệu. Chỉ hiển thị phản ứng kali trong trường hợp có K₂CO₃.
- Chọn vẽ dưới men trên thân đã khô. Lớp men thủy tinh mỏng giúp nối hai xưởng. Không biến màu vẽ trang trí thành khẳng định về công thức của từng màu men.
- 80% đá vôi và 20% đất sét là tỉ lệ gần đúng của nguyên liệu thô. Tách rõ sản xuất xi măng khỏi trộn vữa, bê tông. Clinker cần làm nguội, nghiền với thạch cao. Gắn nhãn tua nhanh khi mô phỏng đóng rắn. Không thêm kiến thức ngoài lề.

## Kết thúc phiên

1. Chạy kiểm thử hành vi của phase và hồi quy các phần đã có. Mở bản chạy thật, thao tác và xem ảnh chụp ở các cỡ theo kế hoạch. Sửa lỗi tìm được. Phân biệt kiểm tra mô phỏng và thiết bị thật. Không báo đã đo hoặc kiểm tra khi chưa thực hiện.
2. Cập nhật [STATUS.md](docs/STATUS.md) với kết quả, lệnh chạy, kiểm thử, quyết định, giới hạn, phase tiếp. Chỉ đánh dấu xong nếu đạt tiêu chí. Nếu dở, chuyển prompt thành tiếp tục phase đó. Cập nhật prompt tương lai khi tên file hay lệnh đã đổi.
3. Chủ repo cho phép commit và đẩy thẳng `main`, không cần PR. Xem diff, chỉ stage việc thuộc phạm vi. Nếu đang ở nhánh khác, đưa thay đổi vào main bằng cách an toàn, giữ lịch sử. Không force push, không xoá nhánh hay ghi đè việc người khác. Xác minh SHA trên `origin/main`. Nếu bị chặn, giữ commit cục bộ và báo rõ nguyên nhân. Quyền đẩy mã không tự động cho phép công khai website hay đổi cài đặt repo.
4. Trả lời ngắn gọn với kết quả, cách thử, trạng thái Git và điểm chưa xác minh. **In trọn prompt phiên tiếp theo trong một khối văn bản dễ sao chép** lấy từ [PROMPTS-3D.md](docs/PROMPTS-3D.md), cập nhật theo trạng thái thực tế rồi dừng. Sau Phase 10 của lộ trình 3D, bàn giao cách sử dụng và tình trạng phát hành, không tự thêm phase.
