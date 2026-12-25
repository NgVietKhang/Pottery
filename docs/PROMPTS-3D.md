# Prompt bàn giao Xưởng Silicate 3D

> **Vòng nâng cấp V01–V24** · Xem [megaplan thế hệ 2](MEGAPLAN-3D-V2.md), [ba mẫu duyệt](mau-3d/Bo-cuc.webp) và [prompt mới](PROMPTS-3D-V2.md). Phần dưới lưu lại 10 phase đời đầu.

Đây là lộ trình 3D mới. Số phase bắt đầu lại từ 1. [MEGAPLAN](MEGAPLAN-3D.md) nêu phạm vi, tiêu chí và ma trận kiểm thử. Trước khi in prompt, đối chiếu [tiến độ](STATUS.md) và mã đã chạy. Nếu phase dở dang, viết lại prompt để tiếp tục từ kết quả thật. Mỗi phiên chỉ triển khai một phase.

Phase 10 kết thúc lộ trình. Các prompt dưới đây được giữ để tra cứu. Dùng [README](../README.md) khi đứng lớp và [STATUS](STATUS.md#lộ-trình-3d) khi kiểm tra bản phát hành.

## Phase 1 · Lò gốm 3D

```text
Trong repo NgVietKhang/Pottery, triển khai ngay Phase 1 của MEGAPLAN 3D mới, chỉ làm lò nung gốm. Đọc agents.md, docs/STATUS.md, mục 1–4 và 6–7 trong docs/MEGAPLAN-3D.md cùng phần gốm trong docs/reference/Bai-5.txt. Xem docs/reference/Lo-gom-3D.webp để tham khảo hình khối và ánh sáng, không nhúng ảnh vào web. Kiểm tra main mới nhất, giữ thay đổi có sẵn. Chạy web và chụp màn nung trước khi sửa.

Thay bước firing giữa preview và fired trong #gom bằng lò 3D thật, tích hợp vào hành trình hiện tại. Ưu tiên Three.js đóng gói cục bộ qua build.py. Dựng lò gạch có chiều sâu, buồng đốt, củi, cửa gió, ánh lửa hắt lên đúng chậu vừa vẽ. Giữ hai dáng, dấu, nét và tẩy bằng replay từ app/drawing.js. Không dùng ảnh AI hoặc giả 3D bằng CSS.

Cho chạm củi hoặc bấm “Thêm củi”, chỉnh cửa gió bằng −/+, thấy lửa và mức nhiệt đổi ngay. Lửa yếu thì gợi ý tăng gió, quá mạnh thì cho giảm. Chỉ khi đủ nhiệt mới bấm được “Giữ nhiệt”. Tua nhanh nung và nguội rồi về soi men, lưu chậu như cũ. Không tự qua sau hai giây, không gán °C cho chậu chung.

Giao diện như app gọi món dễ dùng, vật thể lớn, chữ vừa, khay gọn, một hành động chính. Bỏ nút bóng, viền dày và nền rối ở màn này. Giữ nháp cũ, sổ tay, trình chiếu 3/6 phút, bàn phím, giảm chuyển động và đường dự phòng khi thiếu WebGL2.

Code, chạy build dưới /Pottery/, cập nhật các test đang chờ tự nung và kiểm tra hồi quy. Thử cả 3D lẫn dự phòng, xem ảnh 320×568, 390×844 và 1366×768. Sửa lỗi, cập nhật README và docs/STATUS.md. Làm theo quy trình Git trong agents.md, lưu ý main tự phát hành web. Báo cách thử, ảnh trước/sau, kết quả và giới hạn. Khi đạt, in trọn prompt Phase 2 từ docs/PROMPTS-3D.md rồi dừng. Nếu chưa đạt, in prompt tiếp tục Phase 1.
```

## Phase 2 · Trang đầu và chọn xưởng

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 2 của docs/MEGAPLAN-3D.md. Đọc agents.md, docs/STATUS.md và tiêu chí 2A–2C. Chạy bản mới nhất, thử lò 3D Phase 1 và dùng lại cách dựng chậu, ánh sáng, nút và chữ đã kiểm chứng.

Làm bậu cửa sổ 3D có lọ, chậu, bệ, một yêu cầu cho góc xanh và nút Vào xưởng hoặc Chơi tiếp. Chạm vật để chọn nơi làm, có danh sách gọn tương đương. Hiện đúng món mẫu, nháp và món đã lưu. Chuẩn hóa thanh trên, khay và điều hướng cho cả ba xưởng, giữ bốn hash và thứ tự 01 Thủy tinh → 02 Gốm → 03 Xi măng → Góc xanh. Chỉ dựng mô hình chung cần dùng ở trang đầu. Không chuyển trước quy trình của các phase sau.

Thử trên mobile, màn rộng, bàn phím, WebGL2 và dự phòng, nháp cũ, làm lại một món, chế độ trình chiếu, hồi quy lò và gói tĩnh. Đo tải ban đầu. Sửa lỗi, cập nhật README và docs/STATUS.md, làm theo quy trình Git của agents.md. Báo ảnh trước/sau, cách thử, kết quả và giới hạn. Nếu đạt, in prompt Phase 3 từ docs/PROMPTS-3D.md. Nếu dở, in prompt tiếp tục Phase 2.
```

## Phase 3 · Thủy tinh

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 3 theo agents.md, docs/STATUS.md, mục 3A–3C của docs/MEGAPLAN-3D.md và phần thủy tinh trong docs/reference/Bai-5.txt. Dùng lại mô hình lọ trang đầu và nền tảng 3D hiện có. Cho lấy nguyên liệu, nghiền riêng, phối, chỉnh công suất, chạm bọt CO₂, hạ nhiệt, thổi và chốt lọ. Giữ hai cách thổi, phản ứng đúng mẻ và hai khoảng nhiệt. Thử nhịp ngắn, dài, hủy chạm, chuyển tab, tải lại, dữ liệu cũ, gói tĩnh và trình chiếu. Làm đủ ma trận liên quan ở mục 7. Báo ảnh trước/sau, cập nhật tài liệu và Git theo agents.md. Nếu đạt, in prompt Phase 4 từ docs/PROMPTS-3D.md. Nếu dở, in prompt tiếp tục Phase 3.
```

## Phase 4 · Tạo dáng chậu

Khi hồi quy xưởng 01, chạy thêm `python3 -u tests/glass3d.py --chromium /usr/bin/chromium` trên bản build mặc định. Có thể thay đường dẫn bằng Chromium đang có.

```text
Trong NgVietKhang/Pottery, triển khai riêng Phase 4 theo agents.md, docs/STATUS.md, mục 4A–4C của docs/MEGAPLAN-3D.md và phần gốm của Bài 5. Dựng đất, nước, sạn và bàn xoay 3D. Cho nhào, nhặt sạn, đổi dáng tròn hoặc loe, làm khô rồi chuyển vào màn vẽ hiện có. Giữ tọa độ nét, hỗ trợ quay lại, nút thay kéo, lò và trình chiếu. Chạy ma trận liên quan ở mục 7, thử nháp cũ, hai dáng, lưu chậu và sang xi măng. Báo ảnh, cập nhật tài liệu và Git theo agents.md. Nếu đạt, in prompt Phase 5 từ docs/PROMPTS-3D.md. Nếu dở, in prompt tiếp tục Phase 4.
```

## Phase 5 · Vẽ, phủ và soi men

Hồi quy bàn đất và đổi dáng bằng `python3 -u tests/clay3d.py --chromium /usr/bin/chromium` sau khi dựng bản mặc định. Thay đường dẫn Chromium nếu cần.

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 5 theo agents.md, docs/STATUS.md, mục 5A–5C của docs/MEGAPLAN-3D.md và Bài 5. Vẽ lên chậu 3D, tách chế độ xoay xem, giữ bốn màu, cọ, dấu, tẩy, hoàn tác, hai dáng và nháp cũ. Vuốt phủ men, đi qua lò Phase 1, soi mặt cắt ở vị trí đã vẽ. Thử nét sát biên, miệng, ngắt cử chỉ, đổi dáng, kính, PNG, trình chiếu, cảm ứng và phím. Chạy ma trận liên quan ở mục 7, báo ảnh và giới hạn, cập nhật tài liệu và Git theo agents.md. Nếu đạt, in prompt Phase 6 từ docs/PROMPTS-3D.md. Nếu dở, in prompt tiếp tục Phase 5.
```

## Phase 6 · Sản xuất xi măng

Hồi quy vẽ, phủ và soi men bằng `python3 -u tests/paint3d.py --chromium /usr/bin/chromium` sau khi dựng bản mặc định. Có thể thay đường dẫn Chromium.

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 6 theo agents.md, docs/STATUS.md, mục 6A–6C của docs/MEGAPLAN-3D.md và phần xi măng của Bài 5. Dựng phễu, máy nghiền, lò quay công nghiệp và băng chuyền 3D. Điều chỉnh gần 80/20, nung khoảng 1.450 °C, cho thấy clinker, khí làm nguội, thạch cao, nghiền, silo và đóng bao. Giữ bàn sử dụng xi măng hiện tại hoạt động. Kiểm tra không thể bỏ bước cần thiết, nháp, trình chiếu, hai sản phẩm cũ và ma trận liên quan ở mục 7. Báo ảnh, cập nhật tài liệu và Git theo agents.md. Nếu đạt, in prompt Phase 7 từ docs/PROMPTS-3D.md. Nếu dở, in prompt tiếp tục Phase 6.
```

## Phase 7 · Đúc bệ

Hồi quy dây chuyền và việc chuyển bao sang bàn trộn bằng `python3 -u tests/cement3d.py --chromium /usr/bin/chromium` sau khi dựng bản mặc định. Có thể thay đường dẫn Chromium.

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 7 theo agents.md, docs/STATUS.md, mục 7A–7C của docs/MEGAPLAN-3D.md và phần vữa, bê tông của Bài 5. Làm bàn trộn 3D từ bao xi măng đã nhận. Cho chọn vật liệu, trộn vữa, thử thêm nước hoặc sỏi, đổ khuôn, tua nhanh đóng rắn, tháo khuôn và lưu bệ. Giữ vân bệ nhất quán. Thử nhánh sai, đúng, dừng, tải lại, trình chiếu và ma trận liên quan ở mục 7. Báo ảnh, cập nhật tài liệu và Git theo agents.md. Nếu đạt, in prompt Phase 8 từ docs/PROMPTS-3D.md. Nếu dở, in prompt tiếp tục Phase 7.
```

## Phase 8 · Góc xanh và xuất ảnh

Sau khi dựng bản mặc định, chạy `python3 -u tests/casting3d.py --chromium /usr/bin/chromium` để hồi quy bàn đúc, vân bệ và hai sản phẩm cũ. Có thể thay đường dẫn Chromium.

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 8 theo agents.md, docs/STATUS.md và mục 8A–8C của docs/MEGAPLAN-3D.md. Dùng chung mô hình thật của các xưởng cho góc xanh và bưu thiếp. Cho chọn từng món để ôn, phân biệt mẫu và món tự làm, đặt tên và xuất PNG 1080 × 1350 cục bộ. Kiểm tra file thực tế, dấu tiếng Việt, nét, tẩy, dáng, mẫu, đường lưu dự phòng, làm lại một món và ma trận liên quan ở mục 7. Báo ảnh, cập nhật tài liệu và Git theo agents.md. Nếu đạt, in prompt Phase 9 từ docs/PROMPTS-3D.md. Nếu dở, in prompt tiếp tục Phase 8.
```

## Phase 9 · Đứng lớp

```text
Trong NgVietKhang/Pottery, chỉ triển khai Phase 9 theo agents.md, docs/STATUS.md, mục 9A–9C của docs/MEGAPLAN-3D.md và docs/reference/Bai-5.txt. Hoàn thiện sổ tay, trình chiếu 16:9, mốc 6 và 3 phút, câu chốt, tạm dừng, nhảy bước, điều khiển phím và QR đúng nơi. Tách mẫu khỏi dữ liệu thật. Kiểm tra công thức, hai cỡ màn chiếu, ngắt giữa thao tác, bốn khóa học sinh, PNG và ma trận liên quan ở mục 7. Báo ảnh, cập nhật tài liệu và Git theo agents.md. Nếu đạt, in prompt Phase 10 từ docs/PROMPTS-3D.md. Nếu dở, in prompt tiếp tục Phase 9.
```

## Phase 10 · Diễn tập và phát hành

Sau `python3 build.py`, chạy `python3 -u tests/play.py --chromium /usr/bin/chromium` để hồi quy cả hai lộ trình, phím P/C và bốn khóa. Với QR, cài `python3 -m pip install qrcode==8.2 pillow zxing-cpp` rồi chạy `python3 tests/qr.py --chromium /usr/bin/chromium`. Thay đường dẫn Chromium theo máy.

```text
Trong NgVietKhang/Pottery, hoàn tất Phase 10 theo agents.md, docs/STATUS.md và docs/MEGAPLAN-3D.md. Kiểm tra đủ 10A–10C, toàn bộ ma trận mục 7, nội dung Bài 5, các cảnh 3D và đường dự phòng. Đo tải, thời gian khung, bộ nhớ, đổi cảnh. Sửa lỗi rồi diễn tập đủ 6 và 3 phút trên ZIP, thử khi không Internet, kiểm tra PNG, QR, đường dẫn con, tài nguyên, giấy phép và trình duyệt. Cập nhật README, STATUS và Git theo agents.md. Xác minh bản Pages khi phát hành. Bàn giao cách chơi, gói tĩnh, cách đứng lớp, kết quả thật và điểm chưa thử. Nếu còn dở, in prompt tiếp tục Phase 10. Đây là phase cuối.
```
