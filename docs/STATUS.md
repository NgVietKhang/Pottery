# Tiến độ Xưởng Silicate

**Phiên kế tiếp — Phase 7 · Kiểm thử, tối ưu và bàn giao.** Bắt đầu bằng diễn tập có bấm giờ trên cả hai lộ trình. Xem [README](../README.md) để chạy và kiểm thử. Chưa công bố website hoặc QR.

| Phase | Phạm vi | Trạng thái |
|---|---|---|
| 0 | Kế hoạch, hướng dẫn, nguồn, prompt | Đã soạn |
| 1 | Chậu vẽ được trên điện thoại | Đã xong, thử cảm ứng mô phỏng |
| 2 | Hoàn thiện quy trình gốm | Đã xong, thử cảm ứng mô phỏng |
| 3 | Nấu và thổi lọ thủy tinh | Đã xong, thử cảm ứng mô phỏng |
| 4 | Sản xuất xi măng và đúc bệ | Đã xong, thử cảm ứng mô phỏng |
| 5 | Hành trình chung, góc xanh, ôn bài và xuất ảnh | Đã xong, thử cảm ứng mô phỏng |
| 6 | Sổ tay và chế độ thuyết trình | Đã xong, thử máy chiếu mô phỏng |
| 7 | Kiểm thử, tối ưu, bàn giao | Sẵn sàng |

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

### Phase 5 · Ghép hành trình, ôn bài và xuất bưu thiếp

