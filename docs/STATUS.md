# Tiến độ Xưởng Silicate

**Phiên kế tiếp — Phase 5 · Ghép hành trình, ôn bài và xuất bưu thiếp.** Dùng lọ, chậu và bệ đã lưu. Giữ nháp khi chuyển xưởng. Xem [README](../README.md) để chạy và kiểm thử. Chưa công bố website hoặc QR.

| Phase | Phạm vi | Trạng thái |
|---|---|---|
| 0 | Kế hoạch, hướng dẫn, nguồn, prompt | Đã soạn |
| 1 | Chậu vẽ được trên điện thoại | Đã xong, thử cảm ứng mô phỏng |
| 2 | Hoàn thiện quy trình gốm | Đã xong, thử cảm ứng mô phỏng |
| 3 | Nấu và thổi lọ thủy tinh | Đã xong, thử cảm ứng mô phỏng |
| 4 | Sản xuất xi măng và đúc bệ | Đã xong, thử cảm ứng mô phỏng |
| 5 | Hành trình chung, góc xanh, ôn bài và xuất ảnh | Sẵn sàng |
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

### Phase 3 · Thủy tinh từ cát đến lọ hoa

- Mở đường dẫn gốc vào 01 / 03. Chạm ba khay cát trắng SiO₂, soda Na₂CO₃ và đá vôi CaCO₃. Nghiền riêng trong ba cối, phối trộn, nung ở 1.500–1.800 °C. Chạm bọt CO₂ hoặc chọn **Xem phản ứng**. Chỉ hiện hai phương trình trong mẻ này. Hạ nhiệt xuống khoảng 700–1.200 °C để có độ nhớt phù hợp. Màn kế tiếp phân biệt hai khoảng nhiệt sản xuất với tính chất của chất rắn vô định hình, mềm dần khi đun nóng và không có nhiệt độ nóng chảy xác định.
- Giữ bằng chạm, chuột, phím cách hoặc Enter, thả để chốt. Có hai nút tự thổi dáng thon và tròn. Mất chạm, mất capture hoặc ẩn tab sẽ hủy nhịp đang thổi. Chọn **Hoàn thiện lọ** để dựng đứng, cắm hoa và lưu. Thổi lại giữ sản phẩm cũ đến lần xác nhận sau.
- `app/entry.js` mở xưởng gốm khi có `#gom`. `silicate.glass` bản 1 lưu `step`, `items`, `air`, `sound` và `product` trong localStorage. Sản phẩm là `null` hoặc `{air, finished: true}`, với `air` nguyên từ 1 đến 100. Dùng `mountVase(svg, true)(product.air)` trong `app/vase.js` với viewBox `0 0 400 430` để dựng lại lọ. Xưởng 01 không ghi vào `silicate.pottery`. Trước khi sửa đã lưu chậu có sen và tạo nháp khác sát biên bằng bản `90b64cd` trong `tests/phase2.json`. Đã so nguyên chuỗi dữ liệu này trước và sau khi sang 02 rồi tải lại.
- Chạy `python3 build.py`, sau đó `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`. Mở `http://127.0.0.1:4173/Pottery/` hoặc `http://127.0.0.1:4173/Pottery/#gom`. Gói 25 tệp, 136.335 byte trước nén trên Linux. Không kèm PNG, tài liệu hoặc kiểm thử.
- Đã chạy `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 python3 tests/play.py --chromium /usr/bin/chromium --webkit` sau khi bổ sung thư viện WebKit cục bộ trong Cloud. Playwright 1.62.0 với Chromium 156 và WebKit 26.5 headless đạt các ca công thức, thứ tự nhiệt, giữ khoảng 180 ms và 2.400 ms cho hai dáng khác nhau sau tải lại, thả ngoài nút, bàn phím, tự thổi, lưu trữ lỗi, chuyển xưởng và hồi quy gốm. Chromium đạt thêm cảm ứng mô phỏng, hai ngón, ngắt chạm, mất capture, chuyển tab và xoay. Đã thử một lượt liên tục ở 360 × 800 từ lấy nguyên liệu đến lưu chậu, quay lại đổi lọ và mở lại chậu.
- Kiểm tra bố cục và vùng bấm ở 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768 và 1920 × 1080. Đã xem ảnh chụp trên Chromium ở hai cỡ điện thoại dọc, 568 × 320 và cả hai cỡ máy chiếu. Đã sửa cối trông như trộn chung trước khi nghiền, ống đè nút quay lại, thanh hơi tô thiếu chiều cao, trùng ID SVG khi đổi xưởng và mất capture ngay sau khi chạm.
- Dựng tay SVG và CSS. Dáng và phản sáng phụ thuộc lượng hơi, là hình minh họa 2D. Cắt và mài được gộp vào bước hoàn thiện. Chưa thử điện thoại, bút, loa hoặc máy chiếu thật, chưa đo tốc độ khung hình. Khi không ghi được bộ nhớ, thay đổi chỉ còn trong tab hiện tại và mất khi tải lại.
- Phase 4 bắt đầu bằng chạy lại kiểm thử, lưu một lọ và một chậu, rồi kiểm tra cả hai sau khi đúc bệ.

