# Xưởng Silicate 3D · MEGAPLAN

> **Vòng nâng cấp V01–V24** · Xem [megaplan thế hệ 2](MEGAPLAN-3D-V2.md), [ba mẫu duyệt](mau-3d/Bo-cuc.webp) và [prompt mới](PROMPTS-3D-V2.md). Phần dưới lưu lại 10 phase đời đầu.

**Trạng thái** · Đã hoàn tất cả 10 phase. Xem [kết quả và giới hạn](STATUS.md#lộ-trình-3d), [cách chơi và đứng lớp](../README.md).

[Prompt phiên mới](PROMPTS-3D.md) · [Tiến độ](STATUS.md) · [Bài học](reference/Bai-5.txt) · [Bản 2D đã phát hành](../README.md)

## 1. Một lượt chơi sẽ như thế nào?

**“Lớp mình cần một lọ hoa, một chậu cây và một chiếc bệ đặt bên cửa sổ.”** Trên bàn có ba mẫu để xem. Chạm vào chậu, xoay nhẹ để nhìn họa tiết, chọn **Làm chậu**. Mở lại khi có nháp sẽ thấy **Tiếp tục tráng men**. Khi lưu, chậu vừa làm thay đúng chỗ của mẫu. Bức ảnh cuối buổi có nét cọ của chính học sinh.

Mượn cách dùng quen thuộc ở app gọi món. Nhìn thấy món sẽ làm, chọn vật liệu trong khay, điều chỉnh lượng hoặc mức, xem ngay tác động, xác nhận khi ưng ý. Phiếu yêu cầu chỉ là một dòng về thứ lớp cần. Bỏ giá, tiền, giỏ hàng, sao thưởng, điểm số, chuỗi ngày, nhân vật dẫn chuyện và đồng hồ phạt.

**Thứ tự học** · 01 Thủy tinh → 02 Gốm → 03 Xi măng → Góc xanh. Có thể ghé thẳng từng xưởng. Thứ tự làm phần mềm bắt đầu ở lò gốm để kiểm chứng cả hình khối, thao tác, chữ và tốc độ trên cùng một màn.

| Vật cần làm | Quyết định của học sinh | Chi tiết phải nhìn thấy | Câu hỏi sau thao tác |
|---|---|---|---|
| Lọ hoa | Chọn phối liệu, điều chỉnh nhiệt, tự thổi thân lọ | Bọt khí nổi lên, thủy tinh dẻo và thân lọ nở theo hơi | Vì sao phải hạ nhiệt trước khi thổi? |
| Chậu cây | Chọn dáng, vẽ, phủ men, thêm củi và chỉnh gió | Hoa văn ôm mặt cong, ánh lửa thay đổi, sau khi nguội thấy độ bóng | Thủy tinh nằm ở đâu trên chậu? |
| Bệ bê tông | Chỉnh hai khay, vận hành lò, phân biệt vữa và bê tông | Hạt clinker, bột mịn, sỏi trộn trong vữa, mặt bệ đã cứng | Còn thiếu gì khi mới có vữa? |

**Mốc lớp học** · Bản 6 phút dành 0:00–0:30 cho mở bài, 0:30–1:50 cho lọ, 1:50–3:40 cho chậu, 3:40–5:10 cho bệ và 5:10–6:00 cho góc xanh. Bản 3 phút giữ đường tắt thổi lọ → đóng sen → soi men → thêm sỏi → nhận tranh. Học sinh tự chơi không có hạn giờ.

## 2. Những gì phải đổi trên bản hiện tại

Đã đối chiếu mã tại `baaad16`, chạy bản build dưới `/Pottery/` và xem ảnh Chromium ở 390 × 844, thêm màn nung ở 1366 × 768. Hai ảnh PNG gốc trong [reference](reference/) chỉ gợi ý vật liệu và không khí.

| Điều thấy trên bản chạy | Quyết định cho bản 3D | Phép thử |
|---|---|---|
| Trong `app/main.js`, bước `firing` tự qua sau 2 giây, sớm hơn khi giảm chuyển động. Nút lớn nhất là “Bỏ qua”. | Nhiên liệu và gió quyết định lửa. Người chơi chủ động chốt khi đủ nhiệt. | Để yên ở đầu bước thì chậu chưa nung xong. Đổi gió làm đổi cả cảnh lẫn khả năng bấm. |
| Nền `kiln.svg` ghép cùng cảnh bàn vẽ. Ở màn rộng, lò đứng giữa lọ, lá và cọ. | Dựng buồng lò, bệ kê, củi, cửa gió và tường xưởng trong cùng không gian. Hậu cảnh chỉ còn đồ phục vụ bước này. | Hai góc nhìn cho thấy độ sâu, che khuất đúng, củi nằm dưới kệ nung. |
| Nunito 900, viền tối, bóng nổi, mảng quệt sau tiêu đề và khay đều cùng độ nhấn. | Chữ có phân cấp, một nền sáng ổn định, một nút đặc. Nhường vùng sáng nhất của cảnh cho vật liệu đang đổi. | Thu nhỏ ảnh vẫn nhận ra vật chính và nút cần bấm. Không cần đọc hết lời dẫn. |
| Khay cát, soda, đá vôi lặp lại công thức trên cối và nhãn dưới. | Mỗi nguyên liệu có một nhãn tên và công thức. Chọn xong thấy nguyên liệu vào đúng cối. | Tắt tiếng vẫn biết đã chọn gì, còn thiếu gì, có thể sửa ở đâu. |
| Trên máy tính bố cục chủ yếu nới nền quanh một cột hẹp. | Màn rộng dùng cảnh bên trái, thao tác bên phải. Trình chiếu có vùng lời dẫn riêng. | Không phóng to nút theo chiều rộng. Không đặt chữ đè lên chậu hoặc lửa. |

## 3. Quy chuẩn hình ảnh và thao tác

### Không gian và mô hình

- **Toàn bộ cảnh chơi chính là 3D thời gian thực** trên thiết bị hỗ trợ. Bao gồm trang đầu, phòng, bàn, nguyên liệu, công cụ, máy, ba sản phẩm và góc xanh. Hình học có mặt khuất, chiều dày, điểm tiếp xúc và ánh sáng thống nhất. Không dùng nền ảnh phẳng gắn điểm bấm, hiệu ứng nghiêng CSS hay phóng SVG để thay cho mô hình.
- **Phong cách xưởng thủ công thu nhỏ.** Bề mặt gỗ mờ, gạch đất nung có cạnh vát nhẹ, kim loại sẫm, sứ ngà, thủy tinh trong hơi xanh. Ánh ngày từ một bên. Ánh lò chỉ hắt lên mặt gần lửa. Dùng bóng tiếp xúc mềm. Tránh nhựa bóng đồng loạt, nền nhiều vật trang trí, hào quang, đốm sáng và hiệu ứng ăn mừng.
- Camera nhìn chếch nhẹ, ngắm đúng nơi thao tác, không tự quay liên tục. Có thể nghiêng quanh vật trong khoảng nhỏ khi xem. Khóa góc khi vẽ, kéo cần hoặc chỉnh lượng. Tôn trọng giảm chuyển động. Mỗi chuyển cảnh phải giúp thấy một thay đổi cụ thể.
- Chữ, nút, biểu tượng, công thức, sổ tay và chú giải mặt cắt dùng HTML/CSS hoặc SVG để giữ độ nét, đọc màn hình và phóng chữ. Canvas 2D dùng cho nét cọ, texture tự vẽ và ghép ảnh. Mọi mô hình dựng mới bằng mã hoặc tài sản gốc có quyền sử dụng. Không dùng ảnh AI trong web, kể cả làm texture. Không tái tạo asset của trò chơi khác.

### Bố cục đề xuất

| Khối | Điện thoại dọc | Máy tính và máy chiếu |
|---|---|---|
| Thanh trên | Quay lại, “02 Gốm” mở chọn xưởng, sổ tay và âm thanh. Một hàng gọn, không bốn viên thuốc | Tên xưởng và hành động phụ trên cùng hàng. Giữ phần lời dẫn ở chế độ trình chiếu |
| Cảnh | Ở 390 × 844, thử khoảng 55–65% chiều cao cho vật thể và thao tác trực tiếp. Không che miệng lò bằng chữ | Ở 1366 × 768, khoảng hai phần ba bề rộng cho cảnh, bảng thao tác cỡ 320–380 px. Điều chỉnh theo không gian thật |
| Vùng tay cái | Một mặt phẳng sáng sát đáy. Tiêu đề ngắn, hiện trạng, một điều chỉnh, một nút chính. Chỉ mở công cụ phụ khi cần | Cùng thứ tự đọc và tên nút trên cột phải. Ưu tiên cảnh và nút còn dùng được khi thêm lời dẫn |
| Màn thấp hoặc chữ lớn | Giảm vật phụ, thu khoảng đệm. Chuyển hai cột khi xoay ngang. Cuộn phần đọc khi cần, giữ vùng thao tác rõ | Không khóa khung giả điện thoại. Không giấu hành động để giữ đúng tỉ lệ |

**Chữ và màu thử nghiệm** · Dùng system-ui có tiếng Việt hoặc phông cục bộ có giấy phép. Nội dung 16 px / 400–500, nhãn 14 px / 500, tiêu đề 22–26 px / 650–700, nút 16–18 px / 600. Nền giấy sáng `#F7F6F1`, chữ than `#202B29`, nút xanh trầm `#16584B`, màu đất và hổ phách nằm trong cảnh. Bo góc 10–14 px cho nút, viền mảnh khi cần. Không bóng gương trên nút, không chữ viền, không nhãn trùng nghĩa. Kiểm lại tương phản từng trạng thái.

**Quy tắc thao tác** · Chạm vật hoặc bấm nút cùng phát một hành động. Một thao tác làm thay đổi một thứ thấy được ngay. Nút chính mang động từ cụ thể. Khi chưa làm được, nói điều cần đổi ngay bên cạnh. Ví dụ “Lửa còn yếu. Mở thêm cửa gió.” Tất cả vùng chạm ≥ 48 × 48 CSS px. Có focus, bàn phím, cách bấm thay kéo hoặc giữ, chữ thay màu và âm thanh. Không bắt đọc hướng dẫn trước khi thử.

## 4. Phase 1 · Lò nung gốm có thể điều khiển

**Phạm vi** · Trong xưởng 02 hiện hữu, giữ `preview → firing → fired → inspect → done`. Chỉ thay trải nghiệm ở `firing` và các nối tiếp tối thiểu. Đi từ chậu vừa vẽ qua lò về đúng kính lúp và luồng lưu cũ. Không viết lại cả app, không mở một trò chơi song song. Cách thử nhanh trên dữ liệu mẫu là **Trình chiếu → 2:50 · Tráng men và nung → Phủ tự động → Nung chậu**.

![Gợi ý hình khối lò vòm ở mức gió vừa, chậu ở tầng trên, buồng đốt và cửa gió bên dưới](reference/Lo-gom-3D.webp)

*Ảnh định hướng dựng bằng Blender cho kế hoạch. Xem vị trí các tầng, độ dày gạch, ánh lửa, tay gạt và khoảng trống quanh chậu. Mẫu hoa xanh chỉ minh họa bề mặt cong. Trong web phải dựng hình học thời gian thực và lấy nét vẽ của học sinh. Không đưa ảnh này vào ứng dụng, texture hoặc gói phát hành.*

### 1A · Đo và giữ bản đang chạy

- Đọc [hướng dẫn repo](../agents.md), [tiến độ](STATUS.md), [Bài 5](reference/Bai-5.txt). Chạy build, lưu ảnh trước sửa ở điện thoại và màn rộng. Tạo một chậu tròn và một chậu loe, gồm dấu sen, nét gần biên và vệt tẩy. Ghi nhận bản nháp và thành phẩm cũ. Dùng thêm `tests/phase1.json`, `phase2.json`, `phase3.json`.
- Xác định nơi thay đổi trong `app/main.js` gồm `steps`, `render`, `schedule`, `advance`, `go`, `pause`, `resume`, `useSample`. Gỡ việc tự hoàn thành khi vừa vào lò và nhánh bấm tắt sang `fired`. Giữ bộ hẹn giờ làm khô đất.
- Kiểm tra lại lỗi sẵn có trong `tests/release.py` ở `conditions()` ghi trong [STATUS](STATUS.md). Nếu còn, cho điều kiện chờ khóa hành trình tồn tại trước khi đọc `.path`. Vẫn phải kiểm tra đúng đường dẫn và báo lỗi khi quá hạn. Trong `unpack()`, cho phép chính xác tệp giấy phép Three.js mới, giữ các kiểm tra loại tệp và ZIP cũ.

### 1B · Dựng cảnh có chiều sâu và đúng chậu

- Đề xuất Three.js bản ES module cố định, đóng gói cục bộ với giấy phép MIT và các module nó nhập. Dùng đường dẫn tương đối. Cập nhật danh sách tệp cùng thư mục con trong `build.py`. Chỉ tải khi cần, có thể bắt đầu lúc xem thử men. Không để thiếu WebGL2 hay lỗi tải mô-đun làm hỏng màn mở bài.
- Tạo một cảnh 3D có thân lò gạch vòm, mặt cắt để nhìn vào, tầng đặt chậu, buồng đốt bên dưới, đống củi bên cạnh và tay gạt gió. Có chiều sâu lòng lò, bóng tiếp xúc và gỗ có mặt cắt. Lửa nằm trong buồng đốt, phản chiếu có kiểm soát lên gạch và men. Không đặt chậu trên bàn xoay gỗ khi nung.
- Dựng chậu bằng biên dạng xoay có miệng, thành trong, chân, hai dáng `tapered` và `round`. Dùng `replay(ctx, shape, actions)` từ `app/drawing.js` để tạo texture trong suốt từ thao tác thật. Ánh xạ mặt trước bằng vị trí ngang theo bề rộng từng lát ở độ cao tương ứng, tham chiếu `contour` và `scaleAt` trong `app/pot.js`. Đặt đường nối ra sau. Không trải phẳng toàn bộ bản vẽ cũ qua 360°, không lặp sen ở mặt sau, không sửa tọa độ 0–4000. Tẩy chỉ xóa màu. Chậu trơn phải trơn.
- Tận dụng một canvas WebGL riêng. Giữ `#paint` hiện có cho bút và kính lúp. Ẩn các lớp cũ khi cảnh mới sẵn sàng. So ảnh chính diện và nghiêng nhẹ để kiểm tra vật thể thật, miệng, biên, phản sáng và họa tiết.

### 1C · Vòng thao tác 8–15 giây

Đây là mô phỏng định tính, có tua nhanh. Khoảng thời gian là mục tiêu trải nghiệm, không phải thông số nung. Không đặt số °C cho chậu chung. Lò củi minh họa một cách cấp nhiệt. Không gắn lò vòm này với nghề nung lộ thiên Bàu Trúc hay mọi quy trình gốm.

| Trạng thái | Việc học sinh làm | Cảnh và lời phản hồi | Điều kiện đi tiếp |
|---|---|---|---|
| Chờ củi | Chạm thanh củi hoặc **Thêm củi** | Một thanh trượt vào buồng đốt, đống củi vơi, lửa bén. Chưa có củi thì gió không tự sinh nhiệt | Một lần thêm đủ cho lượt mô phỏng. Không cộng dồn khi chạm đúp |
| Lửa yếu | Dùng **+** ở “Cửa gió” hoặc gạt tay gió sang mức vừa | Tay gạt dịch, ngọn lửa đổi chiều cao, vùng sáng lan dần. “Lửa còn yếu. Mở thêm cửa gió.” | Hiển thị ba mức Nhỏ, Vừa, Lớn. Nút trừ và cộng có tên “Giảm gió”, “Tăng gió” |
| Đủ nhiệt | Giữ mức vừa tới khi chỉ báo ổn định, bấm **Giữ nhiệt** | Thước nhiệt vào vùng thích hợp, hiện “Đủ nhiệt”. Củi và gió đã tác động lên cùng một mô hình trạng thái | Nút chỉ có hiệu lực sau khi đạt vùng phù hợp. Có thể thử tăng gió tiếp trước khi chốt |
| Lửa quá mạnh | Bấm **−** để trở về Vừa | Lửa cao hơn, “Lửa quá mạnh. Khép bớt cửa gió.” Rời vùng đúng thì khóa giữ nhiệt ngay | Sửa tại chỗ, không làm vỡ chậu, không trừ điểm. Đi ngang vùng đúng lúc tăng nhanh chưa đủ điều kiện |
| Đã chốt | Quan sát hai nhịp **Đang nung** rồi **Đang nguội · Tua nhanh** | Khóa điều chỉnh, lửa dịu, màu chậu trở lại tự nhiên. Không lấy chậu ra khi còn đỏ lửa | Sau hai nhịp, về `fired` đúng một lần. Giảm chuyển động rút ngắn hai nhịp, vẫn cần quyết định của học sinh |
| Soi chậu | Kéo kính hoặc **Soi tự động**, sau đó **Lưu cho góc xanh** | Thấy lại đúng họa tiết. Câu chốt “Men gốm là lớp thủy tinh mỏng phủ trên thân gốm.” | Đến `done` mới thay thành phẩm cũ. Không ghi kết quả mới chỉ vì đã vào lò |

Nút chính ở đáy đổi từ **Thêm củi** sang **Giữ nhiệt**. Khi cần chỉnh gió, làm rõ nút cộng/trừ khả dụng và đặt lời nhắc sát hàng gió. Nút đang khóa không được thu hút hơn thao tác làm bước tiếp. Thử trên màn 320 px. Phải thấy chậu, lửa, chỉ báo có chữ và điều khiển mà không kéo trang ở cỡ chữ mặc định.

### 1D · Nối dữ liệu và tình huống gián đoạn

- Một nguồn dữ liệu cho trạng thái lò, cửa gió, có củi, nhiệt tương đối, nhịp đã chốt. Vẽ, chữ và khả năng bấm đều đọc từ nguồn này. Tách quy tắc chuyển bước khỏi WebGL để thử được bằng dữ liệu. Không suy ra kết quả từ màu pixel hay số khung hình.
- Giữ nguyên các tên bước bên ngoài để `app/show.js`, sổ tay và đường dẫn nhận diện được. Bổ sung trạng thái con tùy chọn, kiểm tra khi đọc trong `app/draft.js`. Nháp v1/v2 không có trạng thái lò vẫn mở được. Nháp đang `firing` cũ hoặc phần lò sai chỉ khởi tạo lại lò, giữ nét và phần hợp lệ. Lưu ở mốc thao tác. Khi tải lại, phục hồi mốc hợp lệ gần nhất, không cộng thời gian rời tab.
- Mở sổ, chọn xưởng, ẩn tab hoặc tạm dừng trình chiếu phải ngưng cả thời gian và cảnh. Đóng sổ tiếp tục đúng nhịp, tôn trọng dừng thủ công. Lùi về xem men giữ nguyên chậu, lần nung mới bắt đầu ở chờ củi. Hủy tải trễ, timer và sự kiện của cảnh cũ khi rời. Tách mẫu của giáo viên khỏi nháp học sinh kể cả khi đang nung dở.
- Nếu WebGL2 không dùng được, mất ngữ cảnh hoặc tải 3D lỗi, dùng lớp 2D sẵn có với cùng nút và quy tắc lò. Có báo ngắn gọn, không bắt tải lại hay tự chốt. Không vẽ hai cảnh đồng thời.
- `tests/play.py`, `journey.py`, `lesson.py`, `release.py` đang có ca bấm `#next` theo số lần hoặc chờ tự qua. Chuyển sang thao tác theo tên và đợi trạng thái thật. Giữ các khẳng định về nét, nháp, tạm dừng và ảnh. Trong bản 6 phút, bài cũ vào lò ở giây 191 và soi ở 195. Đưa thao tác vào lò sớm hơn trong đoạn 170–195, chẳng hạn giây 178, để kịp thêm củi, chỉnh gió và chốt. Bản 3 phút vẫn nhảy thẳng tới soi trên mẫu.

### 1E · Điều kiện kết thúc Phase 1

- [x] Có ảnh trước/sau 390 × 844 và 1366 × 768, ảnh 320 × 568, góc nghiêng, lửa yếu, đủ nhiệt, lửa mạnh và chậu sau nguội. Nhìn rõ mô hình 3D thật trên ít nhất một trình duyệt. Chỉ có ảnh đường dự phòng thì chưa đạt.
- [x] Thử hai đường thêm củi, tăng quá rồi giảm, dừng trước khi chốt, chạm đúp, quay lại, phím, chạm, chuột. Để yên quá hai giây hoặc bật giảm chuyển động không tự vượt điều kiện.
- [x] Kiểm tra hai dáng, chậu trơn, dấu, tẩy, nét sát biên, nháp cũ, reload, bộ nhớ bị chặn, mở sổ và ẩn tab khi giữ nhiệt, chuyển sang mẫu và quay lại, lỗi WebGL. Đi được đến lưu chậu, sang xi măng và xuất PNG cũ.
- [x] Kiểm tra build thường, ZIP và đường dẫn con. Chạy hồi quy và diễn tập phần chịu ảnh hưởng. Đo tải thêm, độ mượt khi đổi gió và tài nguyên sau nhiều lượt. Ghi trình duyệt, kiểu GPU nếu biết và giới hạn. Không gọi kết quả headless là thử điện thoại thật.
- [ ] Người mới có thể phát hiện **Thêm củi**, biết khi nào nên giảm gió và thấy chậu mình vẽ mà không có đoạn hướng dẫn dài. Nếu chưa thử với người dùng, ghi là tiêu chí cần xác nhận.

**Chốt hướng sau Phase 1** · Chỉ nhân rộng khi lò có chiều sâu rõ, chạm thay đổi cảnh, giao diện dễ đọc và vẫn qua hành trình thật. Nếu một trong các phần này hỏng, phiên kế tiếp sửa Phase 1 trước.

## 5. Các phase tiếp theo

Mỗi phase làm trọn một việc có thể dùng và kiểm tra ngay trong hành trình. Các mục A, B, C là thứ tự thực hiện trong cùng phase. Nếu còn dở, tiếp tục phase đó ở phiên sau. Không thay các cảnh chưa đến lượt bằng ô trống.

### Phase 2 · Trang đầu và cách chọn việc

- **2A · Khung ứng dụng.** Dùng kết quả Phase 1 để thống nhất kiểu chữ, màu, thanh trên, vùng thao tác, cách mở sổ và chọn xưởng. Gỡ dần nền quệt, bóng nút, viền dày. Giữ chức năng của nút cũ ở cảnh chưa chuyển.
- **2B · Bậu cửa sổ 3D.** Dựng bố cục mở bài gồm lọ, chậu, bệ và ánh cửa sổ. Dùng lại chậu Phase 1. Tạo hình cơ sở của lọ theo `air` và bệ theo `pattern`, để Phase 3 và 7 dùng tiếp. Hiện mẫu khi thiếu sản phẩm. Một nút **Vào xưởng** hoặc **Chơi tiếp**. Câu hỏi về lớp thủy tinh chưa lộ đáp án.
- **2C · Chọn xưởng.** Chạm vào món trên bậu hoặc mở danh sách gọn. Mỗi dòng có tên và trạng thái “Mẫu”, “Đang làm” hay “Đã lưu”. Nếu có thành phẩm kèm nháp mới, nói rõ đang giữ món cũ. Đổi món có thể quay lại. Bắt đầu lại cần xác nhận riêng.

**Đạt khi** · Người dùng vào từ đầu trong một lần bấm, mở đúng nháp từ URL hoặc trang đầu, chọn từng xưởng bằng bàn phím. Trang chủ không tính món mẫu là đã làm. Không tải trước cả ba nhà xưởng.

### Phase 3 · Thủy tinh từ khay nguyên liệu đến lọ hoa

- **3A · Lấy mẻ.** Chạm khay cát trắng SiO₂, soda Na₂CO₃, đá vôi CaCO₃ hoặc dùng nút tương ứng. Thấy vật liệu vào cối riêng. Cho bỏ chọn trước khi nghiền. Nghiền riêng rồi nghiêng cối để trộn, có nút thay cử chỉ.
- **3B · Nấu và ủ.** Chỉnh công suất lò, thấy hỗn hợp đồng nhất dần, bọt CO₂ nổi. Mốc nung phối liệu 1.500–1.800 °C. Chạm bọt để xem hai phản ứng của mẻ. Hạ nhiệt xuống khoảng 700–1.200 °C trước khi tạo hình. Dải hiện tại cùng nhãn “Còn quá nóng” hay “Có thể tạo hình” phải đọc được.
- **3C · Thổi.** Giữ rồi thả hoặc bấm tự thổi hai dáng. Cổ nối ống, thân và phản sáng biến đổi theo lượng hơi. Xoay xem, thổi lại, hoàn thiện lọ rồi cắm hoa. Lưu `air` như cũ. Tận dụng hình lọ ở trang đầu.

**Đạt khi** · Hai nhịp thổi tạo hai dáng khác nhau sau tải lại. Hủy chạm không kẹt. Nhiệt nung và nhiệt tạo hình có vai trò riêng. Không lẫn khoảng sản xuất với một nhiệt độ nóng chảy xác định. Chuyển sang gốm giữ mọi sản phẩm.

### Phase 4 · Xưởng đất và bàn xoay

- **4A · Làm đất.** Nghiêng ca để thêm nước hoặc bấm. Ấn nhào để khối đất biến dạng, bề mặt mịn dần. Chạm nhặt từng hạt sạn đang nhìn thấy, có nút tương đương.
- **4B · Tạo hình.** Đặt lên bàn xoay. Kéo theo chiều ngang để chuyển dần giữa hai biên dạng rồi chốt Tròn hoặc Loe. Vành, lòng chậu và chân xoay đồng trục. Chỉ lưu hai dáng đang hỗ trợ để đảm bảo đọc được nháp cũ.
- **4C · Khô và sửa dáng.** Chuyển đất sang thân mộc khô trước khi vẽ. Tua nhanh có nhãn. Nếu quay lại đổi dáng, cho thấy nét cũ theo hình mới. Không biến đổi và ghi đè dãy tọa độ gốc.

**Đạt khi** · Thử cả hai dáng, chuyển qua lại, quay lại từ màn vẽ, tải lại và xoay máy. Từ đất ướt có thể đi trọn tới lò 3D ngay cả khi màn vẽ vẫn đang dùng bản cũ.

### Phase 5 · Vẽ trực tiếp trên mặt cong, phủ và soi men

- **5A · Ánh xạ đầu bút.** Dùng tia từ điểm chạm đến bề mặt chậu và phép đổi ngược về hệ tọa độ tranh. Giữ vùng vẽ chính diện tương thích với tranh cũ. Tách **Vẽ** và **Xoay xem** để tránh nhầm cử chỉ. Khi vẽ, camera đứng yên. Ngắt nét ở vùng cấm, miệng và mép khuất. Chưa cần vẽ vòng quanh 360° để có chậu 3D.
- **5B · Bộ dụng cụ.** Bốn màu, hai cỡ cọ, tẩy, hoàn tác, dấu sen, lá, sóng. Giữ khay chính ngắn. Chọn dấu rồi chạm đặt hoặc dùng phím. Chỉ cập nhật texture khi nét thay đổi.
- **5C · Men và kính.** Vuốt hay bấm phủ tự động. Vệt sáng đi theo vùng đã phủ. Cho sửa rồi chuyển đúng mô hình sang lò Phase 1. Sau nguội, soi chỗ chạm để thấy lớp men trong, họa tiết dưới men, thân gốm. Dùng sơ đồ mặt cắt có nhãn minh họa. Chậu trơn chỉ có hoa văn mẫu trong kính và ghi rõ đó là mẫu.

**Đạt khi** · Một dấu sen và một nét tẩy xuất hiện đúng vị trí khi vẽ, đổi dáng, nghiêng xem, nung, soi, lưu và mở lại. Kiểm tra ở hai mật độ điểm ảnh và khi bị mất con trỏ. Thử vẽ bằng bàn phím. Không để tẩy làm thủng thân.

### Phase 6 · Dây chuyền sản xuất xi măng

- **6A · Định lượng.** Kéo hoặc dùng nút chỉnh lượng ở hai phễu. Mực nguyên liệu thay đổi đối ứng, tổng 100%. Mốc nguyên liệu thô khoảng 80% đá vôi và 20% đất sét, giữ độ dung sai thao tác cũ. Hạt nhỏ đi khi nghiền, sau đó mới phối trộn.
- **6B · Lò quay.** Khởi động trống quay, chỉnh công suất đến khoảng 1.450 °C. Cho thấy phối liệu di chuyển dọc lò và hạt clinker ra băng chuyền. Dùng điều khiển công nghiệp, không có nút thêm củi. Dừng ở câu **Đóng bao được chưa?**
- **6C · Hoàn thiện.** Bật khí làm nguội, thêm thạch cao, nghiền mịn, chuyển vào silo rồi đóng bao. Thấy rõ sự khác nhau giữa hạt và bột. Đưa bao đã chốt sang bàn trộn.

**Đạt khi** · Không có đường từ clinker nóng tới đóng bao trực tiếp. Tải lại giữa các bước, thử mốc nhanh và phím. Giữ sản phẩm hai xưởng trước. Màn 320 px vẫn phân biệt được công đoạn.

### Phase 7 · Từ vữa đến bệ bê tông

- **7A · Nhận bao xi măng.** Chuyển hẳn từ nhà máy sang bàn sử dụng. Chọn xi măng, nước, cát rồi khuấy hoặc bấm trộn. Vật liệu rời chuyển thành vữa sệt. Không tự đặt tỉ lệ ngoài nguồn.
- **7B · Thử quyết định.** Hỏi cần thêm gì. Chọn thêm nước thì cho thấy vẫn thiếu cốt liệu thô và được thử lại. Chọn sỏi hoặc đá nhỏ thì thấy hạt xen trong hỗn hợp. Không lộ đáp án bằng màu nút từ đầu.
- **7C · Đúc.** Nghiêng khay hoặc **Đổ khuôn**, thấy mực bê tông dâng. Ghi “Tua nhanh quá trình đông kết và cứng dần”. Tháo khuôn và lưu bệ. Dùng lại mẫu vân cố định, đặt đáy đúng mặt bàn.

**Đạt khi** · Đi cả nhánh thử sai lẫn đúng. Không giải thích đóng rắn là phơi khô nước. Thử tạm dừng, tải lại lúc đúc, làm lại bệ, kiểm tra lọ và chậu còn nguyên.

### Phase 8 · Góc xanh và bưu thiếp

- **8A · Ghép cảnh.** Dùng chung mô hình trang đầu và ba xưởng. Đặt lọ hoa, chậu cây lên bệ đúng kích thước, không xuyên mặt bàn. Thấy đúng dáng và họa tiết đã chốt. Xoay xem có giới hạn, quay được về góc đẹp để chụp.
- **8B · Ôn bài.** Chạm lọ, chậu hoặc bệ hay bấm tên. Hỏi lần lượt về nhiệt độ nóng chảy xác định, lớp men và cốt liệu thô. Trả lời sai có gợi ý tại chỗ. Phân biệt “Mẫu” và “Bạn làm”, cho quay lại xưởng tương ứng.
- **8C · Xuất ảnh.** Render cảnh vào đích riêng, ghép chữ sau khi phông tải xong. Xuất PNG 1080 × 1350, tên tự chọn tối đa 40 ký tự, không lẫn UI. Mở ảnh nếu tải bị chặn. Đường dự phòng dựng ảnh cục bộ từ cùng dữ liệu.

**Đạt khi** · Mở chính PNG với tên trống, tiếng Việt dài và ký tự đặc biệt. So chân bệ, dáng lọ, vị trí sen, vết tẩy và nhãn mẫu. Khi đổi một món, hai món còn lại không đổi. Không dùng so khớp từng byte trên các GPU khác nhau làm tiêu chí duy nhất.

### Phase 9 · Sổ tay và chế độ đứng lớp

- **9A · Sổ tay.** Giữ 10 mục hiện có. Ưu tiên sự kiện vừa nhìn thấy, một câu chốt, cho mở sâu công thức. Dùng mô hình hoặc sơ đồ khi nó giải thích rõ hơn chữ. Dừng cảnh nền và trả focus khi đóng.
- **9B · Trình chiếu.** Giữ 16 mốc bản 6 phút và 6 mốc bản 3 phút. Nút nhảy bước, lùi, tiến, tạm dừng, hiện câu chốt, thoát về học sinh. Mở mẫu đúng giai đoạn, không ghi vào dữ liệu thật. Kiểm tra khoảng nói ở mọi tương tác mới.
- **9C · Đứng xa.** Thử lần lượt 1366 × 768 và 1920 × 1080. Chữ, công thức và hướng dẫn vẫn đọc được. QR chỉ xuất hiện đúng màn mở bài tại địa chỉ đã xác minh.

**Đạt khi** · Đi hết hai lộ trình bằng phím và kiểm tra thao tác tay. Ngắt trong lò, đang thổi và đang đúc. Sau khi trở về, bốn khóa học sinh, nháp và sản phẩm đúng như trước. Sổ không che điều khiển sau khi đóng.

### Phase 10 · Kiểm thử tổng thể, tối ưu và phát hành

- **10A · Kiểm tra hình.** Chụp trang đầu, khay phối liệu, lọ, chậu đang vẽ, lò, mặt cắt, clinker, trộn vữa và góc xanh ở điện thoại và màn rộng. Loại cảnh 2D còn sót trên đường 3D chính. Rà dấu tiếng Việt, tương phản, vật thể lơ lửng, ánh sáng và kích thước nút.
- **10B · Hiệu năng và phục hồi.** Chạy ma trận dưới đây. So số liệu cùng máy trước/sau tối ưu. Dọn tài nguyên GPU, dừng vòng vẽ khi ẩn, thử máy yếu và đường dự phòng. Diễn tập đúng thời gian 6 phút và 3 phút.
- **10C · Bàn giao.** Cập nhật README vận hành lớp, hướng dẫn nhanh và giới hạn. Thử ZIP giải nén qua HTTP không Internet, kiểm tra tài nguyên, giấy phép, URL con, QR và bản Pages sau phát hành theo quyền repo. Có đường quay lại bản ổn định bằng commit đảo thay đổi nếu cần.

**Đạt khi** · Chơi liên tục từ đầu đến PNG trên bản build thật, qua cả ba xưởng 3D, trình chiếu và đường dự phòng. Không lỗi chặn bài. Nêu rõ hạng mục chưa có máy thật để thử.

## 6. Các quyết định kỹ thuật xuyên suốt

| Phần | Giữ lại | Thay đổi tăng dần |
|---|---|---|
| Định tuyến | `app/entry.js`, `#thuy-tinh`, `#gom`, `#xi-mang`, `#goc-xanh` | Giữ liên kết, nút lùi và điểm vào lớp. Mỗi lần chỉ gắn một cảnh hoạt động |
| Mô phỏng | Các bước bên ngoài trong `glass.js`, `main.js`, `cement.js` | Quyết định của người chơi cập nhật dữ liệu trước. Cảnh, nút và phản hồi cùng đọc kết quả. Chỉ tách phần dùng chung khi có nhu cầu thật |
| Hình ảnh | JS mô-đun, HTML/CSS, `drawing.js` và dữ liệu sản phẩm | Three.js cục bộ, hình học tự dựng, một renderer chia sẻ khi có nhiều cảnh. Tải từng xưởng theo nhu cầu. Giải phóng geometry, material, texture, render target và listener khi hết dùng |
| Nháp | `silicate.glass`, `silicate.pottery`, `silicate.cement`, `silicate.journey` | Đọc được phiên cũ. Chỉ lưu dữ liệu cần để dựng lại. Không lưu mesh, ảnh toàn màn hình hoặc cập nhật mỗi khung. Chặn ghi thì báo và tiếp tục trong tab |
| Sản phẩm | `{air, finished}`, `{shape, actions, glazed, fired}`, `{cast, pattern}` | Chỉ thay lúc xác nhận. Chia sẻ cách dựng giữa xưởng, trang đầu, góc xanh, xuất ảnh. Không gửi tên, mẫu vẽ hay tiến độ ra ngoài |
| Bài giảng | `show.js`, `timer.js`, `handbook.js`, mẫu ở bộ nhớ riêng | Mỗi phase giữ luồng trình chiếu còn dùng được. Không đợi đến Phase 9 mới sửa mốc đã hỏng |
| Phát hành | Python, máy chủ tĩnh, `build.py`, GitHub Pages và ZIP | Danh sách cho phép rõ từng tệp, đường dẫn tương đối, không CDN lúc chơi. Không đưa docs, ảnh tham khảo, test, log hoặc thư mục phụ thuộc vào gói |

**Ngân sách thử nghiệm** · Mục tiêu tải mở đầu ≤ 1,5 MB sau nén. Đo riêng dung lượng vào xưởng lần đầu. Mục tiêu thao tác phản hồi trong 100 ms khi cảnh đã sẵn sàng, duy trì ít nhất 30 khung/giây khi thao tác trên máy mục tiêu, hướng tới 60 khi vẽ. Đo thời gian khung p95 và cảnh chậm, mô tả máy thật hay giả lập. Đây là mục tiêu. Xem số đo trong STATUS theo từng cấu hình. Ưu tiên giới hạn DPR, hạ bóng, giảm hạt và tắt hiệu ứng đắt trước khi giảm độ rõ của vật chính. Cảnh đứng yên không cần vẽ liên tục.

**So sánh** · [Nhật ký bản 2D](STATUS.md#phase-7) có số đo lịch sử. Không suy ra hiệu năng 3D từ chỉ số cũ. Thử vào ra 10 lượt cùng đường đi, theo dõi số canvas, bộ lắng nghe, geometry, texture và heap sau khởi động. Rà tình trạng tăng liên tục và khôi phục khi mất WebGL.

### Các giới hạn của bài học

- [Bài 5](reference/Bai-5.txt) là nguồn chính. Thủy tinh vô định hình mềm dần khi nóng, không có nhiệt độ nóng chảy xác định. Khoảng 75% SiO₂ mô tả thành phần thủy tinh thường, không dùng để chấm lượng cát.
- Với mẻ có soda và đá vôi, hiện **CaCO₃ + SiO₂ → CaSiO₃ + CO₂↑** và **Na₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂↑**. Chỉ hiện phương trình kali khi xét mẻ có K₂CO₃.
- Vẽ dưới men trên thân đã khô. Không suy từ màu bút ra công thức men. Bảng nhiệt độ nung gốm trong nguồn còn trống. Khoảng 1.200 °C chỉ ở ví dụ sứ Bát Tràng. Mức gió trong trò chơi là quy ước mô phỏng, không đưa ra hướng dẫn vận hành lò thật.
- Khoảng 80/20 dành cho nguyên liệu thô sản xuất xi măng. Clinker phải làm nguội và nghiền với thạch cao. Phân biệt bột xi măng, vữa, bê tông và quá trình đóng rắn. Không trộn nhầm nhiệt độ lò giữa các xưởng.

## 7. Kiểm thử và bàn giao giữa các phiên

Từ gốc repo, kiểm tra lệnh trong README và thực tế môi trường. Dùng đường dẫn Chromium đang có. Chạy phần liên quan sau mỗi thay đổi, hồi quy trước khi bàn giao. Bộ lệnh hiện có gồm

```sh
python3 build.py
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
# Mở http://127.0.0.1:4173/Pottery/ rồi chạy kiểm thử ở terminal khác
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/kiln.py --chromium /usr/bin/chromium
python3 -u tests/sill.py --chromium /usr/bin/chromium
python3 -u tests/glass3d.py --chromium /usr/bin/chromium
python3 -u tests/clay3d.py --chromium /usr/bin/chromium
python3 -u tests/paint3d.py --chromium /usr/bin/chromium
python3 -u tests/cement3d.py --chromium /usr/bin/chromium
python3 -u tests/casting3d.py --chromium /usr/bin/chromium
python3 -u tests/garden3d.py --chromium /usr/bin/chromium
python3 -u tests/final.py --chromium /usr/bin/chromium --photos ../anh-3d
python3 -u tests/final.py --chromium /usr/bin/chromium --flat --photos ../anh-2d
python3 -u tests/release.py --chromium /usr/bin/chromium
python3 -u tests/release.py --chromium /usr/bin/chromium --minutes 6
python3 -u tests/release.py --chromium /usr/bin/chromium --minutes 3
python3 tests/measure.py --chromium /usr/bin/chromium
python3 tests/qr.py --chromium /usr/bin/chromium
```

Thêm `--webkit` cho `tests/play.py` khi môi trường hỗ trợ. Cần Pillow để so ảnh góc xanh. Xem [thư viện kiểm tra QR](../README.md#kiểm-thử). Chạy riêng phép đo 3D trên máy rảnh, rồi so thời gian khung, tải, đổi mốc và tài nguyên sau 10 vòng.

| Nhóm | Kiểm tra bắt buộc trên phần bị ảnh hưởng |
|---|---|
| Hình và chạm | 320 × 568, 360 × 800, 390 × 844, 430 × 932, ngang 568 × 320 và 844 × 390. Đổi hướng, DPR cao, chữ 125–200%, không tràn ngang |
| Trình chiếu | 1366 × 768, 1920 × 1080, hai lộ trình. Dừng, mở sổ, nhảy mốc và quay về. Giữ phím mũi tên của thanh trượt, bút và ô tên |
| Nhập liệu | Chuột, cảm ứng mô phỏng, bàn phím, giữ rồi thả ngoài, hai ngón, hủy con trỏ, chạm đúp. Mất focus và ẩn tab. Không phụ thuộc âm thanh |
| Tương thích | Nháp cũ, trống, hỏng từng phần, bị chặn lưu, hết dung lượng, thay một món, tải lại giữa bước, mất WebGL, thiếu mô-đun |
| Gói web | Chạy tại `/Pottery/` và ZIP giải nén. Chặn mạng ngoài. Không lỗi HTTP, console hoặc tài nguyên. QR học sinh đúng URL, không xuất QR khi chạy local |
| Dùng thử | Nếu có học sinh mới, quan sát họ bấm gì đầu tiên, chỗ cần nhắc, có nhận ra vật mình làm không, có giải thích được hiện tượng không. Ghi số người thật. Không coi Playwright là đánh giá người dùng |

**Mỗi phiên để lại** · Ảnh trước/sau, cách thử nhanh, lệnh và kết quả thật, điều còn hạn chế, SHA và tình trạng phát hành. Cập nhật [STATUS](STATUS.md), [prompt](PROMPTS-3D.md) và README nếu đổi cách chạy. Chỉ chuyển phase khi đạt tiêu chí. Nếu còn dở, in prompt tiếp tục đúng phase đó.

**Lưu ý khi đưa lên main** · [GitHub Actions](../.github/workflows/pages.yml) đang tự đăng nội dung build nếu thay `app/**`, `build.py` hoặc chính workflow trên main. Kiểm thử trước khi đẩy. Thay đổi riêng tài liệu kế hoạch không kích hoạt lần phát hành web. Không sửa quyền repo hay cấu hình hosting trong dự án này.
