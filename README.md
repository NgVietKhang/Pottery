# Xưởng Silicate · Thổi lọ, làm chậu và đúc bệ

Trò chơi Bài 5 Công nghiệp silicate, Chuyên đề học tập Hóa học 12. Mỗi máy giữ bài riêng. [Mở trò chơi trên GitHub Pages](https://ngvietkhang.github.io/Pottery/).

[Cách chơi](#cách-chơi) · [Lời dẫn 6 và 3 phút](#lời-dẫn-diễn-tập) · [Bàn giao V24 và giới hạn](docs/STATUS.md#v24--diễn-tập-và-bàn-giao-bản-phát-hành--đạt)

## Dùng trong lớp

- Học sinh mở https://ngvietkhang.github.io/Pottery/ rồi bấm **Vào xưởng**. Không cần đăng nhập.
- Trên máy chiếu, mở cùng đường dẫn và chọn **Trình chiếu**. Mã QR ở màn mở bài dẫn về trang học sinh. Nếu Wi-Fi yếu, giữ sẵn bản ZIP trên máy chiếu. Trang tải từng xưởng khi cần nên chỉ mở sẵn trang đầu chưa đủ để chơi khi mất mạng.
- Trước giờ học, thử một lần trên máy chiếu từ **Trình chiếu → 2:50 → Phủ tự động → Nung chậu → Thêm củi → + → Giữ nhiệt**. Chờ đến khi soi được men. Nhảy đến **5:10** và thử tải PNG. Thoát rồi mở lại trình chiếu để đặt đồng hồ về 0.
- Nếu thấy **Chế độ 2D**, dùng nút có tên ngay dưới hoặc cạnh cảnh để tiếp tục. Nếu máy dựng hình chậm, bật giảm chuyển động trong hệ điều hành và dùng các nút tự thổi, phủ và soi. Khi thiếu giờ, chọn **3 phút** từ đầu buổi. Đổi thời lượng giữa bài sẽ trở về màn mở bài.
- Khi đẩy thay đổi trong `app/`, `build.py` hoặc [quy trình phát hành](.github/workflows/pages.yml) lên `main`, GitHub Actions tự đóng gói và đăng nội dung `dist/Pottery/`. Kiểm tra [lần phát hành gần nhất](https://github.com/NgVietKhang/Pottery/actions/workflows/pages.yml). Nếu đổi tên miền hoặc đường dẫn, xác minh địa chỉ mới và cập nhật tham số `--verified-student-url` trong quy trình.

## Dùng ZIP trên máy chiếu, kể cả khi mất Internet

1. Chuẩn bị trình duyệt hiện đại và Python 3.10 trở lên trên máy chiếu trước giờ học. Kiểm tra bằng `python3 --version` hoặc `py -3 --version` trên Windows. Bản chạy chỉ dùng thư viện chuẩn của Python.
2. Giải nén `Pottery.zip`. Mở terminal tại thư mục **chứa** thư mục `Pottery`, nơi nhìn thấy `Pottery/index.html`. Chạy một trong hai lệnh sau và giữ cửa sổ này mở.

```sh
# macOS hoặc Linux
python3 -m http.server 4173 --bind 127.0.0.1 --directory Pottery
# Windows có Python Launcher
py -3 -m http.server 4173 --bind 127.0.0.1 --directory Pottery
```

3. Trên chính máy đó, mở [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Chọn **Trình chiếu**. Trước buổi học, ngắt Wi-Fi, tải lại trang, thử vào một xưởng và tải một bưu thiếp. Dùng Ctrl+C để dừng máy chủ sau buổi học.
4. Nếu cổng bận, thay `4173` trong lệnh và địa chỉ bằng cùng một cổng trống. Nếu trình duyệt hiện danh sách tệp, kiểm tra lại thư mục giải nén. Trang dùng mô-đun JavaScript nên mở trực tiếp `index.html` bằng `file://` có thể bị chặn.

Máy chủ chỉ nghe trên máy chiếu. Điện thoại học sinh không truy cập được qua địa chỉ này. Không cần Internet khi phục vụ từ bản giải nén. Không có service worker, vì thế đừng dựa vào bộ nhớ đệm của một trang từng mở qua mạng. Nếu chuyển máy hoặc đổi địa chỉ, hãy lưu PNG trước.

## Điều hướng cho học sinh

Trang đầu là bậu cửa sổ 3D. Bấm **Vào xưởng** một lần để bắt đầu từ **01 Thủy tinh**. Đi lần lượt qua **02 Gốm**, **03 Xi măng** rồi **Góc xanh**. Nút hình khối cạnh dòng mô tả bậu đổi góc nhìn. Khi thiếu WebGL2, mất ngữ cảnh hoặc không nạp được cảnh 3D, trang dùng hình 2D và vẫn cho chọn món.

- Chạm lọ, chậu hoặc bệ để vào thẳng xưởng tương ứng. Hoặc dùng **Chọn xưởng** rồi Tab và Enter. Trong xưởng, bấm tên trên thanh trên để mở cùng danh sách. Escape đóng danh sách và trả bạn về bước đang làm.
- **Mẫu** là món minh họa. **Bản nháp** là món bạn đang làm lần đầu. **Đã lưu** là món đã chốt. Nếu bạn làm lại, danh sách ghi **Nháp mới · Giữ món cũ**. Bậu vẫn trưng món cũ đến khi bạn lưu món mới.
- **Chơi tiếp** mở nơi ghi ở dòng **Tiếp theo**. Nếu máy có nháp cũ chưa ghi nơi vừa chơi, trang ưu tiên xưởng đang làm dở. Đường dẫn trực tiếp `#thuy-tinh`, `#gom`, `#xi-mang` và `#goc-xanh` vẫn dùng được. Tải lại trong xưởng sẽ trở về bước đã lưu. Dùng nút lùi của trình duyệt để trở về nơi vừa chọn.
- Để thay một món, vào xưởng của món đó rồi chọn **Thổi lại**, **Làm chậu mới** hoặc **Đúc bệ mới**. **Bắt đầu lại** ở trang đầu sẽ xóa cả hành trình sau khi bạn xác nhận riêng.

### Thử nhanh bậu cửa sổ

Ở trang đầu, chạm hoa để vào xưởng thủy tinh, lá trên chậu để vào xưởng gốm hoặc mép bệ để vào xưởng xi măng. Nút hình khối đổi góc. Kệ, bát và ống cọ không mở xưởng. Trên màn nhỏ, kệ được ẩn để chừa chỗ cho ba món. Khi thiếu WebGL2, dùng **Chọn xưởng**.

Chạm lọ, lấy cát rồi bấm **01 Thủy tinh → Về trang đầu**. Mở **Chọn xưởng** để xem nháp lọ và hai món mẫu. Đóng danh sách, chọn **Chơi tiếp** và kiểm tra cát vẫn được chọn. Thử lại sau khi tải lại trang. Bậu cửa sổ, ba xưởng, góc xanh cuối bài và bưu thiếp dùng chung mô hình 3D của từng món.

### Thử nhanh xưởng thủy tinh

Để vào thẳng bước thổi, chọn **Trình chiếu → 3 phút → 0:15 · Thổi lọ**. Giữ một nhịp ngắn, thả rồi bấm **Thổi lại**. Giữ lâu hơn và nhìn vệt sáng trên vai lọ khi thân nở. Cổ vẫn bám đầu ống. Hai nút tự thổi cho phép so dáng ở mức hơi 22% và 92%. Các mức này chỉ dùng trong mô phỏng.

Mở **Trình chiếu → 0:50 · Nung phối liệu**. Bấm **+**, đợi bọt nổi và chạm **CO₂**. Chọn **Hạ nhiệt** rồi **−**. Khi hiện **Có thể tạo hình**, bấm **Vì sao thổi được? → Bắt đầu thổi**. Giữ rồi thả, xoay xem và **Hoàn thiện lọ**. Trở về **Bản học sinh** để chơi từ khay nguyên liệu và lưu lọ thật.

### Thử nhanh bàn xoay

Mở [02 Gốm](https://ngvietkhang.github.io/Pottery/#gom) trong một phiên mới. Kéo ca nước về phía đất, ấn đất ba lần, chạm từng viên sạn rồi bấm **Đặt lên bàn xoay**. Kéo ngang trên thân chậu và thả để chọn dáng. Bạn cũng có thể dùng Tab đến **Tròn** hoặc **Loe** rồi nhấn Enter hay phím cách. Bấm **Làm khô**. Khi thấy **Làm khô · Tua nhanh**, thử mở sổ vài giây rồi đóng lại để xem chậu khô tiếp. Khi thấy khay cọ, đặt một dấu sen, bấm mũi tên quay lại và đổi dáng để xem dấu sen ôm theo thân chậu.

Để thử mà không động đến nháp, mở **Trình chiếu** rồi chọn **1:50 · Chuẩn bị đất** hoặc **2:10 · Tạo dáng**. Bấm **Bản học sinh** khi xong.

### Thử nhanh vẽ và soi men

1. Mở **Trình chiếu → 2:30 · Đóng dấu hoa sen**. Bấm nút cọ cạnh màu vàng, chọn **Sen**, đặt dấu lên thân chậu khô. Thử cọ lớn màu san hô rồi tẩy giữa nét.
2. Chọn **Xoay xem**. Kéo ngang hoặc bấm mũi tên để xem hình ôm quanh thân. Chọn **Vẽ** để trở về chính diện. Thử đổi dáng trên bàn xoay rồi làm khô lại.
3. Chọn **Tráng men** và vuốt. Quan sát ranh giới giữa phần mờ và phần có ánh phản chiếu. Chọn **Vẽ tiếp** nếu muốn sửa. Khi ưng ý, bấm **Nung chậu → Thêm củi → +**. Chờ **Đủ nhiệt** rồi chọn **Giữ nhiệt**.
4. Sau khi nguội, chọn **Soi tự động** để tìm nét gần tâm. Chạm vào nét san hô rồi chạm chỗ vừa tẩy. Trên lát cắt phóng đại, dải màu giữa men trong và thân gốm biến mất ở khe tẩy. Bấm vào khối 3D để nhìn từ phía bên kia. Khi dùng 2D, đọc cùng chú giải trên sơ đồ.
5. Để thử nhanh, chọn **Trình chiếu → 3 phút → 1:15 · Soi lớp men**. Chọn **Bản học sinh** để thoát mẫu. Trong bài riêng, chỉ **Lưu cho góc xanh** mới thay chậu đã lưu.

### Thử nhanh lò gốm

Mở **Trình chiếu** → **2:50 · Tráng men và nung** → **Phủ tự động** → **Nung chậu** để thử trên chậu mẫu. Nhấn **Bản học sinh** để về nháp riêng. Bản 3 phút có đường tắt từ đóng dấu sang soi men.

Chạm đống củi hoặc chọn **Thêm củi**. Bấm **+** hai lần để thấy khe gió mở lớn, lửa cao hơn và gạch sát buồng đốt sáng lên. Bấm **−** về **Vừa**, chờ **Đủ nhiệt** rồi chọn **Giữ nhiệt**. Quan sát ánh hắt dịu dần khi chậu nguội. Đây là mô phỏng định tính trong bài học.

Khi thiếu WebGL2, mất ngữ cảnh hoặc tải mô-đun 3D lỗi, dòng **Chế độ 2D** xuất hiện trên lò. Các nút và điều kiện nung giữ nguyên. Mở sổ tay, mở chọn xưởng, tạm dừng trình chiếu hoặc ẩn tab sẽ dừng cả cảnh và thời gian. Bật giảm chuyển động để rút ngắn hoạt cảnh. Vẫn cần tự chốt khi đủ nhiệt.

## Chạy từ mã nguồn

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

Mở [http://127.0.0.1:4173/Pottery/](http://127.0.0.1:4173/Pottery/). Lệnh build tạo lại `dist/Pottery/` và `dist/Pottery.zip`. Đưa riêng nội dung `dist/Pottery/` lên thư mục đích của máy chủ tĩnh khi có phép. Gói được tạo từ danh sách tài nguyên trong `build.py`, gồm mã giao diện, Three.js, hai phần phông Nunito 900 và các giấy phép đi kèm. Khi thêm tài nguyên, cập nhật danh sách đó rồi chạy lại kiểm thử gói. Không đưa ZIP hoặc thư mục build vào Git. Các đường dẫn đều tương đối. Không cần npm, CDN hay dịch vụ lưu dữ liệu.

### Kiểm tra và quay lại bản ổn định

Sau khi cập nhật web, đối chiếu SHA của lần chạy thành công trong Actions với commit thay đổi web trên `main`. Mở Pages trong cửa sổ riêng, tải lại, đọc QR từ **Trình chiếu**, kiểm tra mã dẫn về trang học sinh và thử lưu ảnh. Commit chỉ sửa tài liệu không kích hoạt phát hành.

Nếu bản mới chặn tiết học, dùng ZIP đã thử. Để khôi phục Pages, lấy SHA của commit làm thay đổi web từ Actions, kiểm tra cây làm việc sạch và xem `git show SHA`. Trên `main` đã cập nhật bằng `git pull --ff-only origin main`, chạy `git revert SHA` với SHA đó. Nếu có xung đột, kiểm tra các thay đổi mới hơn trước khi tiếp tục. Dựng lại, thử hành trình và hai bài mẫu theo mục [Kiểm thử](#kiểm-thử) trước khi đẩy `git push origin main`. Xác minh lại Actions và Pages. Cách này giữ lịch sử và không đổi cài đặt hosting.

## Cách chơi

### 01 · Thủy tinh

- Chạm khay hoặc bấm tên để lấy cát trắng, soda và đá vôi. Bấm lại để trả. Trong cảnh 3D, nút ở góc trên bên phải cho xem lòng cối từ góc khác. Lấy đủ ba loại rồi bấm **Nghiền riêng**. Khi ba chày đã nhấc lên, kéo một cối xuống hoặc bấm **Phối trộn** để đổ cả ba loại bột vào bát chung.
- Chọn **Đưa vào lò**. Tăng công suất bằng **+** để nung phối liệu ở 1.500–1.800 °C. Quan sát phối liệu nóng chảy dần, mặt mẻ gợn và bọt CO₂ nổi lên. Trong cảnh 3D, dùng nút đổi góc để nhìn vào lòng nồi khi công suất đã ổn định. Chạm bọt, chọn **CO₂** hoặc bấm **Xem phản ứng** để xem hai phương trình với đá vôi và soda.
- Bấm **Hạ nhiệt** rồi giảm công suất bằng **−**. Ủ xuống khoảng 700–1.200 °C để đạt độ nhớt thích hợp. Tăng công suất trở lại sẽ khóa bước tiếp theo. Hai dải nhiệt dùng trong sản xuất. Thủy tinh vô định hình không có nhiệt độ nóng chảy xác định.
- Khi hiện **Có thể tạo hình**, bấm **Vì sao thổi được? → Bắt đầu thổi**. Mở sổ hoặc ẩn tab sẽ tạm dừng nhịp nung hay ủ. Nếu tải lại giữa nhịp, quá trình ở mức công suất đã chọn chạy lại từ đầu.
- Giữ **Giữ để thổi** bằng ngón tay, chuột, phím cách hoặc Enter. Thả để chốt dáng. Có thể bấm **Tự thổi · Thon** hoặc **Tự thổi · Tròn**. Khi mất chạm hoặc chuyển tab, nhịp thổi dở sẽ bị hủy.
- Bấm nút xoay ở góc cảnh 3D để xem từ phía khác hoặc **Thổi lại** để đổi dáng. **Hoàn thiện lọ** xác nhận lưu cho góc xanh. Lọ tách khỏi ống, dựng đứng, nguội về màu xanh rêu rồi mới được cắm hoa. Khi bật giảm chuyển động, bạn thấy luôn kết quả. Nếu thổi lại, bậu và bưu thiếp vẫn dùng lọ cũ đến lần xác nhận tiếp theo.
- Bấm **Sang xưởng gốm** để tiếp tục với nháp hoặc chậu đã lưu. Dùng nút quay lại của trình duyệt để về lọ.

Nháp lọ v1 cũ vẫn mở được. Tải lại khi đang nung hoặc hạ nhiệt sẽ chạy lại nhịp đang dở. Nếu nhịp đã xong, bạn có thể đi tiếp ngay. Mở sổ, chọn xưởng hoặc ẩn tab sẽ dừng nhịp. Nếu thiếu WebGL2, mất ngữ cảnh hoặc không tải được cảnh, dùng các nút ở **Chế độ 2D** để hoàn tất cùng mẻ.

### 02 · Gốm

- Nghiêng ca bằng cách kéo, chạm ca hoặc bấm **Thêm nước**. Ấn hay vuốt đất ba lần rồi chạm từng viên sạn. Có thể dùng **Nhào đất** và **Nhặt sạn** thay cho thao tác trên cảnh. Ở 3D, dùng nút hình khối để nhìn nghiêng khi ca và đất đứng yên. Vết lõm đánh dấu chỗ đã nhặt. Nếu mở sổ hoặc đổi tab lúc đang ấn, lượt đó chưa tính.
- Đặt đất lên bàn xoay. Kéo trên chậu sang trái để tạo dáng tròn, sang phải để tạo dáng loe hoặc chọn nút **Tròn** hay **Loe**. Nếu mất chạm trước khi thả, chậu trở về dáng đã chọn. Ở 3D, dùng nút hình khối để xem lòng chậu. Bấm **Làm khô** để tua nhanh đến thân mộc khô rồi vẽ dưới men. Có thể nhấn **Đến bước vẽ** để xem ngay kết quả.
- Khi mất WebGL2 hoặc không tải được cảnh, dùng các nút như cũ trong **Chế độ 2D**. Mở sổ, chọn xưởng hoặc ẩn tab sẽ tạm dừng làm khô. Tải lại ở bước này sẽ chạy lại nhịp làm khô.
- Chọn màu, chạm để chấm hoặc kéo để vẽ. Mở nút hình cọ bên cạnh màu vàng để chọn cọ nhỏ, cọ lớn, tẩy, sen, lá hoặc sóng. Chạm vào thân chậu để đóng dấu. Chọn lại cọ để vẽ tự do.
- **Vẽ** khóa góc nhìn. Chỉ mặt trước nhận nét. Miệng chậu, lòng chậu và phần khuất ngắt nét. Dùng Tab đến thân chậu, di chuyển bằng phím mũi tên, giữ Shift để đi từng bước nhỏ. Nhấn Enter hoặc phím cách để chấm hoặc đặt dấu. **Xoay xem** chỉ có ở 3D. Kéo ngang từ chậu hoặc dùng hai nút mũi tên để xem. **Chính diện** đưa chậu về giữa, **Vẽ** mở lại khay màu.
- Mũi tên cong hoàn tác từng cử chỉ, kể cả dấu và tẩy. Nhấc ngón tay ngoài chậu hoặc xoay máy giữa nét sẽ giữ phần đã vẽ trên thân. Đặt bút lại để bắt đầu nét mới.
- Chọn **Tráng men**, vuốt trên chậu hoặc bấm **Phủ tự động**. Chọn **Vẽ tiếp** để sửa. Khi đang vẽ, mũi tên trên cùng đưa bạn về bàn xoay. Đổi dáng vẫn giữ nét.
- Bấm **Nung chậu**, chạm đống củi hoặc chọn **Thêm củi**. Khi lửa yếu, bấm **+** ở cửa gió. Nếu lửa quá mạnh, bấm **−**. Để gió ở mức **Vừa** đến khi thấy **Đủ nhiệt**, rồi bấm **Giữ nhiệt**. Nút hình khối ở góc cảnh 3D đổi giữa góc nghiêng và chính diện.
- Sau hai nhịp tua nhanh nung và nguội, chạm lên thân chậu, kéo kính lúp hoặc chọn **Soi tự động**. Vòng nhỏ đánh dấu điểm đang soi. Lát cắt phóng đại không theo tỉ lệ. Tại chỗ trống, chú giải ghi **Không có nét**. Nếu cả chậu trơn, **Soi tự động** minh họa bằng sóng lam có nhãn **Mẫu**. Chạm vào thân chậu để xem lớp men và thân thật. Hình minh họa không được thêm vào chậu. Lò củi và ba mức gió minh họa cách cấp nhiệt trong trò chơi. Không dùng các mức này để vận hành lò thật.
- Bấm **Lưu cho góc xanh** để chốt chậu. Bạn có thể làm chậu mới sau khi xác nhận xóa nháp. Chậu đã lưu chỉ được thay khi bạn lưu sản phẩm tiếp theo.
- Bấm loa để bật hoặc tắt âm phản hồi. Trang mới mặc định im lặng.
- Dùng Tab hoặc Shift+Tab để chuyển nút, Enter hoặc phím cách để chọn. Khi chậu có tiêu điểm, vị trí ban đầu ở giữa. Dùng các phím mũi tên để di chuyển, giữ thêm Shift để đi từng bước nhỏ. Bấm Enter hoặc phím cách để chấm, tẩy, đặt dấu hoặc soi điểm đang chọn. Escape đóng khay phụ hoặc hộp thoại.

### 03 · Xi măng

- Mở [xưởng 03](https://ngvietkhang.github.io/Pottery/#xi-mang) hoặc thêm `#xi-mang` vào đường dẫn cục bộ. Để giữ nguyên nháp, dùng **Trình chiếu → 3:40 · Phối nguyên liệu** ở trang đầu.
- Kéo lên trên phễu để tăng lượng nguyên liệu, kéo xuống để giảm. Chạm phễu hoặc bấm nút tên nguyên liệu để tăng 5 điểm phần trăm. Tổng luôn là 100%. Có thể dùng phím mũi tên trên thanh trượt hoặc bấm **Mốc 80/20** để lấy khoảng 80% đá vôi và 20% đất sét.
- Bấm **Nghiền nhỏ → Phối trộn → Khởi động lò quay**. Tăng công suất một nấc đến khoảng 1.450 °C. Thử tăng quá rồi giảm lại. Chỉ khi đủ nhiệt mới bấm được **Nung tạo clinker**. Dùng nút hình khối để nhìn dọc vùng cắt của trống. Quan sát phối liệu trượt từ máng vào lò, rồi hạt clinker nóng rơi qua miệng lò xuống băng chuyền.
- Chọn **Bật khí làm nguội** và quan sát hạt chuyển từ cam sang xám. Clinker nguội vẫn chưa thể đóng bao. Chọn **Thêm thạch cao**. Theo đầu băng có con lăn viền vàng tới máy nghiền. Hạt thạch cao trắng xen giữa các hạt clinker nguội.
- Chọn **Nghiền mịn** để thấy bột xi măng trong khay. Bấm **Chuyển vào silo** rồi **Đóng bao**. So mức bột trên thước trước và sau khi đóng bao. Chọn **Sử dụng xi măng** để nhận đúng bao giấy ở bàn trộn.
- Nút hình khối đổi góc nhìn. Khi không có WebGL2 hoặc cảnh 3D không tải được, dùng các nút trong **Chế độ 2D**. Tải lại trang để tiếp tục từ bước vừa chốt. Dừng trình chiếu, mở sổ hoặc ẩn tab sẽ tạm dừng hoạt cảnh.

#### Thử bàn trộn và đúc bệ

- Để vào nhanh bằng bài mẫu, chọn **Trình chiếu → 4:15 · Bột xi măng → Chuyển vào silo → Đóng bao → Sử dụng xi măng**. Bản 3 phút vào thẳng bước vữa ở 1:45. Thoát trình chiếu để trở về nháp học sinh.
- Chạm bao xi măng, xô nước, bát cát hoặc bấm tên từng vật liệu. Chọn lần nữa để trả. Khi đủ ba loại, khuấy trong khay hoặc bấm **Trộn vữa**.
- Thử **Thêm nước**. Vữa vẫn thiếu cốt liệu thô. Chọn **Thêm sỏi** và xem hạt sỏi xen trong hỗn hợp. Bê tông gồm xi măng, nước, cát và sỏi hoặc đá nhỏ.
- Ở cả 3D và 2D, kéo khay xuống phía khuôn hoặc bấm **Đổ khuôn**. Thả ngoài cảnh để hủy. Quan sát dòng bê tông từ mép khay và mặt dâng trong khuôn.
- Chọn **Tua nhanh đóng rắn** để xem bê tông đông kết và cứng dần. Mở sổ để tạm dừng. Bấm **Tháo khuôn** để xem cạnh bệ. Trong cảnh 3D, góc nhìn tự hạ xuống khi hai tấm dài mở ra. Chỉ khi bấm **Lưu cho góc xanh**, bệ mới thay thế bệ cũ.
- Tải lại sau khi đổ sẽ mở khuôn đã đầy. Tải lại trong lúc đóng rắn sẽ chạy lại nhịp tua nhanh. Cả hai cách đều cần bạn tự tháo khuôn và lưu.

### Góc xanh và bưu thiếp

- Sau khi lưu bệ, bấm **Góc xanh**. Mỗi món được ghi **Bạn làm** hoặc **Mẫu**. Món mẫu chỉ lấp chỗ trống. Bạn có thể quay lại xưởng để làm món đó bất cứ lúc nào.
- Nút hình khối đổi góc nhìn, bấm lần nữa để về góc ban đầu. Chạm vào từng món trong cảnh hoặc bấm **Lọ**, **Chậu**, **Bệ** để ôn bài. Nếu chọn sai, đọc gợi ý rồi thử lại. Dấu tích cho biết câu đã trả lời đúng. Nút **Đến xưởng** trong câu hỏi đưa bạn về đúng xưởng của món đó.
- Bấm **Lưu ảnh**. Ký tên, đặt tên tác phẩm (tối đa 40 ký tự) hoặc để trống. Bấm **Tải PNG · 1080 × 1350**. Bưu thiếp dùng góc chụp riêng 4:5, kể cả khi bạn đang nhìn nghiêng. Đóng ảnh để trở về đúng góc đang xem. Nếu không tải được, chạm ảnh xem trước để mở ở thẻ mới hoặc nhấn giữ ảnh để lưu. Khi thiếu WebGL2 hoặc không đọc được ảnh 3D, trang ghép ảnh từ cùng dữ liệu và báo **Ảnh 2D**.
- Tên và tranh được xử lý ngay trên máy. Tên không được thêm vào đường dẫn hay tên tệp. Nếu dùng món mẫu, tiêu đề bưu thiếp sẽ ghi rõ món nào.

Bản nháp tự lưu trong `localStorage` theo địa chỉ, cổng và trình duyệt. Nếu bị chặn hoặc hết chỗ, trang báo lỗi và vẫn chơi được trong tab hiện tại. Xóa dữ liệu trang sẽ xóa cả bản nháp, lọ, chậu và bệ đã lưu. Trang đọc được nháp gốm v1 và v2. Khi tải lại giữa lúc nung, lò bắt đầu lại nhịp đã lưu. Nháp cũ thiếu trạng thái lò hoặc có phần lò sai sẽ chờ thêm củi, giữ hình vẽ và thành phẩm cũ. Quay về xem men rồi nung lại cũng bắt đầu từ bước thêm củi. Tên tác phẩm và câu đã ôn cũng chỉ lưu trong trình duyệt đang dùng.

## Sổ tay và trình chiếu

Bấm hình cuốn sách để mở sổ tay. Trong xưởng, sổ mở đúng mục của bước hiện tại. Dòng lam nhắc lại điều cần quan sát. Chọn một trong 10 mục hoặc lật trang bằng **Trước** và **Sau**. Nếu đã lật sang mục khác, chọn **Về bước đang làm** để đọc lại phần gắn với cảnh. Trong lúc đọc, cảnh và đồng hồ trình chiếu đều dừng. **Đóng** hoặc Escape đưa tiêu điểm về nút sổ tay. Nếu đã tạm dừng bằng phím P, bấm P lần nữa khi muốn tiếp tục.

Khi vừa chạm bọt CO₂, sổ mở sẵn hai phương trình của mẻ có đá vôi và soda. Trong xưởng 01, mở **Vì sao có bọt khí?** để xem nguồn CO₂. Để xét một mẻ khác, mở sổ từ trang đầu, chọn **Nấu thủy tinh** rồi mở **Nếu mẻ có K₂CO₃**.

- Trên máy chiếu 16:9, bấm **Trình chiếu** ở trang đầu. Khi đang chơi, mở **Chọn xưởng** rồi bấm **Trình chiếu từ đây** để vào đúng công đoạn với vật mẫu. Chẳng hạn, nếu đang nung, lò mẫu bắt đầu khi chưa nhóm lửa.
- Chọn **6 phút** cho 16 mốc hoặc **3 phút** cho 6 mốc. Bản ngắn đi từ mở bài đến thổi lọ, in sen, soi men, thêm sỏi và góc xanh. Đổi lộ trình đưa người nói về mở bài và đặt lại đồng hồ.
- Đồng hồ đếm thời gian đã nói. Khoảng giờ cạnh **Bài mẫu** gợi ý thời gian nói cho từng bước. Đồng hồ không tự chuyển cảnh. Dùng **Lùi**, **Tiến**, phím ← → hoặc chọn mốc theo xưởng. Các nút trong cảnh vẫn dùng được. Khi nhảy qua công đoạn, xưởng dùng mẫu cho phần còn thiếu.
- Phím **C** hiện hoặc ẩn câu chốt. Phím **P** tạm dừng hoặc tiếp tục cả cảnh và đồng hồ. Nếu đang giữ để thổi, thao tác dừng sẽ hủy lượt giữ chưa chốt. Khi tiếp tục, giữ lại từ đầu. Mở sổ khi đang tạm dừng rồi đóng lại vẫn giữ trạng thái dừng.
- Dùng Tab và Enter để chọn nút. Khi đang sửa tên, chọn mốc, chỉnh thanh trượt hoặc đặt dấu, phím mũi tên điều khiển chính công cụ đó. Thoát ô nhập hay danh sách trước khi dùng phím tắt. Escape đóng hộp thoại hoặc khay đang mở. Bấm **Bản học sinh** hoặc Escape để thoát trình chiếu.
- Lượt mẫu dùng bộ nhớ riêng, kể cả tên và câu ôn. Thoát trình chiếu hoặc tải lại sẽ bỏ lượt mẫu. Bài học sinh vẫn giữ nguyên. Mỗi máy hoạt động độc lập.

### Lời dẫn diễn tập

Mở toàn màn hình 16:9, kiểm tra dấu tiếng Việt và thử phím →. Bắt đầu lại lượt mẫu bằng cách thoát rồi vào **Trình chiếu**. Khi ẩn tab hoặc mở sổ, đồng hồ dừng. Khi cần chuyển cửa sổ mà tab vẫn hiện trên màn chiếu, bấm **Tạm dừng** trước. Ở bản ngắn, dùng **Tiến** để bỏ qua công đoạn trung gian.

| Bài 6 phút | Lối tắt 3 phút | Thao tác và lời dẫn |
|---|---|---|
| 0:00 | 0:00 | Hỏi “Trên chậu gốm, thủy tinh nằm ở đâu?” và giữ câu trả lời đến khi soi. |
| 0:30 | Bỏ qua | Chọn ba nguyên liệu, nghiền riêng rồi trộn. Lúc 0:50 đưa vào lò và bấm **+**. Chạm bọt để xem hai phản ứng tạo CO₂. Lúc 1:10 bấm **Hạ nhiệt** rồi **−** để đạt độ nhớt thích hợp. |
| 1:25 | 0:15 | Giữ để thổi, thả và hoàn thiện lọ. Chốt rằng 1.500–1.800 °C là khoảng nung phối liệu. Thủy tinh không có nhiệt độ nóng chảy xác định. |
| 1:50 | Bỏ qua | Nhào, nhặt sạn, tạo dáng và làm khô. |
| 2:30 | 0:50 | Dành khoảng 20 giây vẽ. Bản ngắn đã chọn dấu sen, chạm giữa chậu rồi bấm **Tiến**. |
| 2:50 | Bỏ qua | **Phủ tự động** → **Nung chậu** lúc 2:58 → **Thêm củi** → **+** → **Giữ nhiệt** khi đủ nhiệt. |
| 3:15 | 1:15 | **Soi tự động** rồi **Hiện câu chốt**. Men là lớp thủy tinh mỏng bên trên hình vẽ ở chậu này. |
| 3:40 | Bỏ qua | Chọn **Mốc 80/20**, nung khoảng 1.450 °C. Hỏi “Đóng bao được chưa?”. Làm nguội clinker, nghiền với thạch cao rồi mới đưa vào silo và đóng bao. |
| 4:15 | Bỏ qua | Chuyển bột vào silo, đóng bao, sang bàn trộn. Chọn xi măng, nước và cát rồi trộn vữa. |
| 4:35 | 1:45 | Hỏi “Vữa còn thiếu gì để đúc bệ bê tông?”. Thử thêm nước rồi thêm sỏi. Bản dài đổ khuôn, tua nhanh và lưu bệ. Bản ngắn bấm **Tiến**. |
| 5:10–6:00 | 2:20–3:00 | Ôn lần lượt lọ, chậu, bệ. Đáp án là **Không**, **Lớp men**, **Sỏi hoặc đá nhỏ**. Chọn **Lưu ảnh** → **Tải PNG**. |

### QR tùy chọn

Bản GitHub Pages có QR. Bản dựng cục bộ mặc định ẩn QR. Chỉ khi đã được phép công bố và thử thành công bản học sinh trên một phiên độc lập, mới cài `python3 -m pip install qrcode==8.2` và chạy `python3 build.py --verified-student-url "$URL_HOC_SINH"` với biến chứa địa chỉ HTTPS đã xác minh. Dùng đúng đường dẫn sau chuyển hướng, kể cả dấu gạch cuối nếu có.

Lệnh này tạo SVG cục bộ bằng python-qrcode (BSD), giữ đường dẫn con, bỏ truy vấn và phần sau dấu #. Lệnh chỉ kiểm tra định dạng. Người phát hành cần xác minh quyền truy cập thực tế. Trang chỉ tải mã ở màn mở bài trình chiếu tại đúng địa chỉ đã cấu hình. Nếu SVG lỗi, phần mời quét mã sẽ ẩn. Chạy lại `python3 build.py` để tạo bản không có mã.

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

`tests/play.py` cũng chạy `tests/lesson.py` để thử sổ tay, đối chiếu phương trình, đi cả hai lộ trình bằng phím, dừng giữa thao tác thổi, nung và đúc, tải PNG và đối chiếu cả bốn khóa học sinh sau khi thoát bài mẫu. Kiểm tra QR riêng bằng `python3 -m pip install qrcode==8.2 pillow zxing-cpp` rồi `python3 tests/qr.py` (có thể thêm `--chromium /usr/bin/chromium`). Ca này tạo gói tạm, giả lập tên miền trong trình duyệt và đọc lại mã ngay từ màn hình.

### Thử bản phát hành và đo lại

Sau `python3 build.py` mặc định, chạy các lệnh sau. Có thể thêm `--chromium /usr/bin/chromium` cho từng lệnh nếu dùng Chromium hệ thống.

```sh
python3 tests/release.py
python3 -u tests/release.py --minutes 6
python3 -u tests/release.py --minutes 3
python3 tests/kiln.py
python3 tests/sill.py
python3 tests/garden3d.py
python3 tests/glass3d.py
python3 tests/clay3d.py
python3 tests/paint3d.py
python3 tests/cement3d.py
python3 tests/casting3d.py
python3 tests/final.py --photos ../anh-3d
python3 tests/final.py --flat --photos ../anh-2d
python3 tests/measure.py
```

Ba lệnh đầu so từng tệp ZIP với bản build, giải nén vào thư mục tạm và chặn mạng ngoài. Lượt học sinh chạy hai lần, tại `/Pottery/` và tại `/` như khi dùng ZIP trên máy chiếu. Mỗi lần đều thử tăng chữ, Web Audio, tab ẩn mô phỏng và đi từ mở bài qua ba xưởng đến PNG có chữ ký và nét đã tẩy. Hai lượt trình chiếu chạy tại `/Pottery/` theo thời gian thực, điều khiển bằng Playwright và chờ giữa các mốc để dành thời gian nói. Chạy riêng từng lệnh trên máy rảnh để tránh sai lệch nhịp.

`tests/garden3d.py` cần Chromium có WebGL2 và Pillow (`python3 -m pip install pillow`). Dùng thêm `--photos ../anh-goc-xanh` để giữ tệp PNG đã tải, so nét, vùng tẩy, tên, dáng từng món và ảnh dự phòng. Bộ thử chiếu điểm tẩy từ lưới của cả hai dáng và kiểm tra camera, đích kết xuất sau khi chụp thành công hoặc gặp lỗi đọc.

Bài thử riêng `tests/kiln.py` cần Chromium có WebGL2. Bài thử kiểm tra hai góc nhìn, hai cách thêm củi, đổi gió vượt mức, khóa nút, tải lại từng nhịp, ánh hắt trên gạch, màu miệng chậu và đổi bài mẫu. Thử chuyển qua 2D khi mất ngữ cảnh, lỗi vẽ sau khi thêm củi, thiếu WebGL2 hoặc thiếu mô-đun Three.js.

`tests/sill.py` cần Chromium có WebGL2. Thử chạm hoa, lá và mép bệ ở hai góc với nháp cũ và lọ mới. Kiểm tra chạm kệ, bát và ống cọ, thả ngoài bậu, mất tiêu điểm, đi bằng phím, tăng chữ, quay lại, giữ thành phẩm khi làm nháp mới và khôi phục khi mất WebGL2. Chặn riêng WebGL2 và mô-đun Three.js để thử lại đường 2D.

`tests/glass3d.py` dùng Chromium có WebGL2. Thử chạm khay ở cả 3D và 2D, trả nguyên liệu, khóa phối sớm, ngắt khi nghiêng cối, dọn dòng bột, lỗi vẽ sau khung đầu, đổi công suất, đo độ gợn và ánh lò, chạm bọt trên lưới 3D và SVG, giữ mốc nhiệt khi gián đoạn, xoay xem, tăng cỡ chữ, lỗi nháp, thiếu mô-đun và mất ngữ cảnh. Bộ thử kiểm tra cổ nối ống và thể tích tăng qua 101 mức hơi từ 0 đến 100, thứ tự nguội và cắm hoa, mở sổ giữa nhịp hoàn thiện, mất WebGL khi giữ và lỗi vẽ khi tự thổi.

`tests/clay3d.py` cần WebGL2 trên Chromium. Kiểm tra dòng chảy từ miệng ca đến đất, đáy khi ấn, ngắt nhào, chạm và dùng nút nhặt sạn, lỗi vẽ giữa bước, biên dạng giữa lần kéo, hai dáng sau khi thả, đổi góc, khô, bài mẫu, lỗi nháp và mất ngữ cảnh. So nháp có dấu, nét và vết tẩy sau khi hủy kéo, thả ngoài chậu và đổi lại bằng phím. Dùng đồng hồ Playwright kiểm tra thời gian mở sổ, độ bóng và khung chậu khi sang màn vẽ. Chặn lần lượt WebGL2 và mô-đun cảnh đất, đi tiếp tới lưu chậu và xưởng 03.

`tests/paint3d.py` đối chiếu tâm dấu bằng phím và chuột, kiểm tra bốn màu trên lớp mực và WebGL, tẩy, hoàn tác, nét qua miệng, đổi DPR và xoay màn hình giữa nét, lỗi kết xuất, hai chế độ, đổi dáng, ngắt vuốt men, lò, kiểm tra màu ngay chỗ chạm bằng kính, tải lại và chậu trơn. Bộ thử còn đọc màu mặt cắt, kiểm tra hai góc, khôi phục viewport của chậu, ngắt kéo và lỗi khi vẽ lát cắt. Cần Chromium có WebGL2 để thử cả đường chính và dự phòng.

`tests/cement3d.py` cần Chromium có WebGL2. Thử hai phễu, biên tỉ lệ, công suất thấp, đủ và quá cao, tốc độ quay, khoảng hở của hạt với vành lò và gờ băng, đường clinker và thạch cao vào khe nghiền, mức bột trong silo, hình học và nhãn bao khi sang bàn trộn, tải lại, nháp cũ, trình chiếu và các đường dự phòng.

`tests/casting3d.py` kiểm tra chạm từng vật liệu, khuấy, hai đáp án, kéo khay hoặc đổ bằng nút, dừng và tải lại giữa lúc đúc, cách ly bài mẫu và các đường dự phòng. Bộ thử lấy mẫu dòng đổ và mặt dâng, kiểm tra góc máy khi mở thành, so lưới và vân bệ tại khuôn, trên bậu và khi xuất PNG. Cần Chromium có WebGL2.

`tests/final.py` giải nén ZIP, chặn mạng ngoài và mở 43 mốc bằng nháp thử ở 8 cỡ màn hình, với cỡ chữ 100, 125, 150 và 200%. Khi đo bố cục ở chế độ giảm chuyển động, bộ thử giữ hai bước tự chuyển là làm khô và đóng rắn để kịp kiểm tra. Bộ thử còn mở trang có nháp cũ, danh sách xưởng và hộp xác nhận đặt lại, kiểm tra vùng chạm, tiêu điểm và dữ liệu sau khi nhấn Escape. Dùng `--photos` để lưu các mốc ở 320 × 568, 390 × 844 và 1366 × 768. Mặc định kiểm tra đúng một canvas WebGL2, lần lượt ép lỗi vẽ sau khung đầu và mất ngữ cảnh ở cả bảy cảnh, so dữ liệu và tiếp tục thao tác trên 2D. Thêm `--flat` để chặn WebGL từ đầu. Xem riêng tệp PNG đã tải để kiểm tra tên, dấu và hoa văn.

`tests/measure.py` đo tải từng xưởng, nhịp gọi `requestAnimationFrame`, trung vị và p95. Độ trễ khi vẽ và chỉnh lò quay tính tới lúc JavaScript gửi xong lệnh vẽ. Thời gian đổi cảnh tính tới lần gọi lại sau khi có canvas mới. Các phép đo này chưa cho biết lúc điểm ảnh hiện trên màn hình. Chạy riêng trên cùng máy và cùng trình duyệt khi so hai bản.

Bộ đo kiểm tra kích thước bộ đệm lúc kéo và thả phễu, lò đứng yên và ẩn tab mô phỏng. Các vòng 0, 5, 10 theo dõi lệnh vẽ và tam giác khung cuối, geometry và texture Three.js, các bộ đệm và texture WebGL tạo trừ xóa, canvas trong DOM, listener và heap sau thu gom. Nếu một chỉ số tăng ở cả hai khoảng, bộ đo chạy tới vòng 30. Dùng `--cement` để chỉ đo nhà máy và bàn đúc. Xem [kết quả và giới hạn](docs/STATUS.md#v23--đo-tải-tốc-độ-và-phục-hồi--đạt) trước khi dùng ở lớp.

## Tài nguyên

Bậu cửa sổ và cả ba xưởng dùng [Three.js 0.180.0](https://www.npmjs.com/package/three/v/0.180.0), gồm hai mô-đun ES thu gọn và [giấy phép MIT](app/vendor/three/LICENSE). `build.py` chép nguyên các tệp cục bộ. Trang đầu tải cảnh bậu. Mã dựng từng xưởng chỉ tải khi vào xưởng đó. Mở nháp vẽ ở `#gom` sẽ tải cảnh vẽ cùng bàn xoay, tới bước xem thử men mới nạp sẵn cảnh lò. Không cần npm hay CDN để chạy hoặc build.

Hình học dựng bằng mã. `app/scene.js` dùng chung ánh sáng, bóng tiếp xúc và một bộ kết xuất. `app/models.js` dựng lọ theo lượng hơi và bệ theo vân sỏi. `app/vessel.js` dùng `replay` từ `app/drawing.js` để vẽ lại màu trên thân chậu. `app/clay-scene.js` dựng bàn nhào và bàn xoay, dùng cùng biên dạng chậu với lò. `app/paint-scene.js` chiếu tia tới lưới để đổi điểm chạm thành tọa độ tranh. Canvas 800 × 800 giữ lớp màu trong suốt, dùng chung với kính và đường 2D. Trong nháp gốm v2, `spot` tùy chọn giữ điểm đã soi ở bước `inspect` theo cùng hệ 0–4000 như nét vẽ. Góc xem và vị trí đang vuốt chỉ ở trong bộ nhớ. `app/sill-room.js` dùng chung gỗ và cửa chớp giữa bậu, xưởng 01, bàn nhào đất, bàn xoay và bàn vẽ. `app/factory-scene.js` dựng từng cụm máy khi đến công đoạn đó và giải phóng tài nguyên khi sang bàn trộn. `app/casting-scene.js` dùng bao của nhà máy trong `cement-models.js` và cùng `slab(1)` với bậu. Đáy bệ nằm ở mặt bàn. Nháp `silicate.cement` v1 có `power` ở bước `rotary`, còn bước `use` giữ danh sách vật liệu `mix`. Khi ba khung liên tiếp cách nhau trên 40 ms ở bàn đất, nhà máy hoặc bàn đúc, ứng dụng hạ độ phân giải trong lúc chuyển động rồi vẽ lại khung tĩnh đầy đủ. Lớp nét vẽ và kích thước PNG không thay đổi. Các đường dự phòng dùng SVG, CSS và Canvas 2D. Các ảnh trong `docs/reference/` chỉ để đối chiếu mỹ thuật. Phông Nunito 900 gồm phần Latin và tiếng Việt từ `@fontsource/nunito` 5.3.1, kèm [giấy phép SIL OFL 1.1](app/fonts/LICENSE).

Nội dung theo [Bài 5](docs/reference/Bai-5.txt). Hình ảnh và thời gian trong trò chơi chỉ có tính minh họa. Khoảng 1.200 °C trong sổ tay chỉ áp dụng cho ví dụ sứ Bát Tràng. Thời gian đông kết và đóng rắn đã được tua nhanh.
