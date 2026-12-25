# Xưởng Silicate · Megaplan 3D thế hệ 2

**Chờ chủ web duyệt mỹ thuật.** Phiên này có ba mẫu Three.js, một bản so bố cục điện thoại và kế hoạch V01–V24. Cả 24 phase đều chưa triển khai. Bản web hiện hành ở cuối [10 phase trước](MEGAPLAN-3D.md) vẫn dùng được.

[Tiến độ và quyết định](STATUS.md) · [24 prompt cho phiên mới](PROMPTS-3D-V2.md) · [Mã mẫu](mau-3d/) · [Nội dung Bài 5](reference/Bai-5.txt) · [Hướng dẫn repo](../agents.md)

## 1. Duyệt hướng nhìn trước khi làm web

![Ba bản bố cục điện thoại của cùng một màn mở bài](mau-3d/Bo-cuc.webp)

Ba bố cục trên là bản vẽ giao diện tĩnh, mỗi khung 390 × 844. Ảnh cảnh lấy từ chính mô hình bên dưới. Nút, chữ và vị trí là đề xuất. Web đang phát hành chưa thay đổi.

**Xem 3D.** Từ gốc repo, chạy `python3 docs/mau-3d/dong-goi.py ../Xuong-Silicate-3D.html` rồi mở bản HTML bằng trình duyệt có WebGL2. Nếu thiết bị chặn tệp cục bộ, phục vụ gốc repo trong mạng cục bộ của máy mình bằng `python3 -m http.server 4173 --bind 127.0.0.1` rồi vào `http://127.0.0.1:4173/docs/mau-3d/`. Không phục vụ gốc repo ra Internet. Chỉ cần thư mục `app` và `docs` của cùng bản mã. Cách đóng gói này dành cho bản duyệt. Web thật dùng `build.py` như cũ.

1. Mở **So sánh**. Chọn cảnh bạn muốn nhìn thấy đầu tiên khi vào lớp.
2. Mở **Chậu** rồi bấm **1 / 2 / 3** để thay mẫu, giữ cùng cỡ cận. So độ rõ của miệng, mặt cong và nét trang trí. Kéo ngang, dọc hoặc đặt focus vào cảnh và dùng phím mũi tên. Nút ↺ trả lại góc ban đầu của món đang xem.
3. Sang **Lọ**, xoay qua vệt sáng và nhìn xuyên cổ lọ. Sang **Bệ**, hai món được nhấc khỏi khung để nhìn mặt đá. **Lưới** bật các tam giác của nhóm sản phẩm. Máy thiếu WebGL2 có ba ảnh toàn cảnh để duyệt.
4. Chỉ cần trả lời **Duyệt A**, **Duyệt B**, **Duyệt C** hoặc một câu chỉ rõ phần muốn phối. Ví dụ “Duyệt A, xi măng lấy góc cao của B, giảm đồ trên kệ.” Nếu vẫn muốn sửa mẫu, nêu một điểm cần đổi, tiếp tục vòng duyệt trước V01.

**Điều cần ghi lại** trong [STATUS](STATUS.md) ngay khi có quyết định là mẫu chính, ngoại lệ, chi tiết bỏ, mẫu nào áp dụng cho chữ và nút, kèm lời duyệt thực tế. Nếu không nêu ngoại lệ, dùng nguyên hướng đã chọn. Giữ một phong cách cho cả hành trình. Phiên sau chỉ triển khai khi có quyết định trong STATUS hoặc lời duyệt trực tiếp của chủ web.

### A · Nắng qua chớp

![A, lọ lục, chậu ngà vẽ cành lam, bệ đá và bàn thợ](mau-3d/A.webp)

**Cảm giác.** Người xem ngồi ngang tầm bàn thợ. Một chồng bát thấp, một ống cọ cao và dải nắng xiên tạo hướng nhìn từ trái sang phải. Cửa chớp, vân gỗ, đất mộc và nét lá lam gợi xưởng thủ công Việt Nam. Đây là thiết kế hư cấu, không gán mẫu cho một làng nghề cụ thể.

- **Vật liệu.** Lọ xanh rêu có đáy dày, cổ thắt, đường nước mảnh. Chậu ngà có gờ tiện nhẹ, chỉ lam kép, nét lá đậm ở gốc và nhạt ở ngọn. Bệ ấm, cạnh vát hẹp, lộ hạt ở mặt và mép. Nắng đi từ trái trên, bóng chân ngắn, chất men chỉ bóng ở phần đã phủ.
- **Khi chơi.** Khay cát sáng nằm trên gỗ nâu. Đến bàn vẽ, đưa chậu gần thẳng mặt, dời cọ ra rìa, hạ độ tương phản tường. Ánh lò ấm chỉ tới viên gạch và vật gần buồng đốt. Nhà máy dùng bê tông, sắt sơn xanh cũ và ánh cửa sổ cao, không mang vật trang trí của gian gốm sang dây chuyền.
- **Chữ và nút.** Giấy ngà `#FAF6ED`, mực `#222E34`, nút lam `#214370` bo 5 px. Tiêu đề mở bài có chân, khung thao tác dùng chữ hệ thống rõ dấu. Dùng biểu tượng lọ nét đơn và nhãn định lượng gọn.
- **Điểm cần canh.** Cành lá và vân gỗ dễ tranh nét cọ. Khi thu nhỏ còn 320 px, ưu tiên bỏ kệ phụ trước khi thu nhỏ chậu. Kiểm tra nét xanh, san hô và vùng đã tẩy dưới ánh nắng. Họa tiết cành lá chỉ dành cho mẫu trưng bày.

### B · Xưởng mái ngói

![B, sa bàn có mái ngói, hai kệ mẫu và ba món trên sàn gỗ](mau-3d/B.webp)

**Cảm giác.** Thấy cả mái ngói, mặt cắt sàn và khoảng giữa dụng cụ. Khối gọn, cạnh bo rộng, màu đất nung và khung gỗ xanh. Nghiêng góc máy là thấy ngay vật nào ở trước, vật nào ở sau.

- **Vật liệu.** Lọ xanh lam ít múi lớn, chậu loe màu gạch có băng hoa sáng và miệng cuộn, bệ sáng dày. Bóng đổ xuống một mặt nền trung tính. Vân nhỏ nhường chỗ cho đường bao và tương quan kích thước.
- **Khi chơi.** Nhìn từ trên xuống để phân biệt ba cối, sau đó hạ thấp khi thổi lọ. Khi chạm đất, tiến đến bàn xoay. Với xi măng, thấy phễu → trống → máng → băng tải trong một khung. Phần gần tay luôn lớn hơn đồ trang trí. Lúc vẽ, trở về cùng góc chính diện như A.
- **Chữ và nút.** Nền `#FFF8E8`, mực `#213F36`, nút gạch `#934128` bo 15 px. Chữ không chân, nhãn và nút đậm vừa. Giữ một hàng công cụ sát ngón cái, tránh cảm giác đồ chơi với quá nhiều con dấu, điểm và huy hiệu.
- **Điểm cần canh.** Tủ nhỏ cũng giống món chọn được. Hạ màu nền, tắt bắt chạm ở kệ và cho phép đi bằng danh sách. Máy dọc phải chuyển gần trước lúc thao tác. Tránh bắt học sinh xoay cả sa bàn để tìm việc tiếp theo.