- Bắt đầu từ `45deb91` trên `origin/main`. Đã chạy lại ba xưởng trên Chromium trước khi sửa, đọc [Bài 5](reference/Bai-5.txt) và xem hai tranh tham khảo. Cảnh bậu cửa sổ, vệt nắng, cây và bóng đổ dựng bằng SVG, CSS và Canvas. Bản dọc đặt tranh giữa màn hình, bản rộng dành bên trái cho tranh.
- Trang đầu có câu hỏi mở bài, ba món mẫu khi chưa chơi, **Vào xưởng** hoặc **Chơi tiếp** và xác nhận trước khi bắt đầu lại. Chọn xưởng qua nút tiến độ hoặc mở trực tiếp `#thuy-tinh`, `#gom`, `#xi-mang`, `#goc-xanh`. Chơi tuần tự qua ba xưởng rồi bấm **Góc xanh** sau khi lưu bệ. Có thể xem góc xanh từ bất kỳ xưởng nào.
- `app/entry.js` giữ `silicate.journey` bản 1 gồm đường đi gần nhất, tên và ba cờ trả lời đúng. Tiến độ lấy từ `product` trong từng xưởng. Với dữ liệu cũ, ưu tiên nháp đang làm. Chơi lại chỉ thay món khi chốt. Mẫu không ghi vào nháp. Các nút dưới tranh ghi **Mẫu** hoặc **Bạn làm**, tiêu đề PNG cũng nêu các món mẫu nếu có.
- `app/art.js` dựng lại lọ theo lượng hơi, bệ theo vân sỏi cố định của Phase 4 và chậu theo dáng đã lưu. `potLayers` tách thân và men. `replay` vẽ các nét, dấu và tẩy theo thứ tự trên lớp riêng giữa thân và men, dùng cùng biên với xưởng. Chạm vào tranh hoặc bấm từng nút để ôn nhiệt độ nung phối liệu, lớp men và cốt liệu thô. Có gợi ý và thử lại.
- **Lưu ảnh** chờ phông Nunito, ghép tranh với tiêu đề và tên tùy chọn tối đa 40 ký tự Unicode sau chuẩn hóa NFC. Tên được vẽ như văn bản. Tệp PNG 1080 × 1350 tạo ngay trên máy. Ảnh trong hộp tải dùng chính tệp này để nhấn giữ khi trình duyệt chặn tải.
- Đã chạy `python3 build.py` và `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`. Mở `http://127.0.0.1:4173/Pottery/`. Gói 37 tệp, 214.394 byte trước nén, không kèm tranh tham khảo, tài liệu hoặc kiểm thử.
- Sau khi cài WebKit và bổ sung thư viện cục bộ trong Cloud, chạy `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 python3 -u tests/play.py --chromium /usr/bin/chromium --webkit`. Playwright 1.62.0, Chromium 156 và WebKit 26.5 headless trên Linux đạt kiểm thử hành trình và hồi quy ba xưởng. Có một lượt Chromium sai số nét sau khi đổi tab, năm lần chạy riêng sau đó đều đạt. Đã thêm bước chờ tab hiện và có tiêu điểm trước khi chạm tiếp. Lượt chạy toàn bộ cuối cùng đạt. Chơi thêm một lượt cảm ứng mô phỏng ở 390 × 844 từ trang đầu đến tải bưu thiếp có sen lam, lá ngọc và sóng, rồi tải lại ở 1366 × 768.
- Đã thử nháp cũ, quay về trang đầu, tải lại giữa hành trình, nhảy xưởng, cả hai đáp án của từng câu, làm lại riêng chậu loe thành chậu tròn, giữ nguyên dữ liệu lọ và bệ, hủy và xác nhận bắt đầu lại. Đã mở PNG tải xuống với tên trống, tên dài, dấu tiếng Việt và ký tự đặc biệt, đối chiếu dáng lọ, sen, lá, sóng, nét cọ, khoảng tẩy, chữ và bố cục. Bộ thử giải mã PNG và so các điểm ảnh có độ đục 100% với tranh. Đã thử dữ liệu hỏng, khóa lưu trữ, giả lập hết dung lượng, xuất ảnh trong tab và xoay máy.
- Đã đo vùng bấm và tràn trang ở 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768 và 1920 × 1080. Đã xem ảnh điện thoại dọc, ngang và máy tính, thử tăng cỡ chữ trang đầu lên 125%. Đã sửa nền hụt ở màn hình rộng, khoảng trống dưới nút, lá chạm hoa văn và hộp lưu ảnh phải cuộn trên điện thoại ngang.
- Giới hạn gồm hình minh họa 2D, một mẫu vân bệ, chưa kiểm chứng menu nhấn giữ lưu ảnh trên iOS hoặc Android thật, chưa thử máy chiếu và loa thật. Khi không ghi được bộ nhớ, thay đổi mới chỉ còn trong tab hiện tại. Chưa bật hosting công khai.
- Phase 6 bắt đầu bằng chạy bản hiện tại, giữ một bài đang vẽ và một bưu thiếp để thử sổ tay, dữ liệu trình diễn riêng và đường quay về bài học sinh.

### Phase 6 · Sổ tay và chế độ thuyết trình

