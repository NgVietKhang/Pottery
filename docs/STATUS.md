# Tiến độ Xưởng Silicate

**Phiên kế tiếp — Phase 3 · Thủy tinh từ cát đến lọ hoa.** Chạy lại xưởng gốm và giữ nguyên nháp cùng sản phẩm khi nối 01 sang 02. Xem [README](../README.md) để chạy và kiểm thử. Chưa công bố website hoặc QR.

| Phase | Phạm vi | Trạng thái |
|---|---|---|
| 0 | Kế hoạch, hướng dẫn, nguồn, prompt | Đã soạn |
| 1 | Chậu vẽ được trên điện thoại | Đã xong, thử cảm ứng mô phỏng |
| 2 | Hoàn thiện quy trình gốm | Đã xong, thử cảm ứng mô phỏng |
| 3 | Nấu và thổi lọ thủy tinh | Sẵn sàng |
| 4 | Sản xuất xi măng và đúc bệ | Chờ 3 |
| 5 | Hành trình chung, góc xanh, ôn bài và xuất ảnh | Chờ 4 |
| 6 | Sổ tay và chế độ thuyết trình | Chờ 5 |
| 7 | Kiểm thử, tối ưu, bàn giao | Chờ 6 |

## Cách tiếp tục

Đọc [agents.md](../agents.md), [kế hoạch](PLAN.md) và [prompt đúng phase](PROMPTS.md). Xem lịch sử bằng `git log --oneline -10`. Đối chiếu commit thực tế trên main nếu checkout đang ở nhánh khác. Khi làm xong, cập nhật bảng và ghi thêm một mục bên dưới.

## Nhật ký

### Phase 0

- Quyết định dùng 2D dựng tay, lấy màn vẽ chậu làm phép thử đầu tiên. Hai PNG trong [tài liệu tham khảo](reference/) chỉ dùng để xem. Tệp bài học giữ nội dung người dùng gửi, đã dọn khoảng trắng cuối tệp.
- Chưa có bản chụp SGK, bảng nhiệt độ nung gốm đầy đủ, tên làng thổi thủy tinh hoặc địa chỉ hosting. Các điểm này không cản trở Phase 1.
- Việc đầu tiên của Phase 1 là mở khung giữa của tranh Góc xanh, xác định bố cục 390 × 844 và dựng chậu có thể vẽ thật. Không cần người dùng gửi lại hình.

### Phase 1 · Vẽ lên chậu

- Mở vào xưởng 02 / 03, chậu ngà đã khô trên bàn xoay. Chọn bốn màu, hai cỡ cọ, tẩy, dấu sen, lá và sóng. Hoàn tác theo cử chỉ. Nút Tráng men mở bản xem thử, Vẽ tiếp giữ tranh. Nút quay lại khi vẽ mở xác nhận xóa. Âm thanh mặc định tắt.
- Chạy trực tiếp bằng `python3 -m http.server 4173 --bind 127.0.0.1 --directory app`. Đã tạo gói bằng `python3 build.py`, chạy `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist` và thử tại `http://127.0.0.1:4173/Pottery/`. Gói gồm 15 tệp, tổng 72.883 byte trước nén theo kích thước tệp trên Linux. Không kèm PNG, tài liệu hoặc kiểm thử. Phông Nunito 900 nằm trong gói cùng giấy phép.
- Đã chạy `python3 tests/play.py --chromium /usr/bin/chromium --webkit` với Playwright 1.62.0 trên Linux, Chromium 156 và WebKit 26.5 headless. Môi trường Cloud cần bổ sung thư viện WebKit cục bộ và đặt `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` cho lần chạy này. Cả hai trình duyệt đạt các ca chuột, bàn phím, chấm, kéo ra ngoài rồi trở vào, màu, dấu, tẩy, hoàn tác, xem men, làm lại, dữ liệu hỏng và lưu trữ bị chặn. Chromium đạt thêm các ca cảm ứng mô phỏng, hai ngón, nhấn đúp, mất capture, chuyển tab, xoay và tải lại khi xem men.
- Kiểm tra kích thước và vùng bấm ở 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768 và 1920 × 1080. Đã xem ảnh chụp ở ba cỡ bắt buộc và khi xoay ngang. Đã sửa khay tràn ở 568 × 320, chấm bị mất khi chạm nhanh, phản sáng che màu ở vành và cán cọ bị cắt.
- So với tranh mẫu, chậu mở đầu trơn, cọ nằm trong khay mở rộng, nền và vân gỗ cách điệu bằng SVG, lớp men có phản sáng cố định. Chưa thử máy thật, bút thật, loa thực hoặc đo tốc độ khung hình. Nếu trình duyệt từ chối ghi, chỉ giữ được thay đổi mới trong tab đang mở.
- Bảo toàn nháp `silicate.pottery` phiên bản 1 trong localStorage. `app/draft.js` lưu dáng `tapered`, bước `draw` hoặc `preview`, dụng cụ, màu, âm thanh và chuỗi `actions`. Mỗi hành động có các đoạn `paths` gồm cặp x, y nguyên từ 0 đến 4000 theo khung chậu 400 × 400. Mỗi đoạn mới bắt đầu khi vào lại biên. `app/pot.js` định nghĩa đường biên dùng chung, `app/drawing.js` vẽ lại theo thứ tự. Bước xem thử chưa đánh dấu đã nung.
- Phase 2 bắt đầu bằng việc chạy lại kiểm thử và tạo một nháp có nét sát biên. Giữ khả năng đọc nháp này khi thêm hai dáng, kết nối nút quay lại với tạo hình và thay bước xem thử bằng quy trình phủ men, nung và soi.

