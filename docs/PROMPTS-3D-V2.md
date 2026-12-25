# Xưởng Silicate · Prompt từng phiên cho 3D thế hệ 2

Đối chiếu [trạng thái](STATUS.md) với [megaplan](MEGAPLAN-3D-V2.md) trước khi bắt đầu. V01–V24 là lộ trình mới, tách khỏi 10 phase đã xong. Mỗi khối bên dưới có thể dùng độc lập trong một phiên với repo này.

**Đã duyệt phương án D.** Bắt đầu bằng V01. A thống nhất không gian, chữ và nút. B cho góc cao xưởng xi măng. C cho cách bắt sáng trên kính. Mỗi prompt có thể sao chép trực tiếp, kể cả khi phiên mới không có lịch sử chat.

- [V01 · Góc máy và ánh sáng ở bậu](#v01)
- [V02 · Lọ thủy tinh theo góc nhìn](#v02)
- [V03 · Chậu gốm và lớp mực dùng chung](#v03)
- [V04 · Bệ bê tông có mặt và cạnh](#v04)
- [V05 · Không gian bậu và cách chọn vật](#v05)
- [V06 · Màn mở bài và khung thao tác](#v06)
- [V07 · Ba khay và ba cối](#v07)
- [V08 · Lò nấu, bọt khí và hạ nhiệt](#v08)
- [V09 · Ống thổi và hoàn thiện lọ](#v09)
- [V10 · Nước, đất sét và sạn](#v10)
- [V11 · Bàn xoay và hai dáng chậu](#v11)
- [V12 · Vẽ và xoay xem](#v12)
- [V13 · Phủ men trên mặt cong](#v13)
- [V14 · Lò gạch và cửa gió](#v14)
- [V15 · Kính soi và lát cắt 3D](#v15)
- [V16 · Nhà máy và phễu định lượng](#v16)
- [V17 · Trống quay, clinker và làm nguội](#v17)
- [V18 · Thạch cao, nghiền mịn và silo](#v18)
- [V19 · Bàn trộn và quyết định thêm sỏi](#v19)
- [V20 · Đổ khuôn và tháo bệ](#v20)
- [V21 · Góc xanh, ôn tập và bưu thiếp](#v21)
- [V22 · Sổ tay và màn hình giáo viên](#v22)
- [V23 · Đo tải, tốc độ và phục hồi](#v23)
- [V24 · Diễn tập và bàn giao bản phát hành](#v24)

Nếu có lỗi chặn, ghi kết quả thật, phần còn thiếu và cách tái hiện trong STATUS. Thay prompt bàn giao bằng yêu cầu tiếp tục đúng mã đang làm. Đừng đánh dấu phase kế tiếp chỉ vì đã hết một phiên.

## V01

**Góc máy và ánh sáng ở bậu** · [Tiêu chí](MEGAPLAN-3D-V2.md#v01)

```text
Trong repo NgVietKhang/Pottery, triển khai ngay Phase 1 (V01) của Megaplan 3D thế hệ 2. Đọc agents.md, docs/STATUS.md và các mục 1, 3, V01, 5 trong docs/MEGAPLAN-3D-V2.md. Kiểm tra main mới nhất và giữ các thay đổi có sẵn.

Tôi đã duyệt phương án D. Lấy A làm nền toàn web, dùng góc cao của B cho xi măng và cách bắt sáng của C cho thủy tinh. V01 chỉ làm góc máy, ánh sáng và bóng tiếp xúc ở bậu cửa sổ theo docs/mau-3d/A.webp.

Trong app/sill.js, chỉnh hai góc nhìn ngang tầm bàn, nắng ấm từ trên trái và bóng chân lọ, chậu, bệ. Giữ mô hình hiện tại, giao diện, nháp và trình chiếu. Không đổi ánh sáng các xưởng khác. Không nhúng ảnh mẫu vào web.

Trước và sau khi sửa, chạy python3 build.py, đo bằng tests/measure.py và chụp cả hai góc với cùng dữ liệu ở 320×568, 390×844 và 1366×768. Chạy tests/sill.py và tests/garden3d.py theo mục 5. Kiểm tra chọn đúng ba món ở cả hai góc, cảnh tĩnh không vẽ liên tục, PNG 1080×1350 độc lập với góc xem và dự phòng 2D khi mất WebGL2.

Sửa lỗi, báo ảnh trước/sau, số đo và giới hạn. Cập nhật docs/STATUS.md và thực hiện quy trình Git trong agents.md. Nếu đạt, in trọn prompt V02 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V01.
```

## V02

**Lọ thủy tinh theo góc nhìn** · [Tiêu chí](MEGAPLAN-3D-V2.md#v02)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V02 · Lọ thủy tinh theo góc nhìn. Đọc agents.md, docs/STATUS.md, mục 1, 3, V02 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Giữ kính xanh rêu của A. Lấy độ mảnh và chuyển động của vệt sáng ở vai lọ từ C. Kiểm tra mã mới nhất, giữ việc có sẵn.

Nâng mô hình lọ thành phẩm dựa trên air. Làm vành, thành trong, đáy dày, mực nước và phản sáng theo pháp tuyến. Bảo toàn điểm nối với ống thổi, chưa thay cách tương tác thổi. Thử lọ hẹp và rộng từ hai nháp hợp lệ. Nghiêng hai phía thấy viền và vệt phản xạ thay đổi. Cành không xuyên đáy, nước không tràn ra ngoài. Tải lại và đối chiếu lọ ở xưởng, bậu và ảnh.

Chạy build và các bộ glass3d, sill, garden3d theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V03 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V02.
```

## V03

**Chậu gốm và lớp mực dùng chung** · [Tiêu chí](MEGAPLAN-3D-V2.md#v03)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V03 · Chậu gốm và lớp mực dùng chung. Đọc agents.md, docs/STATUS.md, mục 1, 3, V03 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Giữ nền men ngà của A để đọc được cả bốn màu bút. Kiểm tra mã mới nhất, giữ việc có sẵn.

Chỉnh gờ miệng, chân đế và độ nhám thân hai dáng. Tách men, đất và màu người vẽ. Dùng lại geometryFor và replay, giữ tọa độ và mặt trơn phía sau. Dùng nét lam của A cho chậu mẫu, giữ nguyên bài vẽ thật. Tròn và Loe đều qua nháp trơn, sen, sóng, nét gần biên, vệt đã tẩy. Quay, nung và xuất ảnh không lặp họa tiết, không vẽ sẵn lên chậu trơn. Chưa đổi chế độ cọ.

Chạy build và các bộ clay3d, paint3d, kiln, garden3d theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V04 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V03.
```

## V04

**Bệ bê tông có mặt và cạnh** · [Tiêu chí](MEGAPLAN-3D-V2.md#v04)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V04 · Bệ bê tông có mặt và cạnh. Đọc agents.md, docs/STATUS.md, mục 1, 3, V04 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Dùng bê tông ấm, cạnh vát hẹp và hạt đá nhỏ như A. Kiểm tra mã mới nhất, giữ việc có sẵn.

Dùng chung mẫu pattern=1. Tạo mép vát, chân lùi và hạt bám theo tỉ lệ bề mặt. Nối hình dáng từ lòng khuôn tới bậu. Không đổi công đoạn trộn hoặc tạo thêm loại bệ. Chụp bệ rỗng, có hai món, góc thấp và cạnh bên. Vân không kéo dài ở mép. Chân chạm bàn, lọ và chậu cùng chạm mặt. Tải lại mẫu cũ và đối chiếu ảnh PNG.

Chạy build và các bộ casting3d, sill, garden3d theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V05 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V04.
```

## V05

**Không gian bậu và cách chọn vật** · [Tiêu chí](MEGAPLAN-3D-V2.md#v05)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V05 · Không gian bậu và cách chọn vật. Đọc agents.md, docs/STATUS.md, mục 1, 3, V05 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Cửa chớp, bát thấp và ống cọ cao ở hai phía theo A. Giữ thoáng khoảng giữa ba món. Kiểm tra mã mới nhất, giữ việc có sẵn.

Dựng cửa chớp và bàn gỗ của A, có mép và mặt sau nơi camera nhìn thấy. Sắp hoa, lá, kệ và tối đa vài dụng cụ có lý do xuất hiện. Dọn phần phụ trên màn nhỏ. Giới hạn bắt tia vào nhóm sản phẩm. Chạm hoa tới lọ, lá tới chậu, mép bệ tới xi măng, chạm kệ không chuyển trang. Thử hai góc với nháp cũ và sản phẩm mới. Tắt WebGL2 vẫn chọn được bằng danh sách.

Chạy build và các bộ sill, play, garden3d theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V06 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V05.
```

## V06

**Màn mở bài và khung thao tác** · [Tiêu chí](MEGAPLAN-3D-V2.md#v06)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V06 · Màn mở bài và khung thao tác. Đọc agents.md, docs/STATUS.md, mục 1, 3, V06 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Dùng cột A trong Bo-cuc.webp. Giữ nền ngà, mực than, nút lam và tiêu đề mở bài có chân. Kiểm tra mã mới nhất, giữ việc có sẵn.

Đưa chữ, bảng màu và nút của A vào thanh trên, mở bài, danh sách chọn xưởng và phần điều khiển dùng chung. Tách rõ món mẫu, nháp mới và món đã lưu. Chưa sửa nội dung từng xưởng. Thử Vào xưởng, Chơi tiếp, đổi xưởng, xác nhận đặt lại và quay về. Không lộ đáp án lớp men. Kiểm tra cả dọc, ngang, phím, focus và chữ 200%. Đối chiếu toàn màn với bố cục đã chọn.

Chạy build và các bộ sill, play, final theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V07 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V06.
```

## V07

**Ba khay và ba cối** · [Tiêu chí](MEGAPLAN-3D-V2.md#v07)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V07 · Ba khay và ba cối. Đọc agents.md, docs/STATUS.md, mục 1, 3, V07 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Giữ ánh sáng phòng A, để vệt sáng trên vành cối mờ hơn trên kính. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý select → grind → mix. Làm cát, soda, đá vôi khác nhau ở hạt và độ vón. Có cối rỗng thật, chày đi vào lòng, bột đổ từ vành đúng cối xuống bát. Giữ nút tương đương kéo. Bỏ chọn rồi thêm, thử thiếu một khay, nghiền riêng đủ ba loại rồi mới phối. Thử ngắt giữa lúc nghiêng cối. Không sót bột lơ lửng. Nhãn công thức rõ và chỉ ghi một lần mỗi khay.

Chạy build và các bộ glass3d, play theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V08 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V07.
```

## V08

**Lò nấu, bọt khí và hạ nhiệt** · [Tiêu chí](MEGAPLAN-3D-V2.md#v08)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V08 · Lò nấu, bọt khí và hạ nhiệt. Đọc agents.md, docs/STATUS.md, mục 1, 3, V08 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Giữ nền A. Lấy cách nhấn viền của C để đọc bọt và mặt chất lỏng khi tăng nhiệt. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý heat → gas → cool → soft. Nồi có bề dày, mặt nóng chảy đổi theo công suất, bọt CO₂ nổi lên từ trong mẻ. Tách ánh sáng nung khỏi ánh sáng phòng. Giữ đúng hai phản ứng của mẻ. Chạm bọt hoặc bấm xem phản ứng. Đọc được hai khoảng nhiệt và lý do hạ nhiệt. Thử ẩn tab giữa lúc đổi công suất và tải lại. Không hiển thị phản ứng kali cho mẻ này.

Chạy build và các bộ glass3d, play theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V09 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V08.
```

## V09

**Ống thổi và hoàn thiện lọ** · [Tiêu chí](MEGAPLAN-3D-V2.md#v09)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V09 · Ống thổi và hoàn thiện lọ. Đọc agents.md, docs/STATUS.md, mục 1, 3, V09 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Cho vệt sáng kiểu C đi theo độ phồng. Sau khi nguội, lọ trở về màu xanh rêu của A. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý blow → review → saved. Nối thân mềm vào đầu ống, lượng hơi làm thay đổi thể tích nhìn thấy. Đưa lọ qua hoàn thiện và cắm hoa. Kế thừa kính V02. Giữ cả nhấn giữ để thổi và tự thổi. Thử nhịp ngắn và dài, mất chạm, thả ngoài, tự thổi, làm lại. Lọ đổi dáng theo hơi mà cổ vẫn nối ống. Chỉ lưu khi xác nhận, mở lại thấy cùng dáng ở bậu và PNG. Kiểm tra mốc 0:15 của bài ngắn.

Chạy build và các bộ glass3d, sill, garden3d, play theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V10 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V09.
```

## V10

**Nước, đất sét và sạn** · [Tiêu chí](MEGAPLAN-3D-V2.md#v10)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V10 · Nước, đất sét và sạn. Đọc agents.md, docs/STATUS.md, mục 1, 3, V10 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Dùng bàn gỗ A. Tạo tương phản giữa khối đất ướt và sạn khô. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý water → knead → clean → smooth. Làm ca có miệng, dòng đổ trúng đất, khối đất bẹt và gấp ở chỗ ấn. Sạn nhô khỏi bề mặt, nhặt xong còn vết lõm nhẹ. Chỉ thay phần chuẩn bị đất. Chạm đúng sạn và dùng nút thay thế đều có cùng kết quả. Ngắt nhào, chuyển tab rồi quay lại giữ số lượt và số hạt. Không làm lộ bàn xuyên đáy đất.

Chạy build và các bộ clay3d, play theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V11 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V10.
```

## V11

**Bàn xoay và hai dáng chậu** · [Tiêu chí](MEGAPLAN-3D-V2.md#v11)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V11 · Bàn xoay và hai dáng chậu. Đọc agents.md, docs/STATUS.md, mục 1, 3, V11 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Giữ góc ngang của A để thấy miệng, thân và chân cùng trục. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý shape → dry. Làm trục, vành, bàn và chân tiếp xúc rõ. Giữ nội suy giữa hai dáng V03, đổi nhám khi khô. Chuyển sang màn vẽ cũ không đổi tỉ lệ chậu đột ngột. Kéo, hủy, chọn bằng phím và đổi Tròn ↔ Loe sau khi đã vẽ. So dữ liệu nét trước và sau. Mở sổ khi đang khô không cộng thời gian. Xem nhãn tua nhanh.

Chạy build và các bộ clay3d, paint3d, play theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V12 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V11.
```

## V12

**Vẽ và xoay xem** · [Tiêu chí](MEGAPLAN-3D-V2.md#v12)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V12 · Vẽ và xoay xem. Đọc agents.md, docs/STATUS.md, mục 1, 3, V12 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Theo A, đưa chậu gần chính diện, dời kệ và cọ ra ngoài vùng vẽ. Kiểm tra mã mới nhất, giữ việc có sẵn.

Trong draw, bố trí chén, đầu cọ, mặt bàn và vùng chậu chính diện. Nối điểm chạm với UV thật qua pick và project. Tách kéo vẽ khỏi xoay xem. Không đặt vật phụ che đường bút. Kiểm tra bốn màu, dấu, tẩy, hoàn tác, nét sát miệng và biên. Đối chiếu trỏ phím với tâm dấu, đổi DPR và xoay máy giữa nét. Đo nhịp vẽ, thử hai ngón và chuyển qua xem không thêm nét.

Chạy build và các bộ paint3d, play, measure theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V13 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V12.
```

## V13

**Phủ men trên mặt cong** · [Tiêu chí](MEGAPLAN-3D-V2.md#v13)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V13 · Phủ men trên mặt cong. Đọc agents.md, docs/STATUS.md, mục 1, 3, V13 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Ánh cửa sổ của A lướt qua vùng đã phủ mà vẫn thấy màu bút. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý glaze → preview. Làm biên ướt ôm thân chậu từ điểm phủ, độ nhám đổi theo phần đã tráng. Tách lớp trong khỏi màu bút. Giữ vuốt và phủ tự động. So ba ảnh chưa phủ, phủ nửa và phủ hết. Nét và vùng đã tẩy giữ nguyên khi phản sáng đi qua. Dừng giữa lần vuốt, xoay máy, quay lại vẽ và vào lò đều nhận đúng chậu.

Chạy build và các bộ paint3d, kiln theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V14 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V13.
```

## V14

**Lò gạch và cửa gió** · [Tiêu chí](MEGAPLAN-3D-V2.md#v14)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V14 · Lò gạch và cửa gió. Đọc agents.md, docs/STATUS.md, mục 1, 3, V14 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Giữ gạch ấm của A, chỉ để ánh lò hắt lên phần vật gần lửa. Kiểm tra mã mới nhất, giữ việc có sẵn.

Chỉ làm firing. Dựng mặt cắt gạch, vỉ đỡ củi, thanh củi, núm và khe gió có chiều sâu. Lửa có thể tích trong buồng dưới. Ánh hắt thay đổi theo mức gió và giảm lúc nguội. Không thay luật nhiệt. Hai đường thêm củi cùng có tác dụng. Tăng quá rồi giảm, chỉ giữ khi đủ nhiệt. Tải lại ở từng nhịp, thử lỗi vẽ. Chậu trên kệ, lửa ở dưới, không có số °C chung cho gốm.

Chạy build và các bộ kiln, paint3d, measure theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V15 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V14.
```

## V15

**Kính soi và lát cắt 3D** · [Tiêu chí](MEGAPLAN-3D-V2.md#v15)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V15 · Kính soi và lát cắt 3D. Đọc agents.md, docs/STATUS.md, mục 1, 3, V15 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Giữ men ngà của A và ánh sáng trung tính ở mẫu cắt để đọc màu thật. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý fired → inspect → done. Dựng một mẫu cắt nhỏ có thân, màu nếu có và men trong, gắn đúng màu theo dữ liệu sau tẩy. Dùng cùng renderer, khôi phục viewport sau khi vẽ. Ghi rõ hình phóng đại, không theo tỉ lệ. Chú giải vẫn là chữ. Soi tự động và thủ công vào nét, chỗ tẩy, nền trơn. Chậu hoàn toàn trơn nếu dùng hình minh họa phải ghi Mẫu. Qua bàn phím, tải lại, mất WebGL2 vẫn giải thích đúng. Chỉ đến done mới lưu. Kiểm tra mốc 1:15 của bài ngắn.

Chạy build và các bộ paint3d, kiln, garden3d, play theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V16 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V15.
```

## V16

**Nhà máy và phễu định lượng** · [Tiêu chí](MEGAPLAN-3D-V2.md#v16)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V16 · Nhà máy và phễu định lượng. Đọc agents.md, docs/STATUS.md, mục 1, 3, V16 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Đặt góc cao B trên không gian công nghiệp sáng của A, thấy đồng thời hai phễu. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý ratio → crushed → mixed. Dựng khung công nghiệp, phễu, máng và phần nghiền thấy được. Áp dụng góc cao của B cho hai phễu. Khối lượng hiển thị và lượng trong hai phễu đi cùng nhau. Tách hạt thô, hạt nghiền và phối liệu. Thử 76/77/80/83/84% đá vôi theo dung sai hiện có, kéo và bấm. Hai phần bù nhau. Khoảng 80/20 là nguyên liệu thô. Không đưa cát hoặc sỏi trộn bê tông vào phễu này.

Chạy build và các bộ cement3d, play theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V17 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V16.
```

## V17

**Trống quay, clinker và làm nguội** · [Tiêu chí](MEGAPLAN-3D-V2.md#v17)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V17 · Trống quay, clinker và làm nguội. Đọc agents.md, docs/STATUS.md, mục 1, 3, V17 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Dùng góc chéo của B để nhìn được đầu vào trống và điểm clinker rơi xuống băng. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý rotary → clinker → cooled. Thân trống có thành, vòng truyền và con lăn, vùng cắt nhìn thấy phối liệu. Đưa hạt clinker qua miệng ra băng tải, hạ sắc nóng sau khi bật khí. Gom lưới hạt lặp. Thử công suất thấp, đủ, quá cao. Góc nghiêng nhìn được trục quay, hạt rơi tới đúng băng, không xuyên gờ. Giữ khoảng 1.450 °C ở lò. Không cho đóng bao sau khi nguội. Đo nhịp quay.

Chạy build và các bộ cement3d, measure theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V18 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V17.
```

## V18

**Thạch cao, nghiền mịn và silo** · [Tiêu chí](MEGAPLAN-3D-V2.md#v18)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V18 · Thạch cao, nghiền mịn và silo. Đọc agents.md, docs/STATUS.md, mục 1, 3, V18 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Nối khung máy theo B bằng một điểm chung giữa đầu ra của băng và đầu vào máy nghiền. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý gypsum → powder → silo → bag. Cho thấy phần thạch cao vào clinker nguội, hai thứ cùng đi qua máy nghiền. Dùng mức bột trong silo và bao có nếp gấp để giải thích đóng gói. Không thể bỏ qua thạch cao. Trước nghiền còn hạt, sau nghiền là bột. Bao đi tới bàn trộn giữ đúng diện mạo. Thử tải lại ở từng điểm chuyển. Không gợi ý đây là vữa.

Chạy build và các bộ cement3d, casting3d theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V19 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V18.
```

## V19

**Bàn trộn và quyết định thêm sỏi** · [Tiêu chí](MEGAPLAN-3D-V2.md#v19)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V19 · Bàn trộn và quyết định thêm sỏi. Đọc agents.md, docs/STATUS.md, mục 1, 3, V19 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Từ góc cao B, tiến gần khay cho thấy rõ cát mịn và sỏi thô. Kiểm tra mã mới nhất, giữ việc có sẵn.

Xử lý use → mortar → concrete. Cho thấy độ sâu khay, dòng nước và rãnh mà lưỡi bay để lại trên mặt vữa. Sỏi nằm một phần trong hỗn hợp sau khi chọn. Giữ đường sửa tại chỗ nếu trả lời sai. Thử đổi thứ tự thêm nguyên liệu, trả lời sai rồi đúng, tải lại và thao tác bằng nút. Vữa có xi măng, nước, cát. Chỉ có bê tông trong bài sau khi thêm sỏi. Thử mốc 1:45 của bài ngắn.

Chạy build và các bộ casting3d, play theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V20 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V19.
```

## V20

**Đổ khuôn và tháo bệ** · [Tiêu chí](MEGAPLAN-3D-V2.md#v20)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V20 · Đổ khuôn và tháo bệ. Đọc agents.md, docs/STATUS.md, mục 1, 3, V20 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Giữ góc cao B lúc đổ. Khi tháo khuôn, hạ góc để thấy cạnh bệ như ở bậu A. Kiểm tra mã mới nhất, giữ việc có sẵn.

Từ concrete tới poured → curing → hard → base → saved. Dòng đổ xuất phát từ mép khay. Mặt dâng trong khuôn, nhám dần sau tua nhanh. Mở thành khuôn để lộ đúng mẫu V04. Giữ thời điểm lưu. Kéo hoặc bấm, hủy, tạm dừng khi đóng rắn, tải lại giữa nhịp và thử đúc mới khi có bệ cũ. Không lưu trước xác nhận. So mặt và vân bệ tại khuôn, trên bậu, trong PNG.

Chạy build và các bộ casting3d, garden3d, measure theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V21 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V20.
```

## V21

**Góc xanh, ôn tập và bưu thiếp** · [Tiêu chí](MEGAPLAN-3D-V2.md#v21)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V21 · Góc xanh, ôn tập và bưu thiếp. Đọc agents.md, docs/STATUS.md, mục 1, 3, V21 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Trở lại bậu A. Giữ vệt sáng C trên kính, tránh để bóng hoặc phản xạ che nét vẽ. Kiểm tra mã mới nhất, giữ việc có sẵn.

Dùng bộ ba của học sinh, trạng thái Mẫu hoặc Bạn làm và ba câu ôn. Chỉnh góc chụp riêng 4:5, chữ ký và khoảng thở. Ảnh chụp lấy cảnh thật, khôi phục camera và render target sau khi xuất. Giải mã PNG 1080 × 1350. So hai dáng, vị trí mực, vệt tẩy và tên tiếng Việt trống, dài, ký tự đặc biệt. Làm lại riêng một món, hai món còn lại giữ nguyên. Thử phục hồi bằng 2D và chặn lưu trữ.

Chạy build và các bộ garden3d, sill, play, release theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V22 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V21.
```

## V22

**Sổ tay và màn hình giáo viên** · [Tiêu chí](MEGAPLAN-3D-V2.md#v22)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V22 · Sổ tay và màn hình giáo viên. Đọc agents.md, docs/STATUS.md, mục 1, 3, V22 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Dùng chữ và nút A ở cả ba xưởng, giữ nền sáng khi lên máy chiếu. Kiểm tra mã mới nhất, giữ việc có sẵn.

Thống nhất cách trình bày công thức, tiêu đề, sổ theo bước, lời dẫn và nút trình chiếu. Giữ mẫu tách khỏi học sinh. Không đổi trật tự bài học, số mốc hay tự chạy khi đang mở sổ. Kiểm tra đủ 16 mốc bản 6 phút, 6 mốc bản 3 phút, nhảy trước sau, dừng thủ công, đổi bài và thoát. So bốn khóa trước sau, thử QR hợp lệ và bản không QR. Chữ nhìn rõ ở 1366 và 1920.

Chạy build và các bộ play, qr, release theo mục 5. Diễn tập cả 3 và 6 phút. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V23 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V22.
```

## V23

**Đo tải, tốc độ và phục hồi** · [Tiêu chí](MEGAPLAN-3D-V2.md#v23)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V23 · Đo tải, tốc độ và phục hồi. Đọc agents.md, docs/STATUS.md, mục 1, 3, V23 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Khi giảm chi phí vẽ, kiểm tra bóng chân A, độ rõ đường đi của hạt ở góc B và viền kính C. Kiểm tra mã mới nhất, giữ việc có sẵn.

Chỉ tối ưu điểm nghẽn có số đo. Bổ sung đo texture ngoài map, bộ đệm, số lần vẽ và độ trễ nếu thiếu. Hạ chi phí lúc chuyển động trước, phục hồi ảnh tĩnh sau khi thả. Thử đổi bước liên tục và mất WebGL2. Báo bảng cùng máy trước sau, tải nén, p95, trạng thái đứng yên, tab ẩn và vòng 0/5/10. Nếu tăng liên tục thì tìm nguyên nhân và kéo dài tới 30 vòng. Ép lỗi vẽ sau khi cảnh đã nạp. Không đánh đổi ảnh hoặc nét.

Chạy build và các bộ measure, final, play, kiln, garden3d theo mục 5. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, in trọn prompt V24 từ docs/PROMPTS-3D-V2.md rồi dừng. Nếu dở, in prompt tiếp tục V23.
```

## V24

**Diễn tập và bàn giao bản phát hành** · [Tiêu chí](MEGAPLAN-3D-V2.md#v24)

```text
Trong NgVietKhang/Pottery, chỉ triển khai V24 · Diễn tập và bàn giao bản phát hành. Đọc agents.md, docs/STATUS.md, mục 1, 3, V24 và mục 5 trong docs/MEGAPLAN-3D-V2.md. Giữ đúng Bài 5. Áp dụng phương án D. Đối chiếu bậu và giao diện với A, góc dây chuyền với B, phản sáng trên lọ với C. Kiểm tra mã mới nhất, giữ việc có sẵn.

Đóng băng thay đổi hình thức. Kiểm tra toàn tuyến, sửa lỗi chặn, so ảnh với phương án D theo từng xưởng, đối chiếu Bài 5, diễn tập 3 và 6 phút bằng ZIP. Xác minh Pages theo quy trình hiện có, không đổi thiết lập công khai. Kiểm đủ ma trận mục 5. Bàn giao ZIP, cách mở ngoại tuyến, lệnh thử lại, SHA, trạng thái website thực tế và giới hạn thiết bị. Nếu chỉ đổi tài liệu thì đối chiếu lần deploy mã gần nhất. Kết thúc ở V24.

Chạy build và các bộ play, sill, glass3d, clay3d, paint3d, kiln, cement3d, casting3d, garden3d, final, measure, qr, release theo mục 5. Diễn tập cả 3 và 6 phút. Thử WebGL2 và 2D, nháp cũ, trình chiếu và hồi quy. Sửa lỗi, báo ảnh trước/sau, kết quả, giới hạn. Cập nhật tài liệu và Git theo agents.md. Nếu đạt, bàn giao và dừng ở V24. Nếu dở, in prompt tiếp tục V24.
```