- Bắt đầu từ `238a518` trên `origin/main`. Đã chạy bộ thử Chromium trước khi sửa, giữ nháp và bưu thiếp Phase 5 để đối chiếu. Đã xem hai tranh tham khảo và đọc [Bài 5](reference/Bai-5.txt). Hình trong sổ tay dựng bằng SVG, trình chiếu dùng lại xưởng tương tác trên sân khấu rộng. Không đưa ảnh tham khảo vào web.
- Bấm hình cuốn sách ở trang đầu, các xưởng, góc xanh hoặc khi trình chiếu. `app/handbook.js` có 10 mục, mở đúng chủ đề theo bước, có phần đọc thêm về vật liệu và nghề Việt Nam. Hai phản ứng với đá vôi và soda dùng chung với xưởng 01. Phản ứng kali chỉ hiện khi mở trường hợp có K₂CO₃. Không điền bảng nhiệt độ gốm còn thiếu. Đóng sổ trả tiêu điểm về nút mở. `app/timer.js` giữ thời gian còn lại của hoạt cảnh.
- Chọn **Trình chiếu** ở trang đầu hoặc **Trình chiếu từ đây** trong **Chọn xưởng**. `app/show.js` có 16 mốc cho 6 phút và 6 mốc cho 3 phút. Bản ngắn vào thẳng thổi lọ, đóng sen, soi men, thêm sỏi rồi nhận tranh. Mốc là gợi ý, đồng hồ đếm lên. Dùng danh sách theo xưởng, ← →, **Tạm dừng** và **Hiện câu chốt**. Escape đóng hộp thoại hoặc khay trước khi thoát về học sinh.
- Lượt mẫu chỉ ở bộ nhớ, có trạng thái riêng của cả ba xưởng, câu ôn và tên. Không đổi đường dẫn hay ghi đè bốn khóa học sinh. Quay lại bằng **Bản học sinh**. Khi tải lại, lượt mẫu bị bỏ và trang học sinh được mở theo URL. Nếu bộ nhớ bị khóa, bài học sinh chỉ còn trong tab như trước.
- Chạy `python3 build.py`, `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist` và mở `http://127.0.0.1:4173/Pottery/`. Bản mặc định gồm 41 tệp, 248.337 byte trước nén trên Linux, không có QR, ảnh PNG, tài liệu hay kiểm thử.
- Đã chạy `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 python3 -u tests/play.py --chromium /usr/bin/chromium --webkit` sau khi bổ sung thư viện cục bộ cho WebKit trong Cloud. Playwright 1.62.0, Chromium 156 và WebKit 26.5 headless trên Linux. Đi hết hai lộ trình bằng phím ở 1366 × 768 và 1920 × 1080, thử lùi, nhảy bước, hiện câu chốt, sửa tên và dùng phím trên thanh trượt, Canvas. Đã dừng lúc đóng rắn, mở sổ lúc nung, đợi quá thời gian hoạt cảnh rồi tiếp tục. Đối chiếu cả ba phương trình với tệp nguồn. Đã sửa nền ô chọn bước trên WebKit và giảm độ đậm của vân giấy.
- Hồi quy hành trình, ba xưởng và xuất PNG. Trên Chromium, sau khi vào trình chiếu từ góc xanh, thao tác và đổi tên mẫu rồi thoát, bốn khóa lưu trữ và PNG 1080 × 1350 trùng từng byte với bản Phase 5 đã giữ. Đã xem ảnh chụp hai cỡ trình chiếu và điện thoại. Thử thêm cảm ứng mô phỏng khi chặn lưu trữ, mở sổ, xoay ở 320 × 568, 568 × 320, 390 × 844, 844 × 390, 430 × 932, tăng cỡ chữ lên 125% rồi trở về nháp.
- `python3 tests/qr.py --chromium /usr/bin/chromium` với qrcode 8.2, Pillow và zxing-cpp. Thử trên tên miền giả lập, chặn mạng, đọc lại mã từ màn hình, giữ đường dẫn con, loại truy vấn và phần sau dấu #. Đã sửa QR tràn vùng đọc ở 1366 × 768. Ẩn mã khi chạy cục bộ, thiếu hình hoặc rời mở bài. Cờ build `--verified-student-url` chỉ dành cho đường dẫn HTTPS đã được phép và kiểm tra riêng. Chưa có địa chỉ phát cho lớp, chưa bật hosting.
- Chưa kiểm tra trên máy chiếu, điện thoại, loa thật hoặc quét bằng camera thật. Đã thử các mốc bằng thao tác, chưa diễn tập theo thời lượng nói thực tế. Phase 7 bắt đầu bằng diễn tập 6 phút và 3 phút rồi kiểm tra theo ma trận, đo hiệu năng, thử dự phòng và bàn giao.

### Mẫu ghi sau mỗi phase

- Đã hoàn thành và cách mở bản chạy
- Lệnh kiểm tra đã chạy và kết quả thực tế
- Cỡ màn hình, trình duyệt, tương tác đã quan sát
- Quyết định mới, dữ liệu cần giữ và lỗi còn tồn tại
- Phase tiếp theo và việc đầu tiên cần làm