### C · Phòng mẫu

![C, kính hổ phách, men xanh sẫm và nền trưng bày có chỉ đồng](mau-3d/C.webp)

**Cảm giác.** Một bục trưng bày yên, có khoảng trống để đọc đường viền. Vệt sáng hẹp trên vai lọ, vệt rộng trên men và bề mặt đá gần như mờ giúp phân biệt ba vật liệu.

- **Vật liệu.** Lọ hổ phách, chậu xanh dầu có vân quạt màu mật ong, bệ bê tông tối có hạt ấm. Đường đồng thuộc bục trưng bày. Màu trang trí không mô tả thành phần hóa học. Chậu trơn và nền vẽ của học sinh vẫn cần đủ sáng để đọc cả bốn màu.
- **Khi chơi.** Mở cận cảnh từng mẫu. Bọt khí và mực chất lỏng nổi khỏi nền xám xanh. Dùng một nguồn sáng trung tính cho thao tác so màu, soi men và đọc cốt liệu. Chỉ vùng nung được tự phát sáng. Không đặt vòng sáng trang trí sau mọi máy móc.
- **Chữ và nút.** Nền `#10212A`, mực `#FFF4DC`, nút `#F5CA88` với chữ tối, bo 1–3 px. Chỉ tiêu đề mở bài dùng chữ có chân. Giữ sổ tay sáng, kiểm tra chuyển cảnh khi đổi nền.
- **Điểm cần canh.** Phòng học nhiều ánh sáng có thể làm mất biên chậu và bệ. Thử trên máy chiếu thật. Nếu không phân biệt được, tăng độ sáng nền và viền vật theo cùng bảng màu, giữ chữ tối trên nền sáng cho chế độ lớp học.

### Đề xuất để chọn nhanh

| Ưu tiên | Hướng đề xuất | Chi tiết nên nhìn khi duyệt |
|---|---|---|
| Muốn học sinh thấy đồ mình tự tay làm | A | Màu lá lam trên men ngà và vệt bóng khi xoay |
| Muốn cả lớp theo dõi quy trình từ xa | B | Đường bao, độ cao kệ, khoảng trống để chạm từng món |
| Muốn nhìn gần sự khác biệt của kính, men, đá | C | Viền lọ và mức sáng của bệ trên nền tối |
| Muốn giữ chất thủ công và thấy đường vật liệu | A với góc cao của B ở xưởng 03 | Giữ ánh sáng, chữ, màu của A. Chỉ mượn cách đặt máy của B |

Mình đề xuất phương án cuối. Việc đổi góc ở xưởng 03 có lý do học tập rõ ràng. Sau khi chọn, giữ duy nhất nhánh được duyệt trong web. Ba mẫu là tài liệu làm việc, không thêm bộ chuyển chủ đề vào trò chơi.

## 2. Sửa đúng chỗ làm web trông rập khuôn

Đã đối chiếu mã và ảnh bản `49808f1`. Bản này có mô hình thật, một renderer dùng chung, bảy cách dựng cảnh chính, lớp dự phòng 2D và bài giảng 3/6 phút. Giữ những phần đã hoạt động. Mốc cũ trong [STATUS](STATUS.md) chứa số đo chi tiết.

| Chi tiết quan sát được | Thay đổi cụ thể | Cách nhận ra đã tiến bộ |
|---|---|---|
| `models.js` đặt vệt sáng kính theo chỉ số đỉnh. `sill.js` đổi giữa hai phía | Tính phản xạ theo hướng nhìn và mặt cong, cho xoay nhỏ ở lúc xem | Xoay hai chiều thấy vệt sáng trượt, cành hoa và mẫu vẽ đứng đúng trên vật |
| `studio.js` tạo hoa từ các cánh đều và đặt cảnh đồi sau khung cửa | Tách lớp trước, giữa, sau bằng vật thật. Phân bố có chủ đích, dùng chung hạt giống ngẫu nhiên | Cùng dữ liệu tải lại không đổi bố cục. Xoay thấy mặt bên, lá bám cuống, chân bám mặt bàn |
| `scene.js` tạo bóng tiếp xúc bằng các đĩa mờ. Cảnh lò đã có ánh điểm | Giữ bóng tiếp xúc rẻ, bổ sung bóng hướng ở nơi giúp đọc độ sâu. Ánh lò suy giảm theo khoảng cách | Nhấc dụng cụ thì bóng đổi. Ánh lửa không phủ màu toàn phòng |
| Ba cối đều nhau, các hạt clinker trên băng tải khó phân biệt | Hình khối, cỡ hạt và độ nhám phụ thuộc công đoạn. Cho nhìn rõ đầu vào và đầu ra | Tắt tiếng, xem ảnh trước và sau vẫn phân biệt được hạt, bột, vữa và bê tông |
| Khung giấy, tiêu đề và nút xanh lặp ở nhiều bước | Giảm lời dẫn, dùng tên dụng cụ và động từ. Nhấn một việc chính, dời chi tiết sang sổ | Mở màn là thấy vật thay đổi ở đâu và bấm gì tiếp. Không thêm nhãn khen hoặc đoạn giới thiệu dài |
| `lens.js` và phần giải thích còn minh họa phẳng | Dựng lát cắt có độ dày trong cảnh 3D, bám đúng điểm lấy mẫu | Chạm vào nét đã tẩy thấy men và thân mộc. Chạm nét còn màu có thêm lớp màu, đọc được cả bằng phím |

**Phép thử nhanh về cảm giác.** Đặt ảnh cũ và ảnh mới cùng dữ liệu, ẩn tiêu đề, nhìn trong ba giây. Có nhận ra món chính, thao tác sắp làm, bề mặt khác nhau và dấu vết riêng của người chơi không? Nếu câu trả lời chưa rõ, bỏ bớt đồ phụ hoặc đổi hướng sáng trước khi tăng chi tiết. Khi có điều kiện, nhờ người mới thử mà không chỉ tay, ghi chỗ họ dừng và lần chạm sai. Không ghi là đã thử người thật nếu chỉ chạy tự động.

## 3. “Full 3D” áp dụng ở đâu