### Phase 4 · Sản xuất xi măng và đúc bệ

- Bắt đầu từ `98fc24e` trên main. Đã chạy kiểm thử Chromium của hai xưởng cũ trước khi sửa và lưu lọ tròn cùng chậu có dấu sen và nét cọ trong `tests/phase3.json`. Đã mở hai tranh tham khảo để so bố cục, đọc phần xi măng trong [Bài 5](reference/Bai-5.txt). Dựng mới cảnh bằng SVG, CSS và JavaScript.
- Sau khi lưu chậu, chọn **Sang xưởng xi măng** hoặc mở thẳng `#xi-mang`. Hai khay luôn cộng thành 100%. Giữ mốc khoảng 80% đá vôi và 20% đất sét của nguyên liệu thô. Chấp nhận từ 77% đến 83% đá vôi để dễ thao tác. Có thể kéo thanh, dùng phím mũi tên hoặc bấm **Mốc 80/20**.
- Nghiền nhỏ, phối trộn, nung trong lò quay khoảng 1.450 °C rồi dừng ở câu hỏi “Đóng bao được chưa?”. Clinker rơi xuống băng chuyền. Người chơi bật khí nén để làm nguội, thêm thạch cao và nghiền mịn để thu được bột xi măng. Chuyển vào silo, đóng bao rồi sang bàn trộn.
- Xi măng, nước và cát tạo vữa. Chọn nước sẽ được gợi ý về cốt liệu thô và có thể thử lại ngay. Chọn sỏi tạo bê tông. Đổ khuôn, tua nhanh đông kết và cứng dần trong khoảng 2,2 giây, nhấc khuôn và bấm **Lưu cho góc xanh**. Có thể bỏ qua hoạt cảnh và dùng chế độ giảm chuyển động.
- `silicate.cement` phiên bản 1 lưu `step`, `limestone` (phần trăm đá vôi), `retry` (đã chọn thêm nước), `sound` và `product`. Sản phẩm là `null` hoặc `{cast:true, pattern:1}`. Giữ bệ cũ đến lần xác nhận tiếp theo. Dùng `pedestal()` trong `app/casting.js` để dựng lại bệ với viewBox `0 0 400 180`. Vân sỏi cố định. Không ghi vào khóa lọ hoặc chậu.
- Chạy `python3 build.py` và `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`. Mở `http://127.0.0.1:4173/Pottery/` hoặc `http://127.0.0.1:4173/Pottery/#xi-mang`. Gói 33 tệp, 180.749 byte trước nén trên Linux. Không chứa PNG, tài liệu hay kiểm thử.
- Đã bổ sung thư viện WebKit cục bộ trong Cloud rồi chạy `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 python3 tests/play.py --chromium /usr/bin/chromium --webkit`. Playwright 1.62.0 với Chromium 156 và WebKit 26.5 headless đạt hồi quy hai xưởng, thử cả hai lựa chọn, chỉ dùng phím, nhấn đúp, đi lùi, tua đủ và bỏ qua, tải lại giữa bước, đúc lại, nháp hỏng và lưu trữ bị khóa. So nguyên chuỗi dữ liệu lọ và chậu trước và sau khi lưu bệ. Chromium thử thêm cảm ứng mô phỏng, kéo tỉ lệ, chạm đúp tại cùng tọa độ và xoay màn hình. Đã chơi liền ba xưởng ở 390 × 844 với lọ thon và chậu có dấu sóng, thử riêng xưởng 03 bằng nút ở cỡ chữ 125%.
- Kiểm tra vùng bấm và tràn trang ở 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768 và 1920 × 1080. Đã xem ảnh chụp Chromium ở 320 × 568, 390 × 844, 568 × 320 và hai cỡ máy chiếu. Đã sửa đất sét bị ép dẹt, khuôn che nhãn bê tông và ID SVG trùng khiến vữa mất màu khi đi từ gốm sang xi măng. Một lượt WebKit báo lỗi nạp mô-đun. Đã bỏ thao tác mở xưởng ngay trước khi tải lại trong phần chuẩn bị dữ liệu thử. Hai lượt riêng xưởng 03 sau đó đều đạt.
- Giới hạn còn lại gồm hoạt cảnh minh họa 2D, một kiểu bệ, chưa thử điện thoại, máy chiếu hoặc loa thật, chưa đo tốc độ khung hình. Khi không ghi được localStorage, dữ liệu mới chỉ tồn tại trong tab hiện tại và mất khi tải lại.
- Phase 5 bắt đầu bằng chạy lại bộ thử rồi dùng ba sản phẩm đã lưu để ghép góc xanh, kiểm tra giữ nguyên hai món còn lại khi chơi lại một xưởng.

### Mẫu ghi sau mỗi phase

- Đã hoàn thành và cách mở bản chạy
- Lệnh kiểm tra đã chạy và kết quả thực tế
- Cỡ màn hình, trình duyệt, tương tác đã quan sát
- Quyết định mới, dữ liệu cần giữ và lỗi còn tồn tại
- Phase tiếp theo và việc đầu tiên cần làm
