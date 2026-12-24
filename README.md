# Xưởng Silicate · Thổi lọ, làm chậu và đúc bệ

Trang đầu mở ở bậu cửa sổ. Bấm **Vào xưởng** để lần lượt thổi lọ, làm chậu và đúc bệ. Khi đã có nháp, bấm **Chơi tiếp** để trở lại nơi vừa chơi. Tải lại ngay trong xưởng sẽ mở bước đã lưu. **Bắt đầu lại** ở trang đầu cần xác nhận và xóa cả hành trình.

Bấm **Chọn xưởng** hoặc nút tiến độ như **01 / 03** để đi thẳng đến một xưởng, xem góc xanh hoặc về trang đầu. Có thể thêm `#thuy-tinh`, `#gom`, `#xi-mang` hoặc `#goc-xanh` vào cuối địa chỉ. Mỗi xưởng có nháp riêng. Để thay một món, vào xưởng của món đó rồi chọn **Thổi lại**, **Làm chậu mới** hoặc **Đúc bệ mới**.

## Chạy trên máy

Dùng Python 3.10 trở lên và trình duyệt hiện đại. Từ thư mục gốc của repo, chạy

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory app
```

Mở [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Dừng bằng Ctrl+C. Trang dùng JavaScript mô-đun nên cần mở qua HTTP.

## Tạo và chạy bản build

```sh
python3 build.py
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Mở [http://127.0.0.1:4173/Pottery/](http://127.0.0.1:4173/Pottery/). Lệnh build tạo lại `dist/Pottery/` từ `app/`. Chỉ thư mục này cần có trên máy chủ tĩnh. Các đường dẫn đều tương đối. Không cần npm, CDN hay dịch vụ lưu dữ liệu.

## Cách chơi

### 01 · Thủy tinh

- Chạm cả ba khay để lấy cát trắng, soda và đá vôi. Nghiền riêng từng loại, phối trộn rồi nung. Chạm bọt CO₂ hoặc chọn **Xem phản ứng**.
- Hạ nhiệt để đạt độ nhớt thích hợp rồi chọn **Vì sao thổi được?** để phân biệt khoảng nhiệt sản xuất với tính chất của thủy tinh.
- Giữ **Giữ để thổi** bằng ngón tay, chuột, phím cách hoặc Enter. Thả để chốt dáng. Có thể bấm **Tự thổi · Thon** hoặc **Tự thổi · Tròn**. Khi mất chạm hoặc chuyển tab, nhịp thổi dở sẽ bị hủy.
- Bấm **Thổi lại** để đổi dáng. **Hoàn thiện lọ** dựng lọ đứng, cắm hoa và lưu cho góc xanh. Lọ cũ được giữ đến khi bạn hoàn thiện lọ mới.
- Bấm **Sang xưởng gốm** để tiếp tục với nháp hoặc chậu đã lưu. Dùng nút quay lại của trình duyệt để về lọ.

### 02 · Gốm

- Thêm nước, nhào đất ba lần rồi nhặt hết sạn. Có thể vuốt trên đất, chạm từng viên sạn hoặc dùng nút phía dưới.
- Đặt đất lên bàn xoay. Kéo ngang sang trái để tạo dáng tròn, sang phải để tạo dáng loe hoặc chọn nút **Tròn** hay **Loe**. Bấm **Làm khô** để chuyển sang vẽ.
- Chọn màu, chạm để chấm hoặc kéo để vẽ. Mở nút hình cọ bên cạnh màu vàng để chọn cọ nhỏ, cọ lớn, tẩy, sen, lá hoặc sóng. Chạm vào thân chậu để đóng dấu. Chọn lại cọ để vẽ tự do.
- Mũi tên cong hoàn tác từng cử chỉ, kể cả dấu và tẩy. Khi nhấc ngón tay ngoài chậu, chỉ phần đã vẽ trên thân được giữ lại.
- Chọn **Tráng men**, vuốt trên chậu hoặc bấm **Phủ tự động**. Chọn **Vẽ tiếp** để sửa. Khi đang vẽ, mũi tên trên cùng đưa bạn về bàn xoay. Đổi dáng vẫn giữ nét.
- Bấm **Nung chậu**. Sau khoảng hai giây hoặc khi bấm **Bỏ qua**, kéo kính lúp trên chậu hay bấm **Soi tự động**. Với chậu trơn, hoa văn mẫu chỉ hiện trong kính.
- Bấm **Lưu cho góc xanh** để chốt chậu. Bạn có thể làm chậu mới sau khi xác nhận xóa nháp. Chậu đã lưu chỉ được thay khi bạn lưu sản phẩm tiếp theo.
- Bấm loa để bật hoặc tắt âm phản hồi. Trang mới mặc định im lặng.
- Dùng Tab hoặc Shift+Tab để chuyển nút, Enter hoặc phím cách để chọn. Khi chậu có tiêu điểm, vị trí ban đầu ở giữa. Dùng các phím mũi tên để di chuyển, giữ thêm Shift để đi từng bước nhỏ. Bấm Enter hoặc phím cách để chấm, tẩy hoặc đặt dấu. Escape đóng khay phụ hoặc hộp thoại.

### 03 · Xi măng

- Kéo thanh tỉ lệ, dùng phím mũi tên hoặc bấm **Mốc 80/20** để lấy khoảng 80% đá vôi và 20% đất sét. Nghiền nhỏ, phối trộn và nung trong lò quay.
- Clinker chưa thể đóng bao. Bật khí làm nguội, thêm thạch cao và nghiền mịn. Chuyển xi măng vào silo, đóng bao rồi chọn **Sử dụng xi măng**.
- Trộn xi măng, nước và cát thành vữa. Chọn vật liệu cần thêm để tạo bê tông. Nếu chọn sai, đọc gợi ý và thử lại ngay.
- Đổ vào khuôn, tua nhanh đóng rắn, nhấc khuôn và bấm **Lưu cho góc xanh**. Đúc bệ mới vẫn giữ bệ đã lưu cho đến lần xác nhận tiếp theo.

### Góc xanh và bưu thiếp

- Sau khi lưu bệ, bấm **Góc xanh**. Mỗi món được ghi **Bạn làm** hoặc **Mẫu**. Món mẫu chỉ lấp chỗ trống. Bạn có thể quay lại xưởng để làm món đó bất cứ lúc nào.
- Chạm vào từng món trong tranh hoặc bấm **Lọ**, **Chậu**, **Bệ** để ôn bài. Nếu chọn sai, đọc gợi ý rồi thử lại. Dấu tích cho biết câu đã trả lời đúng.
- Bấm **Lưu ảnh**. Có thể đặt tên tác phẩm tối đa 40 ký tự hoặc để trống. Bấm **Tải PNG** để lưu bưu thiếp 1080 × 1350. Nếu trình duyệt di động chặn tải, nhấn giữ ảnh xem trước và chọn lưu ảnh trong menu của máy.
- Tên và tranh được xử lý ngay trên máy. Tên không được thêm vào đường dẫn hay tên tệp. Nếu dùng món mẫu, tiêu đề bưu thiếp sẽ ghi rõ món nào.

Bản nháp tự lưu trong `localStorage` theo địa chỉ, cổng và trình duyệt. Nếu bị chặn hoặc hết chỗ, trang báo lỗi và vẫn chơi được trong tab hiện tại. Xóa dữ liệu trang sẽ xóa cả bản nháp, lọ, chậu và bệ đã lưu. Trang đọc được nháp Phase 1 ở bước vẽ hoặc xem men. Tên tác phẩm và câu đã ôn cũng chỉ lưu trong trình duyệt đang dùng.

## Sổ tay và trình chiếu

Bấm hình cuốn sách để đọc mục ứng với bước hiện tại. Chọn mục khác trong danh sách hoặc lật trang bằng **Trước** và **Sau**. Bấm dòng có tam giác để xem thêm. **Đóng** hoặc Escape trở về đúng bước và tiếp tục hoạt cảnh đang dở.

- Trên máy chiếu 16:9, bấm **Trình chiếu** ở trang đầu. Khi đang chơi, mở **Chọn xưởng** rồi bấm **Trình chiếu từ đây** để tới mốc tương ứng trong bài mẫu.
- Chọn **6 phút** cho 16 mốc hoặc **3 phút** cho 6 mốc. Bản ngắn đi từ mở bài đến thổi lọ, in sen, soi men, thêm sỏi và góc xanh. Đổi lộ trình đưa người nói về mở bài và đặt lại đồng hồ.
- Đồng hồ đếm thời gian đã nói. Mốc trong danh sách là gợi ý. Dùng **Lùi**, **Tiến**, phím ← → hoặc chọn mốc theo xưởng. Các nút trong cảnh vẫn dùng được. Khi nhảy qua công đoạn, xưởng dùng mẫu cho phần còn thiếu.
- **Hiện câu chốt** mở phần trả lời. **Tạm dừng** giữ cảnh và đồng hồ đến khi bấm **Tiếp tục**. Mở sổ khi đang tạm dừng rồi đóng lại vẫn giữ trạng thái dừng.
- Dùng Tab và Enter để chọn nút. Khi đang sửa tên, chỉnh thanh trượt hoặc đặt dấu, phím mũi tên điều khiển chính công cụ đó. Escape đóng hộp thoại hoặc khay đang mở. Bấm **Bản học sinh** hoặc Escape để thoát trình chiếu.
- Lượt mẫu dùng bộ nhớ riêng, kể cả tên và câu ôn. Thoát trình chiếu hoặc tải lại sẽ bỏ lượt mẫu. Bài học sinh vẫn giữ nguyên. Mỗi máy hoạt động độc lập.

### QR tùy chọn

Bản mặc định ẩn QR. Chỉ khi đã được phép công bố và thử thành công bản học sinh trên một phiên độc lập, mới cài `python3 -m pip install qrcode==8.2` và chạy `python3 build.py --verified-student-url "$URL_HOC_SINH"` với biến chứa địa chỉ HTTPS đã xác minh. Dùng đúng đường dẫn sau chuyển hướng, kể cả dấu gạch cuối nếu có.

Lệnh này tạo SVG cục bộ bằng python-qrcode (BSD), giữ đường dẫn con, bỏ truy vấn và phần sau dấu #. Lệnh chỉ kiểm tra định dạng. Người phát hành cần xác minh quyền truy cập thực tế. Mã chỉ hiện trên màn mở bài trình chiếu khi mở đúng địa chỉ đã cấu hình và nạp được SVG. Chạy lại `python3 build.py` để tạo bản không có mã.

## Kiểm thử

Có thể dùng môi trường Python riêng. Playwright chỉ phục vụ kiểm thử. Tại thư mục gốc, chạy

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 build.py
python3 tests/play.py
```

Nếu có sẵn Chromium, dùng `python3 tests/play.py --chromium /usr/bin/chromium` với đường dẫn tương ứng. Để thử cả WebKit, cài bằng `python3 -m playwright install webkit` rồi thêm `--webkit` vào lệnh chạy kiểm thử. Trên Linux, cần các thư viện hệ thống tương ứng với trình duyệt Playwright.

Bộ thử tự chạy máy chủ tạm tại đường dẫn con, kiểm tra nội dung gói, lỗi tải tài nguyên, tám kích thước, điểm ảnh trên Canvas, chuột, bàn phím, hoàn tác và toàn bộ quy trình thủy tinh, gốm và xi măng. Bộ thử `tests/journey.py` chạy qua trang đầu và cả ba xưởng, tiếp tục nháp, làm lại riêng chậu, kiểm tra câu trả lời, tải và giải mã tệp PNG để so điểm ảnh, thử tên dài, tên trống, ký tự đặc biệt, hết dung lượng và chặn lưu trữ.

Tệp `tests/phase3.json` chứa lọ và chậu thật từ Phase 3 để so dữ liệu sau khi đúc bệ. Các ca thử xưởng 03 gồm chỉnh tỉ lệ, cả hai đáp án, đóng rắn, tải lại và chơi không cần kéo. Tệp `tests/phase2.json` chứa chậu đã lưu cùng một nháp khác để kiểm tra khi chuyển xưởng. Các ca thử thủy tinh bao gồm công thức, thứ tự nhiệt, giữ ngắn và dài, tự thổi, tải lại và thổi lại. Tệp `tests/phase1.json` là nháp thật có nét sát biên để thử đổi dáng, quay lại và tải lại. Bộ thử kiểm tra cả việc giữ sản phẩm cũ khi làm chậu mới. Chromium còn thử cảm ứng mô phỏng, ngắt cử chỉ và xoay màn hình. Kiểm tra bằng mắt ở 320 × 568, 390 × 844 và 1366 × 768 sau khi sửa giao diện.

`tests/play.py` cũng chạy `tests/lesson.py` để thử sổ tay, đối chiếu phương trình, đi cả hai lộ trình bằng phím, dừng giữa hoạt cảnh và quay lại nháp. Kiểm tra QR riêng bằng `python3 -m pip install qrcode==8.2 pillow zxing-cpp` rồi `python3 tests/qr.py` (có thể thêm `--chromium /usr/bin/chromium`). Ca này tạo gói tạm, giả lập tên miền trong trình duyệt và đọc lại mã ngay từ màn hình.

## Tài nguyên

Cảnh, lọ, chậu, bệ, dụng cụ và dấu được dựng bằng SVG, CSS và Canvas 2D. Hai tranh trong `docs/reference/` chỉ để đối chiếu mỹ thuật. Phông Nunito 900 gồm phần Latin và tiếng Việt từ `@fontsource/nunito` 5.3.1, kèm [giấy phép SIL OFL 1.1](app/fonts/LICENSE).

Xem [tiến độ](docs/STATUS.md) và [kế hoạch](docs/PLAN.md) để tiếp tục phát triển.