**Trong luồng chính có WebGL2**, mọi vật thể có thể nhìn quanh, nhấc, chạm, biến dạng, đổ vào nhau hoặc che vật khác phải có hình học trong cùng hệ tọa độ. Tường, khung, cửa, sàn, bàn, kệ, bát, thùng, chổi, khuôn, bộ truyền, thân lò, máng và dụng cụ có chiều dày tại mép thấy được. Bề mặt chất lỏng là lưới có cao độ và thành tiếp xúc, hạt quan trọng có thể tích. Phần cắt giải thích men cũng có khối. Dùng hình học tiết kiệm cho vật nhỏ, loại phần ngoài khung nhìn. Bề mặt phẳng thật như nền nhà có thể dùng lưới phẳng nếu không lộ cạnh.

**Phần cần đọc và tiếp cận** giữ HTML cho điều khiển, công thức, lời dẫn, câu hỏi, tên vật, thông báo và phím. SVG dành cho biểu tượng. Canvas phục vụ lớp mực, vân tự vẽ, lấy mẫu màu và ghép PNG. Bóng tiếp xúc, ánh sáng môi trường, nét cọ hay nhiễu bề mặt được phép là texture. Không dùng ảnh chụp mẫu, tranh AI, SVG phóng nghiêng hay một mặt phẳng chứa sẵn cả căn phòng thay cho cảnh chính. WebGL2 lỗi thì dùng bản 2D đã có với đúng quyết định và dữ liệu. Không ép thiết bị yếu tải một cảnh không chạy được.

### Hợp đồng giữa mô hình và trò chơi

| Tầng | Quyết định triển khai |
|---|---|
| Trạng thái | Giữ `entry.js`, `workshops.js`, `glass.js`, `main.js`, `cement.js` làm nơi quyết định bước. Nhận thao tác, kiểm tra, cập nhật dữ liệu rồi mới vẽ và đổi nút. Không dựa vào số khung hoặc màu điểm ảnh để tính tiến độ |
| Lưới | Ưu tiên biên dạng xoay tham số cho lọ và chậu, lưới biến dạng cho đất và chất lỏng. Dùng các phiên bản chung của một hình cho bu lông, hạt, gạch. Đồ tĩnh phức tạp chỉ dùng GLB tự tạo có nguồn, giấy phép, trục, tỉ lệ và kiểm thử tải khi thật sự có lợi. Không buộc thêm loader khi tự dựng được |
| Vật liệu | Mỗi cảnh có một hướng sáng chính, sáng bù và màu môi trường. Phân biệt nhám bằng quầng phản sáng và biên. Kính dùng mô hình gần đúng có phản xạ theo góc. Tránh nhiều lớp truyền sáng đắt đỏ. Nhiễu có hạt giống cố định, giữ cùng tỉ lệ vân giữa các cảnh |
| Camera | Đặt điểm ngắm, góc nghỉ và giới hạn nghiêng riêng theo công đoạn. Góc xem có nút thay kéo. Khóa xoay lúc vẽ, nhào, đổ, chỉnh công suất và mức gió. Khi giảm chuyển động, đổi khung trực tiếp. Không yêu cầu người chơi điều khiển camera mới đi tiếp |
| Chạm | Dò tia vào bề mặt thấy được. Đạo cụ trang trí không chọn nhầm. Có thể nới vùng chạm nếu không lấn món khác. Cùng một lệnh cho chạm và nút. Khi mất con trỏ, đóng sổ hoặc ẩn tab phải trả lại trạng thái điều khiển hợp lệ |
| Sản phẩm | Giữ `{air, finished}`, `{shape, actions, glazed, fired}`, `{cast, pattern}`. Dùng chung cách dựng từ xưởng qua mở bài, góc xanh và PNG. Mẫu có trang trí riêng. Chậu trơn của học sinh phải trơn. Không đổi màu bút theo màu mẫu |
| Nháp | Giữ `silicate.glass`, `silicate.pottery`, `silicate.cement`, `silicate.journey`. Giữ tọa độ 0–4000, hai dáng, mặt trước, tẩy và hoàn tác. Không ghi mesh hoặc ảnh vào nháp. Chỉ thay thành phẩm khi xác nhận. Mẫu giáo viên ở vùng nhớ riêng |
| Vòng đời | Một renderer dùng chung, một cảnh hoạt động, tải theo nhu cầu. Không tự vẽ lại khi đứng yên. Chặn tác vụ tải trễ sau khi rời. Giải phóng cả texture phụ, vật liệu chia sẻ đúng chủ sở hữu, bộ đệm, bóng, sự kiện và timer |
| Phát hành | Tài nguyên cục bộ có giấy phép, đường dẫn tương đối trong `/Pottery/` và ZIP. Nếu thêm tệp chạy thật, sửa danh sách trong `build.py` và kiểm tra `tests/release.py`. Chỉ tài liệu mới chứa mẫu duyệt |

**Giới hạn của bản mẫu.** Ba mẫu chia sẻ cùng mã dựng cây, hoa và lọ để so sánh công bằng. Cảnh thay đổi bộ vật liệu, thân chậu, kiến trúc, góc ngắm và ánh sáng. Chỉ có mẫu Góc xanh với hình dáng cố định. Phản xạ kính là xấp xỉ bằng shader. Cảnh này không nạp bài học, không đọc nháp, không tính bài làm hoặc lưu lựa chọn. Khi đem sang web phải gắn lại dữ liệu thật và giảm chi phí bóng. Không sao chép nguyên tệp `mau.js` vào sản phẩm.

### Bố cục và lời thoại

- **390 × 844** bắt đầu từ thanh trên 64 px, tiêu đề và lời mời khoảng 124 px, cảnh khoảng 390 px, hướng dẫn đổi góc 48 px, phần còn lại cho câu hỏi và hành động. Vào xưởng ưu tiên 55–65% chiều cao cho cảnh. Màn 320 × 568 giảm phần phụ, không cắt miệng vật, thước đo, nút chính. Khi phóng chữ cho phép cuộn phần đọc.
- **1366 × 768** dành phần rộng cho cảnh, dải thao tác khoảng 320–380 px. Trên máy chiếu giữ riêng lời dẫn và thanh chuyển mốc. Không kéo nút rộng bằng cả màn. Không bọc cột điện thoại trong khung giả.
- **Chữ** thân bài 16 px, nút 16–18 px, tiêu đề bước 22–26 px. Ưu tiên phông hệ thống có đủ dấu. Thử “Ủ”, “Đỗ”, “Thủy tinh”, “Đóng rắn”, các chỉ số dưới. Tương phản chữ thường ≥ 4,5:1, chữ lớn và dấu hiệu điều khiển ≥ 3:1. Đo từng trạng thái.
- **Tại chỗ chạm** chỉ cho một kết quả chính. Đặt câu khắc phục sát điều khiển. Khi lửa yếu dùng “Mở thêm cửa gió.” Khi có vữa dùng “Cần thêm gì để đúc bệ?” Khi sản phẩm sẵn sàng, ghi “Lưu cho góc xanh”. Không lặp tiêu đề, chỉ dẫn và nút cùng một ý.
- **Chuyển động** phản hồi ngay điểm nhấn, ưu tiên chuyển động của vật. Nhắm 120–220 ms cho nhúc nhích nhẹ, 250–450 ms khi cần thay đổi góc nhìn. Đây là thông số thử. Nhịp nung, khô và đóng rắn vẫn theo mô phỏng hiện hành. Dừng khi mở sổ hoặc rời tab.

