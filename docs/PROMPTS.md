# Prompt cho từng phiên

> Các prompt dưới đây thuộc bản 2D đã hoàn tất. Để làm lò nung gốm, bắt đầu tại [Phase 1 của bản 3D](PROMPTS-3D.md).

Mỗi khối dưới đây dùng ở một phiên mới trong repo Pottery. Trước khi gửi prompt tiếp, đối chiếu [tiến độ](STATUS.md) với mã đã chạy. Nếu phase chưa xong, ghi phần đã đạt và việc cần tiếp tục của cùng phase. Nếu công việc thay đổi, sửa prompt tương ứng.

## Phase 1

```text
Triển khai Phase 1 của Xưởng Silicate trong repo NgVietKhang/Pottery. Chỉ làm Phase 1 ở phiên này. Đọc agents.md (viết thường), docs/STATUS.md và mục Phase 1 trong docs/PLAN.md trên main. Mở trực tiếp docs/reference/Goc-xanh.png, đặc biệt khung giữa “Vẽ lên chậu”, và xem docs/reference/Xi-mang.png để thống nhất phong cách.

Bắt tay vào code ngay. Mở web vào thẳng màn 02/03 có chậu gốm vẽ được thật, xưởng ấm nắng, bàn xoay gỗ, khay màu và nút Tráng men. Dựng toàn bộ bằng HTML, CSS, JavaScript, SVG và Canvas 2D. Hai ảnh AI chỉ để tham khảo. Không nhúng, cắt, đồ tự động hay đưa chúng vào bản build.

Ưu tiên cảm ứng điện thoại. Làm bốn màu, đổi cỡ cọ, tẩy, hoàn tác, dấu hoa sen, lá và sóng, giới hạn nét trong thân chậu, xem thử men bóng và quay lại sửa. Giữ nét khi xoay máy, tải lại và ngắt cử chỉ. Đảm bảo mọi nút hoạt động. Để các xưởng khác và quy trình nung cho phiên sau.

Chạy và kiểm tra bản build bằng chuột và cảm ứng mô phỏng. Xem ảnh chụp ở 320×568, 390×844 và 1366×768, sửa lỗi tìm được. Ghi cách chạy vào README, cập nhật docs/STATUS.md. Commit và push thẳng main, xác minh commit trên GitHub. Báo kết quả, ảnh chụp và giới hạn thực tế. Khi đạt tiêu chí, in nguyên prompt Phase 2 từ docs/PROMPTS.md để tôi dùng ở phiên mới rồi dừng.
```

## Phase 2

```text
Trong NgVietKhang/Pottery, triển khai đúng Phase 2. Đọc agents.md, docs/STATUS.md, docs/PLAN.md và phần gốm trong docs/reference/Bai-5.txt. Xem hai tranh trong docs/reference chỉ để tham khảo. Chạy lại màn vẽ Phase 1 trước khi sửa.

Hoàn thiện xưởng gốm từ nhào đất, loại tạp chất, tạo dáng trên bàn xoay, làm khô, trang trí, phủ men đến nung. Dùng lại trình vẽ và dữ liệu hiện có. Dựng tay các vật thể bằng code. Làm kính lúp nhìn thấy lớp men, hình vẽ dưới men và thân gốm. Có lựa chọn chạm thay vuốt, giữ nét khi đổi dáng hoặc quay lại. Lưu sản phẩm dùng cho góc xanh. Không tự điền nhiệt độ bị thiếu.

Chạy kiểm tra Phase 1 và 2, xem ảnh giao diện điện thoại và máy chiếu, thử hai dáng, tải lại và nháp cũ. Sửa lỗi, cập nhật docs/STATUS.md, commit và push main, kiểm tra SHA. Báo kết quả và giới hạn. Khi đạt, in prompt Phase 3 từ docs/PROMPTS.md rồi dừng.
```

## Phase 3

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 3. Đọc agents.md, docs/STATUS.md, docs/PLAN.md và phần thủy tinh của docs/reference/Bai-5.txt. Xem khung trái docs/reference/Goc-xanh.png để tham khảo. Dựng tay bằng code, không dùng ảnh AI trong web.

Làm xưởng thủy tinh gồm chọn nguyên liệu, nghiền và phối trộn, nung, xem bọt CO₂ cùng hai phản ứng đúng mẻ, hạ nhiệt, giữ để thổi, thả để chốt, hoàn thiện và lưu dáng lọ. Vẽ thân trong, cổ nối ống, viền dày và vệt sáng di chuyển theo dáng. Thêm cách bấm tự thổi. Phân biệt khoảng nhiệt sản xuất và tính chất vô định hình. Nối 01 sang 02, giữ nguyên dữ liệu gốm.

