# Xưởng Silicate · Vẽ lên chậu

Phase 1 mở thẳng xưởng gốm **02 / 03**. Bạn có thể vẽ dưới men trên chậu đã khô, xem thử lớp men bóng rồi quay lại sửa.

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

- Chọn màu, chạm để chấm hoặc kéo để vẽ. Mở nút hình cọ bên cạnh màu vàng để chọn cọ nhỏ, cọ lớn, tẩy, sen, lá hoặc sóng. Chạm vào thân chậu để đóng dấu. Chọn lại cọ để vẽ tự do.
- Mũi tên cong hoàn tác từng cử chỉ, kể cả dấu và tẩy. Khi nhấc ngón tay ngoài chậu, chỉ phần đã vẽ trên thân được giữ lại.
- Chọn **Tráng men** để xem, **Vẽ tiếp** để sửa. Mũi tên trên cùng quay lại từ màn xem men. Khi đang vẽ, nút này mở hộp xác nhận làm lại.
- Bấm loa để bật hoặc tắt âm phản hồi. Trang mới mặc định im lặng.
- Dùng Tab hoặc Shift+Tab để chuyển nút, Enter hoặc phím cách để chọn. Khi chậu có tiêu điểm, vị trí ban đầu ở giữa. Dùng các phím mũi tên để di chuyển, giữ thêm Shift để đi từng bước nhỏ. Bấm Enter hoặc phím cách để chấm, tẩy hoặc đặt dấu. Escape đóng khay phụ hoặc hộp thoại.

Bản nháp tự lưu trong `localStorage` theo địa chỉ, cổng và trình duyệt. Nếu bị chặn hoặc hết chỗ, trang báo lỗi và vẫn vẽ được trong tab hiện tại. Xóa dữ liệu trang sẽ xóa bản nháp. Chưa có công đoạn nung hay các xưởng khác.

## Kiểm thử

Có thể dùng môi trường Python riêng. Playwright chỉ phục vụ kiểm thử. Tại thư mục gốc, chạy

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 build.py
python3 tests/play.py
```

Nếu có sẵn Chromium, dùng `python3 tests/play.py --chromium /usr/bin/chromium` với đường dẫn tương ứng. Để thử cả WebKit, cài bằng `python3 -m playwright install webkit` rồi thêm `--webkit` vào lệnh chạy kiểm thử. Trên Linux, cần các thư viện hệ thống tương ứng với trình duyệt Playwright.

Bộ thử tự chạy máy chủ tạm tại đường dẫn con, kiểm tra nội dung gói, lỗi tải tài nguyên, tám kích thước, điểm ảnh trên Canvas, chuột, bàn phím, hoàn tác, xem men, làm lại và bản nháp. Chromium còn thử cảm ứng mô phỏng, ngắt cử chỉ và xoay màn hình. Kiểm tra bằng mắt ở 320 × 568, 390 × 844 và 1366 × 768 sau khi sửa giao diện.

## Tài nguyên

Cảnh, chậu, dụng cụ và dấu được dựng bằng SVG, CSS và Canvas 2D. Hai tranh trong `docs/reference/` chỉ để đối chiếu mỹ thuật. Phông Nunito 900 gồm phần Latin và tiếng Việt từ `@fontsource/nunito` 5.3.1, kèm [giấy phép SIL OFL 1.1](app/fonts/LICENSE).

Xem [tiến độ](docs/STATUS.md) và [kế hoạch](docs/PLAN.md) để tiếp tục phát triển.