## 4. Lịch 24 phiên mới

**Mỗi phiên một mã V.** Theo thứ tự từ V01 đến V24 để thay dần trên web đang chạy. Mỗi mã có phạm vi và tiêu chí riêng. Nếu dở thì tiếp tục cùng mã. V01 nhận quyết định duyệt. Các phiên sau lấy bản đã kiểm chứng gần nhất của phiên trước. Giữ thứ tự chơi **01 Thủy tinh → 02 Gốm → 03 Xi măng → Góc xanh**.

| Phiên | Thành quả quan sát được khi kết thúc nhóm |
|---|---|
| V01–V06 | Mở web nhìn thấy bộ ba theo hướng đã chọn. Chạm từng món tới đúng xưởng. Mở nháp cũ và xuất ảnh thử được |
| V07–V09 | Từ ba nguyên liệu tới lọ thổi có hình dáng riêng |
| V10–V15 | Đất, tạo dáng, nét cọ, phủ men, lò và mặt cắt cùng một chậu |
| V16–V20 | Từ nguyên liệu tới clinker, bột, vữa và bệ bê tông |
| V21–V22 | Bức ảnh cá nhân, ôn bài và bài giảng 3/6 phút cùng ngôn ngữ hình ảnh |
| V23–V24 | Kết quả hiệu năng, phục hồi, diễn tập và gói phát hành đã xác minh |

Các mốc đối chiếu mỹ thuật là V06, V09, V15, V20 và V22. Đặt ảnh cùng dữ liệu cạnh mẫu đã duyệt để kiểm tra các phần khác nhau của web vẫn thuộc cùng một xưởng. Chỉ quay lại quyết định mỹ thuật nếu có yêu cầu mới hoặc phát hiện trở ngại cần chọn lại.

Tệp JS, CSS và index.html trong từng phase nằm ở `app/`. Các đường dẫn có tên thư mục tính từ gốc repo. Tên bộ thử rút gọn `sill` nghĩa là `tests/sill.py`, tương tự với các tên khác. Ngoài phép thử riêng, luôn áp dụng mục 5.

### V01