Thử giữ ngắn, dài, ngắt chạm, chuyển tab, tải lại, kiểm tra công thức và hồi quy xưởng gốm. Xem ảnh mobile, desktop, sửa lỗi, cập nhật docs/STATUS.md. Commit và push main, xác minh SHA. Báo kết quả và giới hạn. Khi đạt, in prompt Phase 4 từ docs/PROMPTS.md rồi dừng.
```

## Phase 4

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 4 theo agents.md, docs/STATUS.md và docs/PLAN.md. Đọc phần xi măng trong docs/reference/Bai-5.txt. Mở docs/reference/Xi-mang.png làm mẫu bố cục. Dựng mới bằng code, không dùng ảnh AI trong giao diện.

Làm xưởng 03 với hai khay tỉ lệ khoảng 80/20, nghiền và phối trộn, lò quay khoảng 1.450 °C tạo clinker, làm nguội, nghiền với thạch cao, silo và đóng bao. Sang cảnh sử dụng xi măng, tạo vữa, cho chọn thêm nước hoặc sỏi với phản hồi giải thích, đổ khuôn bê tông và tua nhanh đóng rắn. Lưu bệ, giữ lọ và chậu cũ.

Thử cả câu trả lời đúng và sai, thao tác không kéo, tải lại và hồi quy hai xưởng. Xem ảnh điện thoại và máy chiếu, sửa lỗi, cập nhật docs/STATUS.md. Commit và push main, xác minh SHA. Báo kết quả và giới hạn. Khi đạt, in prompt Phase 5 từ docs/PROMPTS.md rồi dừng.
```

## Phase 5

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 5. Đọc agents.md, docs/STATUS.md và docs/PLAN.md. Xem khung phải docs/reference/Goc-xanh.png để lấy cảm hứng. Dựng mới bằng code.

Ghép hành trình vào xưởng, tiếp tục nháp, chơi tuần tự hoặc nhảy xưởng, quay lại và làm lại từng món. Dựng góc xanh bên cửa sổ từ đúng lọ, chậu có nét vẽ và bệ đã lưu. Phân biệt mẫu và kết quả thật. Thêm ba câu ôn tương tác, đặt tên tùy chọn, xuất bưu thiếp PNG và cách lưu dự phòng trên di động. Giữ dữ liệu trên máy người chơi.

Chơi trọn hành trình, thử làm lại một món, tải lại, tên dài, ký tự đặc biệt và lỗi bộ nhớ. Mở file PNG thật đối chiếu nét vẽ, dáng lọ, chữ và bố cục. Xem ảnh mobile và desktop, sửa lỗi. Cập nhật docs/STATUS.md, commit và push main, xác minh SHA. Báo kết quả và giới hạn. Khi đạt, in prompt Phase 6 từ docs/PROMPTS.md rồi dừng.
```

## Phase 6

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 6. Đọc agents.md, docs/STATUS.md, docs/PLAN.md và docs/reference/Bai-5.txt. Chạy bản hiện có. Dựng giao diện mới bằng code theo phong cách các xưởng, không dùng ảnh AI.

Làm sổ tay ngắn theo ngữ cảnh, các phương trình, vật liệu và nghề Việt Nam. Bổ sung chế độ thuyết trình 16:9 có nhảy bước, lùi, tiến, tạm dừng, hiện câu chốt và lộ trình 6 phút hoặc 3 phút. Tách dữ liệu mẫu khỏi tranh cá nhân. Chuẩn bị QR cục bộ cho URL học sinh phù hợp khi có, không công bố URL chưa kiểm tra.

Thử bàn phím, trình chiếu ở hai độ phân giải, mở sổ giữa bài, quay về bản học sinh, kiểm tra công thức và hồi quy lưu ảnh. Sửa lỗi, cập nhật docs/STATUS.md, commit và push main, xác minh SHA. Báo kết quả và giới hạn. Khi đạt, in prompt Phase 7 từ docs/PROMPTS.md rồi dừng.
```

## Phase 7

```text
Trong NgVietKhang/Pottery, hoàn tất Phase 7 theo agents.md, docs/STATUS.md và docs/PLAN.md. Đọc lại docs/reference/Bai-5.txt, xem hai tranh tham khảo và đối chiếu với các màn thực tế. Giữ toàn bộ giao diện dựng bằng code.

Diễn tập trọn bài 6 phút và lối tắt 3 phút. Kiểm tra theo ma trận thiết bị, phiên cũ, cử chỉ ngắt, hiệu năng, chữ Việt, công thức, âm thanh, xuất PNG, đường dẫn con và chạy dự phòng khi mất Internet. Sửa lỗi, tinh chỉnh đồ họa và đo lại. Nêu rõ phần nào chỉ mô phỏng. Hoàn thiện README và gói web tĩnh tải về đã thử, loại toàn bộ ảnh tham khảo và tài liệu khỏi gói.

Cập nhật docs/STATUS.md, commit và push main, xác minh SHA. Chỉ dùng URL và QR học sinh khi có nơi công khai phù hợp đã được phép và kiểm tra. Bàn giao cách chạy, cách thuyết trình, gói web, tình trạng URL, kết quả kiểm thử và giới hạn. Đây là phase cuối.
```