### Phase 2 · Làm chậu từ đất và khám phá lớp men

- Trước khi sửa, đã chạy bản build Phase 1 tại `cce7ea9`, thử vẽ, xem men và lưu nháp có nét sát biên, sen, sóng vào `tests/phase1.json`. Hai tranh tham khảo chỉ dùng để xem.
- Vào thẳng xưởng 02 / 03. Thêm nước, nhào ba lần, nhặt sạn, đặt lên bàn xoay, chọn dáng tròn hoặc loe, làm khô, vẽ và phủ men. Có nút thay cho vuốt, kéo. Có thể quay lại sửa tranh và đổi dáng. Màn “Nung ở nhiệt độ cao” chạy khoảng hai giây, có bỏ qua, rút ngắn khi bật giảm chuyển động. Bảng nhiệt độ trong nguồn để trống nên không gán số cho chậu.
- Kéo kính hoặc bấm **Soi tự động** để phóng to nét và xem sơ đồ mặt cắt gồm men trong, hình vẽ dưới men và thân gốm. Khi không có nét nhìn thấy, kính hiển thị hoa văn mẫu có nhãn riêng. Bấm **Lưu cho góc xanh** để xác nhận sản phẩm. Làm chậu mới giữ sản phẩm cũ cho đến lần xác nhận tiếp theo.
- Giữ khóa `silicate.pottery` trong localStorage. Bản 2 đọc nháp v1 ở cả `draw` và `preview`, giữ các tọa độ cũ. Mỗi hành động có `shape: "round"` nếu tạo trên dáng tròn, mặc định là `tapered`. Hàm `scaleAt` trong `app/pot.js` cho tỉ lệ ngang theo độ cao để vẽ lại các hành động trên dáng đích. Không sửa tọa độ gốc khi chuyển dáng. Dùng `product` gồm `shape`, bản sao `actions`, `glazed: true` và `fired: true` cho góc xanh. Giá trị ban đầu là `null`.
- Chạy `python3 build.py` rồi `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`. Mở `http://127.0.0.1:4173/Pottery/`. Gói 19 tệp, 100.522 byte trước nén trên Linux, không kèm PNG, tài liệu hay kiểm thử.
- Đã chạy `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 python3 tests/play.py --chromium /usr/bin/chromium --webkit` sau khi bổ sung thư viện cục bộ cho WebKit trong Cloud. Playwright 1.62.0 với Chromium 156 và WebKit 26.5 headless đạt hồi quy trình vẽ và quy trình gốm, cả hai dáng, nháp cũ, chậu trơn, nung đủ và bỏ qua, kính lúp, chơi lại, tải lại giữa bước, nháp hỏng và bộ nhớ bị chặn. Chromium đạt thêm cảm ứng mô phỏng, ngắt vuốt, hai ngón, chuyển tab và xoay máy.
- Kiểm tra vùng bấm và tràn trang qua toàn bộ quy trình ở 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768, 1920 × 1080. Đã xem ảnh chụp ở 320 × 568, 390 × 844 và hai cỡ máy chiếu. Đã sửa vị trí chậu trong lò, chữ nút Vẽ tiếp và lỗi bỏ qua lần chạm hợp lệ sau nhấn đúp.
- Giới hạn còn lại gồm mặt cắt minh họa, hai dáng định sẵn, chưa thử điện thoại, bút, loa hoặc máy chiếu thật, chưa đo tốc độ khung hình. Khi không ghi được localStorage, thay đổi mới chỉ còn trong tab. Chưa ghép cảnh góc xanh.
- Phase 3 bắt đầu bằng chạy lại bộ thử trên và lưu một chậu, sau đó kiểm tra sản phẩm này khi nối từ xưởng thủy tinh sang gốm.

### Mẫu ghi sau mỗi phase

- Đã hoàn thành và cách mở bản chạy
- Lệnh kiểm tra đã chạy và kết quả thực tế
- Cỡ màn hình, trình duyệt, tương tác đã quan sát
- Quyết định mới, dữ liệu cần giữ và lỗi còn tồn tại
- Phase tiếp theo và việc đầu tiên cần làm