**Góc máy và ánh sáng ở bậu** · [Prompt V01](PROMPTS-3D-V2.md#v01)

- **Phạm vi** · Chụp trước sửa, lưu dữ liệu tái hiện và đo tải mở bài. Làm góc nghỉ, giới hạn nghiêng, ánh sáng chính và bóng chân của ba món ngay tại bậu. Khoanh thay đổi trong cảnh này. Giữ mô hình hiện hữu tới V02–V04.
- **Đọc trước** · `sill.js`, `scene.js`, `studio.js`.
- **Đạt khi** · Có ảnh chính diện và góc nghiêng ở ba cỡ. Không cắt miệng lọ, chân bệ hay vùng chọn. Bóng không trôi, không tăng khung khi để yên. Đổi góc vẫn chọn đúng ba món, xuất ảnh trở lại được góc cũ.
- **Bộ thử** · sill, garden3d, measure.

### V02

**Lọ thủy tinh theo góc nhìn** · [Prompt V02](PROMPTS-3D-V2.md#v02)

- **Phạm vi** · Nâng mô hình lọ thành phẩm dựa trên `air`. Làm vành, thành trong, đáy dày, mực nước và phản sáng theo pháp tuyến. Bảo toàn điểm nối với ống thổi, chưa thay cách tương tác thổi.
- **Đọc trước** · `models.js`, `sill.js`, `glass-scene.js`.
- **Đạt khi** · Thử lọ hẹp và rộng từ hai nháp hợp lệ. Nghiêng hai phía thấy viền và vệt phản xạ thay đổi. Cành không xuyên đáy, nước không tràn ra ngoài. Tải lại và đối chiếu lọ ở xưởng, bậu và ảnh.
- **Bộ thử** · glass3d, sill, garden3d.

### V03

**Chậu gốm và lớp mực dùng chung** · [Prompt V03](PROMPTS-3D-V2.md#v03)

- **Phạm vi** · Chỉnh gờ miệng, chân đế và độ nhám thân hai dáng. Tách men, đất và màu người vẽ. Dùng lại `geometryFor` và `replay`, giữ tọa độ và mặt trơn phía sau. Chỉ đổi họa tiết trang trí mẫu nếu phù hợp quyết định.
- **Đọc trước** · `vessel.js`, `pot.js`, `drawing.js`, `patterns.js`.
- **Đạt khi** · Tròn và Loe đều qua nháp trơn, sen, sóng, nét gần biên, vệt đã tẩy. Quay, nung và xuất ảnh không lặp họa tiết, không vẽ sẵn lên chậu trơn. Chưa đổi chế độ cọ.
- **Bộ thử** · clay3d, paint3d, kiln, garden3d.

### V04

**Bệ bê tông có mặt và cạnh** · [Prompt V04](PROMPTS-3D-V2.md#v04)

- **Phạm vi** · Dùng chung mẫu `pattern=1`. Tạo mép vát, chân lùi và hạt bám theo tỉ lệ bề mặt. Nối hình dáng từ lòng khuôn tới bậu. Không đổi công đoạn trộn hoặc tạo thêm loại bệ.
- **Đọc trước** · `models.js`, `cement-models.js`, `casting-scene.js`, `sill.js`.
- **Đạt khi** · Chụp bệ rỗng, có hai món, góc thấp và cạnh bên. Vân không kéo dài ở mép. Chân chạm bàn, lọ và chậu cùng chạm mặt. Tải lại mẫu cũ và đối chiếu ảnh PNG.
- **Bộ thử** · casting3d, sill, garden3d.

### V05

**Không gian bậu và cách chọn vật** · [Prompt V05](PROMPTS-3D-V2.md#v05)

- **Phạm vi** · Dựng đúng kiến trúc mẫu đã duyệt, có mép và mặt sau nơi camera nhìn thấy. Sắp hoa, lá, kệ và tối đa vài dụng cụ có lý do xuất hiện. Dọn phần phụ trên màn nhỏ. Giới hạn bắt tia vào nhóm sản phẩm.
- **Đọc trước** · `studio.js`, `sill.js`, `garden.js`, `entry.js`.
- **Đạt khi** · Chạm hoa tới lọ, lá tới chậu, mép bệ tới xi măng, chạm kệ không chuyển trang. Thử hai góc với nháp cũ và sản phẩm mới. Tắt WebGL2 vẫn chọn được bằng danh sách.
- **Bộ thử** · sill, play, garden3d.

### V06

**Màn mở bài và khung thao tác** · [Prompt V06](PROMPTS-3D-V2.md#v06)

- **Phạm vi** · Đưa chữ, bảng màu và nút của mẫu duyệt vào thanh trên, mở bài, danh sách chọn xưởng và phần điều khiển dùng chung. Tách rõ món mẫu, nháp mới và món đã lưu. Chưa sửa nội dung từng xưởng.
- **Đọc trước** · `index.html`, `shell.css`, `garden.css`, `garden.js`, `entry.js`.
- **Đạt khi** · Thử Vào xưởng, Chơi tiếp, đổi xưởng, xác nhận đặt lại và quay về. Không lộ đáp án lớp men. Kiểm tra cả dọc, ngang, phím, focus và chữ 200%. Đối chiếu toàn màn với bố cục đã chọn.
- **Bộ thử** · sill, play, final.

### V07

**Ba khay và ba cối** · [Prompt V07](PROMPTS-3D-V2.md#v07)

- **Phạm vi** · Xử lý `select → grind → mix`. Làm cát, soda, đá vôi khác nhau ở hạt và độ vón. Có cối rỗng thật, chày đi vào lòng, bột đổ từ vành đúng cối xuống bát. Giữ nút tương đương kéo.
- **Đọc trước** · `glass-scene.js`, `glass.js`, `batch.js`.
- **Đạt khi** · Bỏ chọn rồi thêm, thử thiếu một khay, nghiền riêng đủ ba loại rồi mới phối. Thử ngắt giữa lúc nghiêng cối. Không sót bột lơ lửng. Nhãn công thức rõ và chỉ ghi một lần mỗi khay.
- **Bộ thử** · glass3d, play.

### V08

**Lò nấu, bọt khí và hạ nhiệt** · [Prompt V08](PROMPTS-3D-V2.md#v08)

- **Phạm vi** · Xử lý `heat → gas → cool → soft`. Nồi có bề dày, mặt nóng chảy đổi theo công suất, bọt CO₂ nổi lên từ trong mẻ. Tách ánh sáng nung khỏi ánh sáng phòng. Giữ đúng hai phản ứng của mẻ.
- **Đọc trước** · `glass-scene.js`, `glass-draft.js`, `glass.js`.
- **Đạt khi** · Chạm bọt hoặc bấm xem phản ứng. Đọc được hai khoảng nhiệt và lý do hạ nhiệt. Thử ẩn tab giữa lúc đổi công suất và tải lại. Không hiển thị phản ứng kali cho mẻ này.
- **Bộ thử** · glass3d, play.

### V09

**Ống thổi và hoàn thiện lọ** · [Prompt V09](PROMPTS-3D-V2.md#v09)

- **Phạm vi** · Xử lý `blow → review → saved`. Nối thân mềm vào đầu ống, lượng hơi làm thay đổi thể tích nhìn thấy. Đưa lọ qua hoàn thiện và cắm hoa. Kế thừa kính V02. Giữ cách giữ thổi và tự thổi hiện có.
- **Đọc trước** · `models.js`, `glass-scene.js`, `glass.js`, `gestures.js`.
- **Đạt khi** · Thử nhịp ngắn và dài, mất chạm, thả ngoài, tự thổi, làm lại. Lọ đổi dáng theo hơi mà cổ vẫn nối ống. Chỉ lưu khi xác nhận, mở lại thấy cùng dáng ở bậu và PNG. Kiểm tra mốc 0:15 của bài ngắn.
- **Bộ thử** · glass3d, sill, garden3d, play.

### V10

**Nước, đất sét và sạn** · [Prompt V10](PROMPTS-3D-V2.md#v10)

- **Phạm vi** · Xử lý `water → knead → clean → smooth`. Làm ca có miệng, dòng đổ trúng đất, khối đất bẹt và gấp ở chỗ ấn. Sạn nhô khỏi bề mặt, nhặt xong còn vết lõm nhẹ. Chỉ thay phần chuẩn bị đất.
- **Đọc trước** · `clay-scene.js`, `clay.js`, `main.js`.
- **Đạt khi** · Chạm đúng sạn và dùng nút thay thế đều có cùng kết quả. Ngắt nhào, chuyển tab rồi quay lại giữ số lượt và số hạt. Không làm lộ bàn xuyên đáy đất.
- **Bộ thử** · clay3d, play.

### V11

**Bàn xoay và hai dáng chậu** · [Prompt V11](PROMPTS-3D-V2.md#v11)

- **Phạm vi** · Xử lý `shape → dry`. Làm trục, vành, bàn và chân tiếp xúc rõ. Giữ nội suy giữa hai dáng V03, đổi nhám khi khô. Chuyển sang màn vẽ cũ không đổi tỉ lệ chậu đột ngột.
- **Đọc trước** · `clay-scene.js`, `clay.js`, `vessel.js`, `pot.js`.
- **Đạt khi** · Kéo, hủy, chọn bằng phím và đổi Tròn ↔ Loe sau khi đã vẽ. So dữ liệu nét trước và sau. Mở sổ khi đang khô không cộng thời gian. Xem nhãn tua nhanh.
- **Bộ thử** · clay3d, paint3d, play.

### V12

**Vẽ và xoay xem** · [Prompt V12](PROMPTS-3D-V2.md#v12)

- **Phạm vi** · Trong `draw`, bố trí chén, đầu cọ, mặt bàn và vùng chậu chính diện. Nối điểm chạm với UV thật qua `pick` và `project`. Tách kéo vẽ khỏi xoay xem. Không đặt vật phụ che đường bút.
- **Đọc trước** · `paint-scene.js`, `drawing.js`, `painting.js`, `main.js`.
- **Đạt khi** · Kiểm tra bốn màu, dấu, tẩy, hoàn tác, nét sát miệng và biên. Đối chiếu trỏ phím với tâm dấu, đổi DPR và xoay máy giữa nét. Đo nhịp vẽ, thử hai ngón và chuyển qua xem không thêm nét.
- **Bộ thử** · paint3d, play, measure.

### V13

**Phủ men trên mặt cong** · [Prompt V13](PROMPTS-3D-V2.md#v13)

- **Phạm vi** · Xử lý `glaze → preview`. Làm biên ướt ôm thân chậu từ điểm phủ, độ nhám đổi theo phần đã tráng. Tách lớp trong khỏi màu bút. Giữ vuốt và phủ tự động.
- **Đọc trước** · `paint-scene.js`, `painting.js`, `main.js`.
- **Đạt khi** · So ba ảnh chưa phủ, phủ nửa và phủ hết. Nét và vùng đã tẩy giữ nguyên khi phản sáng đi qua. Dừng giữa lần vuốt, xoay máy, quay lại vẽ và vào lò đều nhận đúng chậu.
- **Bộ thử** · paint3d, kiln.

### V14

**Lò gạch và cửa gió** · [Prompt V14](PROMPTS-3D-V2.md#v14)

- **Phạm vi** · Chỉ làm `firing`. Dựng mặt cắt gạch, vỉ đỡ củi, thanh củi, núm và khe gió có chiều sâu. Lửa có thể tích trong buồng dưới. Ánh hắt thay đổi theo mức gió và giảm lúc nguội. Không thay luật nhiệt.
- **Đọc trước** · `kiln-scene.js`, `kiln.js`, `firing.js`, `kiln.css`.
- **Đạt khi** · Hai đường thêm củi cùng có tác dụng. Tăng quá rồi giảm, chỉ giữ khi đủ nhiệt. Tải lại ở từng nhịp, thử lỗi vẽ. Chậu trên kệ, lửa ở dưới, không có số °C chung cho gốm.
- **Bộ thử** · kiln, paint3d, measure.

### V15

**Kính soi và lát cắt 3D** · [Prompt V15](PROMPTS-3D-V2.md#v15)

- **Phạm vi** · Xử lý `fired → inspect → done`. Dựng một mẫu cắt nhỏ có thân, màu nếu có và men trong, gắn đúng màu theo dữ liệu sau tẩy. Dùng cùng renderer, khôi phục viewport sau khi vẽ. Ghi rõ hình phóng đại, không theo tỉ lệ. Chú giải vẫn là chữ.
- **Đọc trước** · `lens.js`, `paint-scene.js`, `main.js`, `index.html`.
- **Đạt khi** · Soi tự động và thủ công vào nét, chỗ tẩy, nền trơn. Chậu hoàn toàn trơn nếu dùng hình minh họa phải ghi Mẫu. Qua bàn phím, tải lại, mất WebGL2 vẫn giải thích đúng. Chỉ đến done mới lưu. Kiểm tra mốc 1:15 của bài ngắn.
- **Bộ thử** · paint3d, kiln, garden3d, play.

### V16

**Nhà máy và phễu định lượng** · [Prompt V16](PROMPTS-3D-V2.md#v16)

- **Phạm vi** · Xử lý `ratio → crushed → mixed`. Dựng khung công nghiệp, phễu, máng và phần nghiền thấy được. Áp dụng góc cao nếu đã duyệt. Khối lượng hiển thị và lượng trong hai phễu đi cùng nhau. Tách hạt thô, hạt nghiền và phối liệu.
- **Đọc trước** · `factory-scene.js`, `factory.js`, `cement.js`, `cement-draft.js`.
- **Đạt khi** · Thử 76/77/80/83/84% đá vôi theo dung sai hiện có, kéo và bấm. Hai phần bù nhau. Khoảng 80/20 là nguyên liệu thô. Không đưa cát hoặc sỏi trộn bê tông vào phễu này.
- **Bộ thử** · cement3d, play.

### V17

**Trống quay, clinker và làm nguội** · [Prompt V17](PROMPTS-3D-V2.md#v17)

- **Phạm vi** · Xử lý `rotary → clinker → cooled`. Thân trống có thành, vòng truyền và con lăn, vùng cắt nhìn thấy phối liệu. Đưa hạt clinker qua miệng ra băng tải, hạ sắc nóng sau khi bật khí. Gom lưới hạt lặp.
- **Đọc trước** · `factory-scene.js`, `cement-models.js`, `cement.js`.
- **Đạt khi** · Thử công suất thấp, đủ, quá cao. Góc nghiêng nhìn được trục quay, hạt rơi tới đúng băng, không xuyên gờ. Giữ khoảng 1.450 °C ở lò. Không cho đóng bao sau khi nguội. Đo nhịp quay.
- **Bộ thử** · cement3d, measure.

### V18

**Thạch cao, nghiền mịn và silo** · [Prompt V18](PROMPTS-3D-V2.md#v18)

- **Phạm vi** · Xử lý `gypsum → powder → silo → bag`. Cho thấy phần thạch cao vào clinker nguội, hai thứ cùng đi qua máy nghiền. Dùng mức bột trong silo và bao có nếp gấp để giải thích đóng gói.
- **Đọc trước** · `factory-scene.js`, `factory.js`, `cement.js`.
- **Đạt khi** · Không thể bỏ qua thạch cao. Trước nghiền còn hạt, sau nghiền là bột. Bao đi tới bàn trộn giữ đúng diện mạo. Thử tải lại ở từng điểm chuyển. Không gợi ý đây là vữa.
- **Bộ thử** · cement3d, casting3d.

### V19

**Bàn trộn và quyết định thêm sỏi** · [Prompt V19](PROMPTS-3D-V2.md#v19)

- **Phạm vi** · Xử lý `use → mortar → concrete`. Cho thấy độ sâu khay, dòng nước và rãnh mà lưỡi bay để lại trên mặt vữa. Sỏi nằm một phần trong hỗn hợp sau khi chọn. Giữ đường sửa tại chỗ nếu trả lời sai.
- **Đọc trước** · `casting-scene.js`, `casting.js`, `cement.js`.
- **Đạt khi** · Thử đổi thứ tự thêm nguyên liệu, trả lời sai rồi đúng, tải lại và thao tác bằng nút. Vữa có xi măng, nước, cát. Chỉ có bê tông trong bài sau khi thêm sỏi. Thử mốc 1:45 của bài ngắn.
- **Bộ thử** · casting3d, play.

### V20

**Đổ khuôn và tháo bệ** · [Prompt V20](PROMPTS-3D-V2.md#v20)

- **Phạm vi** · Từ `concrete` tới `poured → curing → hard → base → saved`. Dòng đổ xuất phát từ mép khay. Mặt dâng trong khuôn, nhám dần sau tua nhanh. Mở thành khuôn để lộ đúng mẫu V04. Giữ thời điểm lưu.
- **Đọc trước** · `casting-scene.js`, `casting.js`, `cement.js`, `models.js`.
- **Đạt khi** · Kéo hoặc bấm, hủy, tạm dừng khi đóng rắn, tải lại giữa nhịp và thử đúc mới khi có bệ cũ. Không lưu trước xác nhận. So mặt và vân bệ tại khuôn, trên bậu, trong PNG.
- **Bộ thử** · casting3d, garden3d, measure.

### V21

**Góc xanh, ôn tập và bưu thiếp** · [Prompt V21](PROMPTS-3D-V2.md#v21)

- **Phạm vi** · Dùng bộ ba của học sinh, trạng thái Mẫu hoặc Bạn làm và ba câu ôn. Chỉnh góc chụp riêng 4:5, chữ ký và khoảng thở. Ảnh chụp lấy cảnh thật, khôi phục camera và render target sau khi xuất.
- **Đọc trước** · `garden.js`, `sill.js`, `garden.css`, `art.js`.
- **Đạt khi** · Giải mã PNG 1080 × 1350. So hai dáng, vị trí mực, vệt tẩy và tên tiếng Việt trống, dài, ký tự đặc biệt. Làm lại riêng một món, hai món còn lại giữ nguyên. Thử phục hồi bằng 2D và chặn lưu trữ.
- **Bộ thử** · garden3d, sill, play, release.

### V22

**Sổ tay và màn hình giáo viên** · [Prompt V22](PROMPTS-3D-V2.md#v22)

- **Phạm vi** · Thống nhất cách trình bày công thức, tiêu đề, sổ theo bước, lời dẫn và nút trình chiếu. Giữ mẫu tách khỏi học sinh. Không đổi trật tự bài học, số mốc hay tự chạy khi đang mở sổ.
- **Đọc trước** · `handbook.js`, `show.js`, `timer.js`, `lesson.css`, `index.html`.
- **Đạt khi** · Kiểm tra đủ 16 mốc bản 6 phút, 6 mốc bản 3 phút, nhảy trước sau, dừng thủ công, đổi bài và thoát. So bốn khóa trước sau, thử QR hợp lệ và bản không QR. Chữ nhìn rõ ở 1366 và 1920.
- **Bộ thử** · play, qr, release.

### V23

**Đo tải, tốc độ và phục hồi** · [Prompt V23](PROMPTS-3D-V2.md#v23)

- **Phạm vi** · Chỉ tối ưu điểm nghẽn có số đo. Bổ sung đo texture ngoài map, bộ đệm, số lần vẽ và độ trễ nếu thiếu. Hạ chi phí lúc chuyển động trước, phục hồi ảnh tĩnh sau khi thả. Thử đổi bước liên tục và mất WebGL2.
- **Đọc trước** · `scene.js`, các cảnh chậm đo được, `tests/measure.py`, `tests/final.py`.
- **Đạt khi** · Báo bảng cùng máy trước sau, tải nén, p95, trạng thái đứng yên, tab ẩn và vòng 0/5/10. Nếu tăng liên tục thì tìm nguyên nhân và kéo dài tới 30 vòng. Ép lỗi vẽ sau khi cảnh đã nạp. Không đánh đổi ảnh hoặc nét.
- **Bộ thử** · measure, final, play, kiln, garden3d.

### V24

**Diễn tập và bàn giao bản phát hành** · [Prompt V24](PROMPTS-3D-V2.md#v24)

- **Phạm vi** · Đóng băng thay đổi hình thức. Kiểm tra toàn tuyến, sửa lỗi chặn, so ảnh với mẫu đã duyệt, đối chiếu Bài 5, diễn tập 3 và 6 phút bằng ZIP. Xác minh Pages theo quy trình hiện có, không đổi thiết lập công khai.
- **Đọc trước** · `README.md`, `docs/STATUS.md`, `build.py`, `tests/release.py`, `.github/workflows/pages.yml`.
- **Đạt khi** · Kiểm đủ ma trận mục 5. Bàn giao ZIP, cách mở ngoại tuyến, lệnh thử lại, SHA, trạng thái website thực tế và giới hạn thiết bị. Nếu chỉ đổi tài liệu thì đối chiếu lần deploy mã gần nhất. Kết thúc ở V24.
- **Bộ thử** · play, sill, glass3d, clay3d, paint3d, kiln, cement3d, casting3d, garden3d, final, measure, qr, release.

## 5. Tiêu chí bàn giao mỗi phiên

### Trước khi sửa

1. Đọc [agents.md](../agents.md), phần đầu [STATUS](STATUS.md), quyết định duyệt và đúng mã V. Nếu có lời duyệt mới thì ghi lại trước khi triển khai. Phiên cũ dở thì lấy lỗi và phép thử tái hiện làm điểm xuất phát. Kiểm tra Git, lấy phiên bản mới nhất khi có thể, giữ công việc đã có.
2. Dựng bản hiện tại, chụp cùng dữ liệu và góc chụp để so sau sửa. Giữ nháp `tests/phase1.json`, `phase2.json`, `phase3.json`, thêm tình huống của phase nếu cần. Dùng tên giả khi xuất ảnh thử.
3. Xem ba mẫu cùng [bố cục](mau-3d/Bo-cuc.webp) và các nguồn repo yêu cầu. Đọc [Bài 5](reference/Bai-5.txt) khi thay chữ hoặc mô tả hiện tượng. Các hình tham khảo chỉ ở ngoài gói web.

### Cách chạy

Từ gốc repo. Lệnh máy chủ dùng cho xem tay. Các bài thử tự chạy máy chủ riêng. Nếu Chromium ở nơi khác thì thay đường dẫn. Dùng Python với Playwright và thư viện ghi trong [README](../README.md). Luôn build trước khi thử.

```sh
python3 build.py
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
# Địa chỉ xem tay http://127.0.0.1:4173/Pottery/
```

Áp dụng danh sách bộ thử trong từng mã V. Mỗi tên tương ứng một lệnh như dưới. `play.py` bao gồm `lesson.py`, `journey.py`, `glass.py` và `cement.py`. Chạy trực tiếp bốn tệp hỗ trợ không thay thế được `play.py`.

```sh
# Ví dụ V01
python3 -u tests/sill.py --chromium /usr/bin/chromium
python3 -u tests/garden3d.py --chromium /usr/bin/chromium --photos ../V01-anh
python3 -u tests/measure.py --chromium /usr/bin/chromium

# Đủ hành vi, hồi quy từng xưởng và QR ở V24
for suite in play sill glass3d clay3d paint3d kiln cement3d casting3d garden3d qr
do
  python3 -u "tests/$suite.py" --chromium /usr/bin/chromium || break
done
# Đối chiếu cả hai đường hiển thị khi danh sách có final
python3 -u tests/final.py --chromium /usr/bin/chromium --photos ../kiem-3d
python3 -u tests/final.py --chromium /usr/bin/chromium --flat --photos ../kiem-2d

# Kiểm tra gói và hành trình học sinh khi danh sách có release
python3 -u tests/release.py --chromium /usr/bin/chromium
# Thêm hai lệnh này ở V22 và V24
python3 -u tests/release.py --chromium /usr/bin/chromium --minutes 3
python3 -u tests/release.py --chromium /usr/bin/chromium --minutes 6
```

Nếu vòng lặp dừng, sửa và chạy lại từ bộ lỗi tới hết. V24 chạy thêm `measure.py`. Bộ hiện hữu là điểm khởi đầu. Bổ sung ca kiểm tra riêng cho phần thay đổi. Bài thử dựa vào điểm ảnh cũ phải chuyển sang kiểm chứng nằm đúng vật, đúng màu, vùng tẩy và lớp che khi đổi camera. Giữ nguyên mục tiêu kiểm thử khi đổi cách đo.

### Ma trận đạt

| Phạm vi | Phải xác minh |
|---|---|
| Mỗi phase sửa cảnh | Ảnh trước/sau cùng nháp ở 390 × 844 và 1366 × 768, kiểm tra 320 × 568. Có góc khác nhìn thấy mặt khuất hợp lý, trạng thái chưa thao tác và đã làm. Xem bằng mắt. Kiểm tra bước trước, bước sau và mốc lớp học tương ứng |
| Tương tác | Chạm, chuột, phím, nút thay kéo hoặc giữ. Nút ≥ 48 × 48 CSS px. Thử thả ngoài, mất focus, phóng chữ, giảm chuyển động, im lặng, quay lại và mở sổ giữa thao tác. Không dựa riêng vào màu |
| Trạng thái | Tải lại giữa bước, chặn lưu, nháp lỗi cục bộ, làm lại một món mà giữ hai món khác. Vào rồi thoát trình chiếu không sửa bài học sinh. Chỉ phát âm sau cử chỉ. Không yêu cầu micro, tài khoản hoặc gửi dữ liệu |
| Dự phòng | Chặn WebGL2, chặn mô-đun, mất ngữ cảnh và lỗi vẽ sau khung đầu trên cảnh thay đổi. Dùng tiếp cùng thao tác, không mất tiến độ hoặc tự hoàn tất bước. Khôi phục ảnh qua đường 2D |
| V06, V23, V24 | 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768, 1920 × 1080. Cỡ chữ 100/125/150/200%. Ở 100% vừa chiều cao. Khi chữ lớn cho cuộn phần đọc, không tràn ngang. Kiểm tra 11 mốc sẵn có và bổ sung mốc mới chưa được bao phủ |
| V22 và V24 | Bản 3 phút có mở bài, thổi, vẽ, soi, thêm sỏi, góc xanh ở giây 0/15/50/75/105/140. Bản 6 phút đủ 16 mốc, mở góc xanh khoảng giây 310. Dừng, mở sổ, quay lại và thoát mẫu. Kiểm tra QR chỉ khi URL học sinh đã được xác minh |
| V24 | Từ ZIP ở đường dẫn gốc và `/Pottery/`, chặn mạng ngoài, đi từ mở bài đến PNG có tên và nét đã tẩy. Đối chiếu bản đang phát hành, ghi rõ phép thử nào chỉ ở máy ảo, thiết bị thật hoặc người dùng thật |

### Hiệu năng và xử lý khi chậm

Mốc lịch sử ở Phase 10 của [STATUS](STATUS.md) đo Chromium headless SwiftShader. Mở bài khoảng **247.245 byte gzip** ước tính. Nhịp kéo dáng trên màn dọc khoảng **21,6 lượt/s**, chỉnh gió **38,2**, lò quay **25,5**, trộn và đúc **27,7**. Đây là nhịp gọi lại của trình duyệt trong phiên cũ. Cần đo lại cùng máy, cùng cỡ, cùng DPR, cùng dữ liệu và cùng chế độ chuyển động trước khi kết luận bản mới nhanh hay chậm hơn.

- Mục tiêu mở đầu ≤ 1,5 MB nén, ghi riêng chi phí lần đầu vào từng xưởng. Không tải cả ba xưởng ngay từ đầu. Phân biệt kích thước tệp, ZIP và gzip từng tài nguyên. Bản HTML duyệt không thuộc ngân sách tải web.
- Hướng tới thấy phản hồi đầu trong 100 ms khi cảnh sẵn sàng, tối thiểu 30 khung/giây khi thao tác trên máy mục tiêu, 60 khi vẽ. Ghi trung vị và p95, GPU và trình duyệt. Nếu chỉ đo thời gian xử lý JS hoặc nhịp gọi lại, ghi đúng đại lượng. Không suy ra tốc độ thiết bị thật từ SwiftShader.
- Đo khung đứng yên và tab ẩn, số canvas, lần gọi vẽ, tam giác, geometry, texture, bộ đệm, listener và heap qua lượt 0/5/10 sau làm nóng. Nếu còn tăng, tìm phần không được giải phóng và thử 30 lượt. Không đặt kết luận “không rò rỉ” chỉ dựa trên một chỉ số.
- Khi chậm, kiểm tra vẽ thừa và cấp phát trong vòng khung. Sau đó gộp vật lặp, tắt bóng phụ, giảm hạt, giới hạn DPR trong lúc chuyển động. Khi dừng trả lại nét. Giữ rõ nét vẽ, vị trí chạm và chữ. Hiệu ứng gây lỗi có thể tháo riêng, quay lại cách dựng cũ cho đúng cảnh và ghi lý do.

### Kiến thức không được thay đổi vì hình ảnh

- Khoảng 75% SiO₂ mô tả thành phần thủy tinh thường. Nung phối liệu ở 1.500–1.800 °C. Hạ về khoảng 700–1.200 °C để có độ nhớt tạo hình. Thủy tinh vô định hình không có nhiệt độ nóng chảy xác định. Giữ hai phản ứng trong `glass-draft.js`. Phản ứng kali chỉ ở mẻ có K₂CO₃.
- Vẽ trên thân khô, phủ men thủy tinh mỏng, nung và để nguội trước khi soi. 1.200 °C chỉ dành cho ví dụ sứ Bát Tràng. Không tự điền bảng nhiệt độ trống, đặt tên làng chưa nêu hoặc suy công thức men từ màu. Nêu rõ mô phỏng, không hướng dẫn vận hành lò thật.
- Khoảng 80% đá vôi và 20% đất sét là phối liệu thô. Lò quay khoảng 1.450 °C. Clinker cần làm nguội bằng khí nén rồi nghiền với thạch cao. Phân biệt xi măng, vữa và bê tông. Ghi tua nhanh khi đóng rắn. Khung cảnh công nghiệp khác với xưởng thủ công.

### Mẫu ghi cuối phiên

```text
Vxx · Tên việc · Đạt / Đang làm
Mẫu đã duyệt và ngoại lệ
Mã gốc, thay đổi thực tế, ảnh cùng góc trước và sau
Lệnh đã chạy, thiết bị, kết quả, ngân sách tải, lỗi còn lại
Nháp cũ, đường 2D, kiểm tra bước trước sau và trình chiếu
Trạng thái Git, phát hành, cách thử lại
Mã tiếp theo hoặc lỗi phải sửa trước khi tiếp tục
```

Cập nhật [STATUS](STATUS.md), README khi cách dùng hoặc lệnh thay đổi và [prompt](PROMPTS-3D-V2.md) nếu thực tế khác kế hoạch. Theo quy trình Git trong `agents.md`. Thay đổi `app/**`, `build.py` hoặc workflow trên main có thể tự phát hành ngay ở từng phiên. Mỗi phase phải để lại một bản chơi trọn được. Nếu đang lỗi, giữ việc dở cục bộ và sửa trước khi đẩy phần ảnh hưởng web. Nếu đã phát hành có lỗi, ưu tiên bản sửa giới hạn theo cảnh, không ghi đè lịch sử. Sau V24 bàn giao kết quả thực tế và dừng.
