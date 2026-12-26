# Tiến độ Xưởng Silicate

## Thế hệ 2 · Đã duyệt phương án D

**Đã hoàn thành [V24 · Diễn tập và bàn giao bản phát hành](#v24--diễn-tập-và-bàn-giao-bản-phát-hành--đạt).** Lộ trình [V01–V24](MEGAPLAN-3D-V2.md) kết thúc tại đây. [Mở trang học sinh](https://ngvietkhang.github.io/Pottery/) · [Dùng ZIP trên máy chiếu](../README.md#dùng-zip-trên-máy-chiếu-kể-cả-khi-mất-internet).

**Quyết định của chủ web** · “phối cả 3 đi”. Dùng một hướng mỹ thuật thống nhất như phương án D đã trình bày.

- [A · Nắng qua chớp](mau-3d/A.webp) cho trang chủ, xưởng gốm, Góc xanh, ánh sáng phòng và toàn bộ chữ, màu, nút theo [bố cục A](mau-3d/Bo-cuc.webp).
- [B · Xưởng mái ngói](mau-3d/B.webp) cho góc nhìn cao theo đường vật liệu tại xưởng xi măng. Giữ vật liệu công nghiệp và giao diện A.
- [C · Phòng mẫu](mau-3d/C.webp) cho cách bắt sáng trên thủy tinh. Giữ màu kính xanh rêu và không gian sáng của A, không chuyển cả trang sang nền tối.

**Bàn giao** · Quyết định đã có hiệu lực cho toàn bộ 24 phiên. V01 chỉ chỉnh cách nhìn và ánh sáng trên bậu dùng chung. V02 mới sửa chất liệu lọ. Lò gốm từng là Phase 1 của lộ trình cũ, nay được nâng cấp ở V14. Giữ các quy định bài học, dữ liệu, kiểm thử và Git trong `agents.md`.

**Kiểm tra sau khi chốt D** · Đã đối chiếu 24 prompt trong bản đọc HTML với Markdown, kiểm tra liên kết và thứ tự bàn giao V01–V24. Thử chọn phiên, sao chép V01 và xem bố cục ở 320 × 568, 390 × 844, 1366 × 768 trên Chromium headless qua HTTP cục bộ. Phiên chốt chỉ sửa tài liệu.

### V24 · Diễn tập và bàn giao bản phát hành · Đạt

**Phạm vi** · Lấy `origin/main` tại [671e24d](https://github.com/NgVietKhang/Pottery/commit/671e24dad8da74cbb74b6dabfeb41b920f7d8811) và tạo nhánh `main` từ đó. Nhánh `work` ban đầu sạch và được giữ nguyên. Đóng băng giao diện, không đổi `app/`, `build.py`, workflow hay thiết lập công khai. Trước V24, `release.py` chỉ phục vụ ZIP tại `/Pottery/`. Nay lệnh thử học sinh chạy thêm tại `/` đúng cách mở trên máy chiếu, mỗi lượt có máy chủ và phiên trình duyệt riêng. Giữ nguyên kịch bản diễn tập.

**Bàn giao** · [Trang học sinh](https://ngvietkhang.github.io/Pottery/) · [Cách dùng ngoại tuyến](../README.md#dùng-zip-trên-máy-chiếu-kể-cả-khi-mất-internet) · [Lời dẫn](../README.md#lời-dẫn-diễn-tập). Giao riêng `Pottery.zip` mặc định, 398.512 byte, SHA-256 `8fcf5a578009c33300bd01ab715e60793fbe8034338f86ceae0a5de85ce01883`. Giải nén được 65 tệp, 1.245.354 byte, trùng từng byte với bản dựng, gồm giấy phép Three.js và Nunito. Không có QR, ảnh duyệt, bài thử hoặc tài liệu trong gói.

Từ thư mục chứa `Pottery/index.html`, chạy `python3 -m http.server 4173 --bind 127.0.0.1 --directory Pottery` (Windows dùng `py -3` thay `python3`). Giữ cửa sổ lệnh mở, vào [máy cục bộ](http://127.0.0.1:4173/) và chọn **Trình chiếu**. Chuẩn bị sẵn Python 3.10 trở lên. Không dùng `file://`. Chỉ máy đang chạy lệnh vào được địa chỉ này.

**Diễn tập** · Playwright điều khiển Chromium theo thời gian thực tại `/Pottery/` từ ZIP đã giải nén. Chặn các yêu cầu ngoài đường dẫn cục bộ. Mỗi lượt hiện câu chốt, thao tác trực tiếp trên cảnh, ôn ba câu, nhập tên thử, tải PNG 1080 × 1350 và thoát mẫu. Đo từ lúc trang nhận thao tác bắt đầu, sai số cho phép dưới 3 giây mỗi mốc. Hai lượt chạy nối tiếp, một số bộ hồi quy chạy nền ở mức ưu tiên thấp.

| ZIP | Mốc đã kiểm tra (giây kế hoạch) | Vào Góc xanh | Kết thúc |
|---|---|---:|---:|
| 3 phút · 1366 × 768 | 0 / 15 / 50 / 75 / 105 / 140 | 140,46 s | 180,18 s |
| 6 phút · 1920 × 1080 | 0 / 30 / 50 / 70 / 85 / 110 / 130 / 150 / 170 / 195 / 220 / 235 / 255 / 275 / 290 / 310 | 310,63 s | 360,02 s |

Mốc 105 s của bài ngắn mở câu hỏi về vữa. Thử thêm nước ở giây 115 rồi bấm thêm sỏi ở giây 126. Đồng hồ trên giao diện cập nhật theo nhịp nên lúc bấm có thể còn hiện giây liền trước. Các thời gian trên dùng đồng hồ đơn điệu của bài thử.

**Ma trận mục 5** · `final` từ ZIP kiểm 43 mốc gồm mở bài, 10 bước thủy tinh, 13 bước gốm, 18 bước xi măng và Góc xanh, cùng màn chơi tiếp, danh sách xưởng và xác nhận đặt lại. Mỗi đường WebGL2 và 2D có đủ 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768, 1920 × 1080 ở 100/125/150/200%. Vừa chiều cao mặc định, không tràn ngang khi tăng chữ, nút trong phép đo đạt 48 × 48 CSS px trở lên. Giữ riêng hai mốc tự chuyển làm khô và đóng rắn khi đo với giảm chuyển động. Lượt chơi kiểm tra chúng tự chuyển bình thường.

- `play` chạy riêng cả hai đường. Nạp các nháp `phase1.json`, `phase2.json`, `phase3.json`, kiểm tra nháp bị lỗi một phần, tải lại giữa bước, thử chặn lưu, hết dung lượng, làm lại chậu mà giữ lọ và bệ. Thử chuột, chạm mô phỏng, phím, nút thay kéo và giữ, thả ngoài, mất focus, xoay máy, mở sổ và quay lại. Dùng P/C, lùi, tiến, dừng, mở sổ, quay lại và thoát bài mẫu ở hai cỡ trình chiếu. Bốn khóa học sinh giữ nguyên.
- `release` chạy đủ bốn tổ hợp của hai đường dẫn và hai cách vẽ. Mỗi lượt bắt đầu bằng ba món mẫu, đi qua 01 → 02 → 03 → Góc xanh, có nét san hô, tẩy, sen và sóng. Không có lỗi console hay yêu cầu ngoài. Web Audio im lặng lúc đầu, chỉ mở khi bật, đóng khi tắt hoặc mở sổ, vẫn chơi khi chặn API.
- Ép lỗi vẽ sau khung đầu và mất ngữ cảnh độc lập trên bậu, thủy tinh, đất, vẽ, lò, dây chuyền và bàn đúc. Giữ dữ liệu, tiếp tục đúng bước qua 2D, tải được PNG. Các bộ từng xưởng còn chặn mô-đun và WebGL2 từ đầu. Không cần tài khoản hoặc micro.

**Bài 5** · So [văn bản được cung cấp](reference/Bai-5.txt) với sổ, lời dẫn, các bước và công thức hiển thị. Khoảng 75% SiO₂ là thành phần thủy tinh thường. Nung phối liệu 1.500–1.800 °C, hạ về khoảng 700–1.200 °C để tạo hình. Thủy tinh vô định hình không có nhiệt độ nóng chảy xác định. Mẻ chơi dùng hai phản ứng của đá vôi và soda với SiO₂. Phản ứng kali chỉ xuất hiện ở mục đọc thêm có điều kiện K₂CO₃. Vẽ trên thân khô, phủ lớp men thủy tinh mỏng, nung, nguội rồi soi. Khoảng 1.200 °C riêng cho ví dụ sứ Bát Tràng. Giữ trống bảng nhiệt độ thiếu nguồn. Khoảng 80/20 dành cho nguyên liệu thô. Lò quay khoảng 1.450 °C, clinker làm nguội bằng khí nén rồi nghiền với thạch cao. Tách riêng bột xi măng, vữa và bê tông có thêm cốt liệu thô. Có nhãn tua nhanh khi đóng rắn.

**Đối chiếu phương án D** · Giao ngoài Git `V24-doi-chieu.png` và `V24-anh.zip`. Giải nén và mở `V24/index.html` để chọn mốc và cỡ ảnh. Ở 320 × 568, 390 × 844, 1366 × 768, DPR 1, giảm chuyển động, cả 138 cặp ảnh từ hai lượt `final` trước và sau khi mở rộng kiểm thử đều trùng từng điểm ảnh RGB. Chụp bổ sung 8 góc khác ở mỗi cỡ trên hai bản sao ZIP, thêm 24 cặp trùng RGB. Có 138 ảnh 2D để tra riêng. Đã xem ảnh gồm trạng thái mẫu và dữ liệu từ các nháp thử. Hai gói cùng SHA-256.

- **A** · Nền ngà, nút lam, chớp xanh, nắng từ trái và bóng chân ở bậu. Khi thay mẫu bằng bài học sinh, nét sen và đường lam đi theo chậu từ bàn vẽ qua lò, kính soi đến Góc xanh. Ở 320 px vẫn thấy miệng chậu, khe gió và nút chính.
- **A + C** · Qua vai lọ xanh còn thấy cành và đường nước. Vệt phản sáng đổi vị trí theo góc. Ở 22% và 92% hơi, `glass3d` đo vị trí tương đối theo bề ngang lần lượt 0,251 → 0,128 và 0,218 → 0,110.
- **A + B** · Góc cao thấy lòng phễu, miệng trống và băng tải, theo được hạt qua làm nguội, nghiền và silo. Góc cận cho thấy lòng khay và khuôn. Sau tháo khuôn giữ vân bệ trên bậu và ảnh.
- **PNG** · Kiểm tra bổ sung từ ZIP tại cả hai đường dẫn. Cùng bài và tên giả “Nắng tháng năm · Lớp 12”, ảnh ở hai đường dẫn trùng trong từng chế độ. So với bản sao chỉ bỏ thao tác tẩy, vùng đổi màu trên nét san hô ở x = 660–691, y = 843–861 trong 3D và x = 682–717, y = 822–845 trong 2D (độ lệch sáng trên 20/255). So với ảnh trống tên, khác biệt chỉ nằm ở chân ảnh. `garden3d` kiểm tra riêng điểm tẩy chiếu từ lưới của cả hai dáng, đổi góc, lỗi đọc ảnh và phục hồi 2D.

**Tải và tốc độ** · Chạy riêng `measure` với Chromium 156.0.8078.79, ANGLE Mesa llvmpipe LLVM 19.1.7 trên máy ảo AMD EPYC 9V74. Từ mở trang đến canvas và phông 1.920,2 ms, một mẫu qua localhost. Mở bài 29 tệp, 933.419 byte, ước tính 258.826 byte khi gzip từng tệp, dưới 1.500.000. Không tải trước ba xưởng. Vào 01, 02, 03 và bàn trộn lần lượt thêm 20.500, 26.073, 29.425 và 16.218 byte gzip. Mở thẳng nháp vẽ 282.444 byte gzip, sang lò thêm 6.937.

| Thao tác | rAF/s | Khoảng rAF trung vị / p95 (ms) | Xử lý JS trung vị / p95 (ms) |
|---|---:|---:|---:|
| 390 × 844 · thổi | 58,8 | 16,70/16,80 | 8,00/9,89 |
| 1366 × 768 · thổi | 58,6 | 16,70/16,80 | 12,80/13,25 |
| 390 × 844 · kéo dáng | 48,1 | 16,70/33,40 | 0,10/0,20 |
| 1366 × 768 · kéo dáng | 42,5 | 16,70/33,40 | 0,10/0,21 |
| 390 × 844 · gió | 56,9 | 16,70/16,80 | 2,35/4,05 |
| 1366 × 768 · gió | 49,7 | 16,70/49,91 | 2,40/3,99 |
| 390 × 844 · lò quay | 49,1 | 16,70/33,32 | 0,30/0,56 |
| 1366 × 768 · lò quay | 50,1 | 16,70/33,30 | 0,40/0,50 |
| 390 × 844 · trộn đến tháo khuôn | 46,9 | 16,70/33,40 | 0,55/3,49 |
| 1366 × 768 · trộn đến tháo khuôn | 46,6 | 16,70/33,40 | 0,60/2,33 |
| 390 × 844 · vẽ | 59,0 | 16,70/16,70 | 0,90/1,10 |

rAF đếm nhịp gọi lại của trình duyệt. Từ thao tác tới khi gửi xong lệnh vẽ, trung vị/p95 là 4,20/5,21 ms cho bút, 18,85/27,64 ms cho chỉnh lò quay màn dọc và 20,70/23,79 ms trên màn rộng. Đổi mốc trình chiếu từ thổi → vẽ → phễu → Góc xanh qua 40 lần đo mất 283,4/383,2 ms tới lượt gọi lại sau khi có canvas mới. Đây là lúc đổi cảnh. Mục tiêu 100 ms áp dụng cho phản hồi khi cảnh đã sẵn sàng. Chưa đo thời điểm màn hình vật lý hiện điểm ảnh.

**Vòng đời** · Lò và phễu đứng yên, ẩn tab mô phỏng khi lửa cháy hoặc clinker rơi đều thêm 0 khung trong 1 giây. Thả phễu trả bộ đệm từ 396 × 531 về 780 × 1046. Các hàng dưới ghi ở cảnh cuối vòng sau làm nóng. Mỗi hàng có 5 canvas trong DOM, 3 framebuffer và 0 renderbuffer. Geometry và texture ở cột thứ ba do Three.js đếm. Cột tiếp theo ghi số tài nguyên WebGL tạo trừ xóa.

| Đường đi | Lệnh / tam giác | Geometry / texture | Buffer / texture / VAO | Listener | Heap JS sau thu gom, MB (0 / 5 / 10 / 20 / 30) |
|---|---:|---:|---:|---:|---|
| Bậu → 01 → 02 → 03 | 82 / 10302 | 64 / 6 | 292 / 10 / 69 | 164 | 6,56 / 7,24 / 7,57 / 8,03 / 7,84 |
| Trình chiếu | 134 / 63612 | 67 / 9 | 285 / 13 / 68 | 174 | 6,87 / 7,53 / 7,87 / 8,28 / 8,09 |
| Bàn xoay → vẽ | 51 / 33888 | 38 / 9 | 156 / 13 / 39 | 131 | 5,44 / 6,05 / 6,28 / 6,44 / 6,72 |
| Lò → men | 51 / 33888 | 38 / 9 | 156 / 13 / 39 | 131 | 6,05 / 6,37 / 6,61 / 6,76 / 7,00 |
| Nhà máy → trộn | 87 / 41424 | 116 / 15 | 483 / 19 / 116 | 87 | 7,41 / 8,39 / 8,69 / 9,01 / 9,43 |

Heap JS tăng qua hai khoảng đầu nên đo đến vòng 30. Số lệnh, tam giác, tài nguyên đồ họa và listener ổn định trong từng hàng. Heap ở bậu và trình chiếu giảm lại sau vòng 20, ở bàn xoay, lò và bàn trộn còn tăng. Kết quả tương tự [phân tích heap V23](#v23--đo-tải-tốc-độ-và-phục-hồi--đạt) trên cùng mã chạy. Chưa tách hết phần tăng do mã V8, bộ đo và dữ liệu ứng dụng. Chưa thể loại trừ mọi rò rỉ.

**Pages** · [Lần phát hành mã gần nhất](https://github.com/NgVietKhang/Pottery/actions/runs/51964928785) thành công tại [47ce648](https://github.com/NgVietKhang/Pottery/commit/47ce6481cdded6ff795517ef8796ecb6af919d38). So với bản dựng riêng theo workflow dùng `qrcode==8.2` và URL đã xác minh. Cả 66 tệp công khai trả HTTP 200, 65 trùng từng byte, `student.svg` trùng sau chuẩn hóa XML. Vào lại Pages ở 390 × 844, chọn đủ ba nguyên liệu. Đọc QR từ ảnh thật của trình duyệt ở 1366 × 768 và 1920 × 1080, mở đúng trang học sinh. Một lượt tải ảnh trên Pages chờ quá 30 giây, chưa rõ nguyên nhân. Hai lượt sau đều tải được PNG có tên, kể cả khi nhập tên ngay lúc mở ảnh. ZIP hoạt động độc lập với mạng. Các thay đổi kiểm thử và tài liệu V24 không kích hoạt deploy.

**Lệnh thử lại** · Từ gốc kho với Playwright, Pillow, `qrcode==8.2` và `zxing-cpp` theo [README](../README.md#kiểm-thử). Trên máy có WebGL2 dùng đường dẫn Chromium tương ứng. Ở máy ảo này, `$mesa` và `$flat` là hai tệp chạy Chromium theo [cách thiết lập V19](#v19--bàn-trộn-và-quyết-định-thêm-sỏi--đạt), lần lượt bật Mesa và thêm `--disable-webgl`. Đoạn dưới tạo hai tệp chạy tạm cho Linux có Chromium và Mesa, đặt các thư mục ảnh ngoài Git.

```sh
python3 build.py
bin=$(mktemp -d)
mesa="$bin/mesa"
flat="$bin/flat"
cat > "$mesa" <<'SH'
#!/bin/sh
export EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=3
exec /usr/bin/chromium --use-gl=angle --use-angle=gl-egl --disable-gpu-compositing --disable-gpu-rasterization --ignore-gpu-blocklist --enable-unsafe-swiftshader "$@"
SH
printf '%s\n' '#!/bin/sh' 'exec /usr/bin/chromium --disable-webgl "$@"' > "$flat"
chmod +x "$mesa" "$flat"
for suite in play sill glass3d clay3d paint3d kiln cement3d casting3d qr
do
  python3 -u "tests/$suite.py" --chromium "$mesa" || break
done
python3 -u tests/garden3d.py --chromium "$mesa" --photos ../V24/anh
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/final.py --chromium "$mesa" --photos ../V24/sau
python3 -u tests/final.py --chromium "$mesa" --flat --photos ../V24/2d
python3 -u tests/release.py --chromium "$mesa"
python3 -u tests/release.py --chromium "$flat"
python3 -u tests/release.py --chromium "$mesa" --minutes 3
python3 -u tests/release.py --chromium "$mesa" --minutes 6
python3 -u tests/measure.py --chromium "$mesa"
sha256sum dist/Pottery.zip
```

**Giới hạn** · Chromium headless trên máy ảo Linux, GPU phần mềm. Chạm, xoay máy và ẩn tab mô phỏng. Đã đọc QR từ điểm ảnh và kiểm tra trạng thái Web Audio. Chưa thử camera điện thoại, loa, thiết bị lớp học, GPU phần cứng, Safari, Firefox hay Wi-Fi đông người. Nên thử ZIP và PNG trên chính máy chiếu trước giờ dạy. Kết thúc ở V24.

### V23 · Đo tải, tốc độ và phục hồi · Đạt

**Mốc gốc** · Nhánh `work` sạch ở V18, giữ nguyên. Tạo `main` từ [cd40522](https://github.com/NgVietKhang/Pottery/commit/cd4052242289a766e75a3e632858c0bb723db05d) sau khi lấy V19–V22. Dựng và lưu riêng bản V22. Chỉ đổi mã chạy ở `app/factory-scene.js`. Giữ nguyên [Bài 5](reference/Bai-5.txt), nháp, lịch trình chiếu, phép tính thời gian, lớp mực 800 × 800, vùng chạm, số hạt và ngân sách điểm ảnh.

**Thử lại** · Vào **03 Xi măng**, kéo phễu rồi thả, bấm **Mốc 80/20 → Nghiền nhỏ → Phối trộn → Khởi động lò quay → + → Nung tạo clinker**. Ẩn tab lúc hạt đang rơi, trở lại rồi đổi góc, làm nguội, thêm thạch cao và nghiền mịn. Thử lại từ mốc **3:55** và **4:15** của bài 6 phút.

**Điểm nghẽn** · Ở khung clinker 1366 × 768 có 100 lệnh vẽ, trong đó 33 lệnh cho 11 con lăn. Giữ đầu xả vàng riêng, gộp các nắp, trục quay cùng loại bằng `InstancedMesh` và cập nhật các trục bằng một ma trận dùng lại. Mười răng mỗi trục nghiền quay cùng nhau trong một lệnh. Lần báo cỡ đầu của `ResizeObserver` từng vẽ lại cả nhà máy dù kích thước chưa đổi. Bỏ lần trùng đó, vẫn vẽ khi đổi cỡ, góc, bước hoặc trạng thái.

| Cùng khung WebGL2, DPR 1 | Lệnh vẽ V22 → V23 | Tam giác V22 → V23 |
|---|---:|---:|
| Phễu 390 × 844 | 118 → 82 | 10.302 → 10.302 |
| Clinker đang rơi 1366 × 768 | 100 → 71 | 16.862 → 16.862 |
| Bật khí 1366 × 768 | 112 → 83 | 15.762 → 15.762 |
| Đang nghiền 1366 × 768 | 92 → 57 | 12.268 → 13.596 |
| Đang nghiền 390 × 844 | 80 → 55 | 10.940 → 13.276 |

Ở góc cận máy nghiền, Three.js loại vật ngoài khung theo cả nhóm nên gửi thêm tam giác ở phần băng bên phải. Không giảm chi tiết mô hình. Ở 1366 × 768 mở trực tiếp clinker hoặc thạch cao với giảm chuyển động, số khung ban đầu từ 2 còn 1. Khi kết thúc chuyển động, bộ đệm clinker trở về 986 × 704 từ 542 × 387. Kéo phễu 390 × 844, DPR 3, bộ đệm 396 × 531 trở về 780 × 1046 khi thả. Mô phỏng thổi chậm, thả ở 53% hơi, từ 410 × 293 về 983 × 702 ở 1366 × 768.

**Đối chiếu D** · Giao riêng `V23-doi-chieu.jpg` (trên V22, dưới V23) và `V23.zip` (giải nén, mở `V23/index.html`). Đã giải mã 504 lượt ảnh qua HTTP cục bộ. 183 cặp WebGL2 gồm 43 mốc, màn chơi tiếp và hai hộp thoại, 5 góc khác, 2 khung thổi và 8 khung dây chuyền ở mỗi cỡ 320 × 568, 390 × 844, 1366 × 768. Cùng dữ liệu từ `phase3.json`, DPR 1, tắt âm, giảm chuyển động khi chụp tĩnh. Đặt cùng thời gian từ trước khi vào lò để đồng bộ cả góc trống. 174 cặp trùng RGB, 9 cặp khác 1–3 điểm ảnh mỗi cặp, lệch tối đa 2/255 mỗi kênh. Đã xem bóng chân A, miệng lò và ba làn hạt B, viền vai và vành lọ C, nét sen, nước và vùng tẩy. Có thêm 138 ảnh 2D và PNG từ `garden3d`.

**Lệnh** · Chromium 156.0.8078.79 headless, ANGLE Mesa llvmpipe LLVM 19.1.7, máy ảo AMD EPYC 9V74. Dùng hai tệp chạy `$mesa` và `$flat` như V19. Playwright qua HTTP ở `/Pottery/`.

```sh
python3 build.py
python3 -u tests/measure.py --chromium "$mesa"
python3 -u tests/final.py --chromium "$mesa" --photos ../V23/sau
python3 -u tests/final.py --chromium "$mesa" --flat --photos ../V23/2d
python3 -u tests/play.py --chromium "$mesa"
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/kiln.py --chromium "$mesa"
python3 -u tests/garden3d.py --chromium "$mesa" --photos ../V23/anh
python3 -u tests/cement3d.py --chromium "$mesa"
```

**Hồi quy** · Các lệnh trên đạt. `final` từ ZIP, chặn mạng ngoài, tăng từ 11 lên 43 mốc gồm mở bài, 10 bước thủy tinh, 13 gốm, 18 xi măng và Góc xanh. Thử cả hai đường hiển thị ở 8 cỡ mục 5 × 100/125/150/200%, thêm tiếp tục, danh sách và xác nhận. Chế độ giảm chuyển động chuyển ngay qua làm khô và đóng rắn nên khi đo bố cục giữ riêng hai mốc này bằng hẹn giờ thử. Đã sửa nháp thử ở các mốc nhào, nhặt sạn và lò quay để ảnh không hiện cảnh báo sửa nháp. Chạy lại cả hai ma trận. `play` kiểm tra tự chuyển bình thường, hai nháp v1, v2, nháp lỗi, chặn lưu, chạm mô phỏng, chuột, phím, hủy, mất focus, sổ, làm lại một món, ôn và PNG. Bài mẫu 16 và 6 mốc ở hai cỡ máy chiếu, thoát giữ cả bốn khóa học sinh.

**Phục hồi** · Ở cả bảy cảnh, ép `renderer.render` ném lỗi sau khung đầu rồi thử độc lập `WEBGL_lose_context`. So nguyên các khóa trước/sau lỗi, tiếp tục bằng 2D, giữ bước, nét, trạng thái lò và tải được PNG 1080 × 1350. `kiln`, `garden3d`, `cement3d` thử thêm chặn mô-đun, lỗi khi đang thao tác và xuất ảnh. Sau mất ngữ cảnh, hạt phải qua đủ các bước làm nguội, thêm thạch cao và nghiền. Kiểm tra ma trận 3D từng 10 ms mô phỏng, trống 1,14 rad/s, đủ 39/39 clinker ra vành và đáp băng, 39 clinker và 9 thạch cao qua khe. Kéo phễu, thả ngoài, mất focus, nháp 80/20 và điều khiển thay kéo đều đạt.

**Tải** · 29 tệp mở bài 933.419 byte, gzip từng tệp 258.826 byte ở cả hai bản, dưới 1.500.000. Không nạp trước ba xưởng. Vào 01 rồi 02 thêm 20.500 và 26.073 byte gzip. Vào 03 thêm 29.207 → 29.425 byte, sang bàn đúc thêm 16.218 byte. ZIP mặc định 398.292 → 398.512 byte, 65 tệp giải nén 1.245.354 byte khớp bản dựng V23.

**Cùng máy trước → sau** · Dùng lượt chạy đầy đủ để theo dõi vòng đời và lượt chạy tuần tự để so thời gian. Khi các bộ hồi quy đã kết thúc, mở lần lượt hai bản dựng, gọi lại cùng các hàm của `measure.py` ở cùng kích thước, nháp và chế độ chuyển động. Ở lượt chỉ so thời gian, giữ lần làm nóng, 40 lần chuyển cảnh và bỏ lặp đo bộ nhớ. Mở đến khi có canvas và phông 1880,9 → 1728,5 ms trên localhost, mỗi bản một mẫu. DPR 1 khi thao tác, riêng bút, phễu và chuyển mốc dùng DPR 3. rAF là nhịp gọi lại của trình duyệt. Thời gian JS đồng bộ chỉ tính xử lý sự kiện.

| Thao tác | rAF/s | Khoảng rAF trung vị / p95 (ms) | JS trung vị / p95 (ms) |
|---|---:|---:|---:|
| 390 × 844 · thổi | 58,1 → 59,8 | 16,70 / 16,80 → 16,70 / 16,70 | 10,40 / 11,66 → 2,90 / 7,13 |
| 1366 × 768 · thổi | 58,6 → 59,1 | 16,70 / 16,80 → 16,70 / 16,70 | 13,00 / 15,25 → 12,80 / 13,97 |
| 390 × 844 · kéo dáng | 52,4 → 52,7 | 16,70 / 33,30 → 16,70 / 33,40 | 0,10 / 0,20 → 0,10 / 0,20 |
| 1366 × 768 · kéo dáng | 50,3 → 47,0 | 16,70 / 33,40 → 16,70 / 33,40 | 0,10 / 0,20 → 0,10 / 0,20 |
| 390 × 844 · gió | 56,9 → 56,0 | 16,70 / 16,80 → 16,70 / 33,30 | 2,20 / 4,14 → 2,30 / 6,21 |
| 1366 × 768 · gió | 52,5 → 50,7 | 16,70 / 49,90 → 16,70 / 50,00 | 2,40 / 3,39 → 2,00 / 5,74 |
| 390 × 844 · lò quay | 54,1 → 39,5 | 16,70 / 33,30 → 16,70 / 33,40 | 0,50 / 0,83 → 0,45 / 2,40 |
| 1366 × 768 · lò quay | 52,9 → 53,5 | 16,70 / 33,30 → 16,70 / 33,40 | 0,35 / 0,50 → 0,30 / 0,47 |
| 390 × 844 · trộn đến tháo khuôn | 44,9 → 38,8 | 16,70 / 33,40 → 16,70 / 50,00 | 0,65 / 2,89 → 1,00 / 5,88 |
| 1366 × 768 · trộn đến tháo khuôn | 46,4 → 38,6 | 16,70 / 33,40 → 16,80 / 33,50 | 0,55 / 4,54 → 0,55 / 3,50 |

| Độ trễ trung vị / p95 (ms) | V22 → V23 |
|---|---:|
| Bút 390 × 844 · khoảng rAF (60,0 → 59,7 lượt/s) | 16,70 / 16,70 → 16,70 / 16,80 |
| Bút · xử lý JS, 180 mẫu | 0,90 / 1,10 → 0,80 / 1,10 |
| Bút · tới khi gửi xong lệnh, 179 mẫu | 4,00 / 6,01 → 3,90 / 5,01 |
| Bấm chỉnh lò quay → gửi xong lệnh, 390 × 844, 8 mẫu | 18,80 / 24,66 → 25,80 / 40,11 |
| Bấm chỉnh lò quay → gửi xong lệnh, 1366 × 768, 8 mẫu | 19,40 / 24,57 → 20,95 / 36,35 |
| Đổi mốc thổi → vẽ → phễu → Góc xanh, 1366 × 768 | 301,3 / 393,1 → 287,8 / 376,2 |

Khi đổi mốc, đợi đúng canvas vượt 1 × 1 và lượt rAF tiếp theo. Chưa đo khi màn hình thật phát sáng. Đo lò gốm chưa nhóm và phễu đứng yên, sau đó giả lập ẩn tab khi lửa cháy hoặc clinker đang rơi. Cả hai bản đều thêm 0 khung trong 1 giây mỗi ca. Khi hiện lại, lò tiếp tục và băng trả đủ độ phân giải khi dừng. Mức giảm chắc chắn là số lệnh vẽ. Không suy ra tốc độ thiết bị thật từ một lượt đo trên GPU phần mềm.

**Đo lại lò quay** · Lượt trên có nhịp lò quay màn dọc thấp hơn và p95 phản hồi cao hơn ở cả hai cỡ. Để kiểm tra độ dao động, đo thêm theo thứ tự V22, V23, V23, V22, V22, V23 trong cùng trình duyệt. Mỗi lượt bấm 8 lần mỗi cỡ, vẫn chờ 400 ms giữa hai lần. Trung vị của ba lượt mỗi bản ở 390 × 844 là 42,3 → 50,7 rAF/s và ở 1366 × 768 là 38,9 → 54,1 rAF/s. Trung vị của ba giá trị p95 từ bấm tới gửi xong lệnh là 35,66 → 33,03 ms và 36,61 → 22,98 ms. Số lệnh mỗi khung khi chỉnh lò giảm từ 95 xuống 66 ở màn dọc và từ 99 xuống 70 ở màn rộng. Tốc độ và độ trễ còn phụ thuộc tải máy.

**Vòng đời** · Đếm khi đã làm nóng. Bảng dưới ghi số tại cảnh cuối mỗi vòng. Kiểm tra tài nguyên Three.js đã vẽ qua từng vật liệu và uniform, kể cả `emissiveMap` của gạch trong trống (cùng texture với `map`, đếm một lần). Đối chiếu `renderer.info` với số lần tạo trừ xóa từng loại tài nguyên WebGL từ trước khi khởi tạo renderer. Không quy số đối tượng thành byte VRAM. Lệnh vẽ, tam giác, geometry, texture, bộ đệm và listener trong từng hàng giữ nguyên qua 0/5/10/20/30. Mỗi hàng có 5 canvas trong DOM, chỉ một canvas WebGL2 hoạt động, 3 framebuffer và 0 renderbuffer được bộ đo ghi nhận.

| Đường đi | Lệnh / tam giác | Geometry / texture Three.js | Buffer / texture / VAO WebGL | Listener CDP |
|---|---:|---:|---:|---:|
| Bậu → 01 → 02 → 03, V22 | 118 / 10.302 | 100 / 6 | 432 / 10 / 105 | 164 |
| Bậu → 01 → 02 → 03, V23 | 82 / 10.302 | 64 / 6 | 292 / 10 / 69 | 164 |
| Trình chiếu → Góc xanh, cả hai | 134 / 63.612 | 67 / 9 | 285 / 13 / 68 | 174 |
| Bàn xoay → vẽ hoặc lò → men, cả hai | 51 / 33.888 | 38 / 9 | 156 / 13 / 39 | 131 |
| Nhà máy → bàn trộn, cả hai | 87 / 41.424 | 116 / 15 | 483 / 19 / 116 | 87 |

| Heap JS sau thu gom (MB thập phân), V22 → V23 | 0 | 5 | 10 | 20 | 30 |
|---|---:|---:|---:|---:|---:|
| Bậu → 01 → 02 → 03 | 6,72 → 6,55 | 7,48 → 7,23 | 7,82 → 7,61 | 8,41 → 8,05 | 7,96 → 7,84 |
| Trình chiếu | 6,88 → 6,86 | 7,58 → 7,55 | 7,87 → 7,88 | 8,27 → 8,30 | 8,04 → 8,05 |
| Bàn xoay → vẽ | 5,45 → 5,44 | 6,07 → 6,07 | 6,28 → 6,26 | 6,45 → 6,45 | 6,71 → 6,71 |
| Lò → men | 6,05 → 6,06 | 6,37 → 6,31 | 6,60 → 6,62 | 6,76 → 6,79 | 7,00 → 7,04 |
| Nhà máy → trộn | 7,42 → 7,39 | 8,31 → 8,31 | 8,68 → 8,74 | 9,04 → 9,02 | 9,43 → 9,43 |

**Vì sao đo đến 30** · Cả năm đường đi tăng heap qua hai khoảng đầu. Bậu và trình chiếu giảm lại từ 20 đến 30. Để chẩn đoán, lấy ảnh heap CDP tại vòng 0, 10, 30 trên đường bàn xoay V22 và nhà máy V23. Phần V8 phân loại là `code` tăng lần lượt 1,93 → 2,67 → 2,99 MB và 2,71 → 3,69 → 4,15 MB. Trên đường nhà máy, phần `array` cũng tăng từ 0,73 lên 1,19 MB, `object` từ 727.388 lên 730.016 byte, `closure` giữ 240.700 byte. Số nút DOM ở bàn trộn từ 1.342 lên 1.443 khi đi đủ các bước rồi giữ đến 30. Số liệu cho thấy mã V8 đóng góp phần lớn mức tăng. Chưa quy được hết phần tăng còn lại cho từng nguồn, kể cả chi phí của bộ đo. Chưa thấy bộ đệm, texture hay listener tích lũy theo vòng. Không kết luận đã loại trừ mọi rò rỉ.

**Giới hạn** · Chỉ kiểm tra bằng Chromium máy ảo và GPU phần mềm, chạm và ẩn tab mô phỏng. Chưa đo thời gian hiển thị trên GPU phần cứng, điện thoại, máy chiếu hoặc lớp học thật. Kiểm tra mốc trình chiếu bằng điều khiển. Diễn tập đủ thời lượng từ ZIP thuộc V24.

**Git và phát hành** · [47ce648](https://github.com/NgVietKhang/Pottery/commit/47ce6481cdded6ff795517ef8796ecb6af919d38) đã xác minh ở `origin/main`. [GitHub Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51964928785) thành công. Tệp [factory-scene.js công khai](https://ngvietkhang.github.io/Pottery/factory-scene.js) khớp từng byte với bản dựng. Không đổi cấu hình phát hành. Tiếp theo là [V24 · Diễn tập và bàn giao bản phát hành](PROMPTS-3D-V2.md#v24).

### V22 · Sổ tay và màn hình giáo viên · Đạt

**Mốc gốc** · Giữ nguyên nhánh `work` sạch ở `c93111d`, tạo `main` từ [2f7ab7c](https://github.com/NgVietKhang/Pottery/commit/2f7ab7c27081515cd26fbf7886a9ebc9447633f7) sau khi lấy V19–V21. Giữ thứ tự 01 Thủy tinh → 02 Gốm → 03 Xi măng → Góc xanh, dữ liệu mẫu riêng, 10 mục sổ, đồng hồ và thời điểm của cả hai bài.

**Thử lại** · Mở **Trình chiếu → 0:50 · Nung phối liệu → + → CO₂ → Sổ tay**. So hai phản ứng, lật sang mục kế, chọn **Về bước đang làm**. Escape trả tiêu điểm về nút sổ. Phím C hiện câu chốt, P tạm dừng. Đóng sổ sau khi bấm P vẫn dừng. Chọn **3 phút** sau khi tiếp tục để về đầu bài ngắn. Thoát qua **Bản học sinh**. Phản ứng kali chỉ đọc thêm ở **Nếu mẻ có K₂CO₃** ngoài xưởng 01.

**Phương án D** · Giấy ngà, mực và nút lam bo 5 px của A cho cả ba xưởng. Sổ đặt hình cạnh quan sát theo bước, phân biệt bước lưu lọ và lưu bệ. Hai phản ứng trong mẻ lấy từ `glass-draft.js`. Chỉnh khoảng chữ để ở 320 × 568 mặc định mỗi phản ứng nằm trọn một dòng. Hàng nút được xuống dòng khi phóng chữ. Câu chốt nêu nguồn CO₂, cách làm nguội clinker bằng khí nén và sản phẩm nghiền. Giữ thanh điều hướng riêng, gạch chân bước hiện tại, hiện phím P/C trên máy chiếu, đưa lời dẫn về đầu khi nhảy mốc.

**Ảnh** · Giao riêng `V22-doi-chieu.jpg` đặt ba xưởng cạnh nhau và `V22.zip` có `V22/index.html`. Kiểm tra 36 cặp PNG V21/V22 cùng góc mặc định và dữ liệu `tests/phase3.json` thêm nháp vữa, bệ và tên giả. DPR 1, giảm chuyển động, tắt âm, WebGL2 và 2D. Máy chiếu 1366 × 768 và 1920 × 1080 có mở bài, bọt khí, soi chậu, clinker và sổ từng bước. Điện thoại 320 × 568 và 390 × 844 có trang phản ứng và men.

| Chữ đo qua CSS (px) | 1366 × 768 | 1920 × 1080 |
|---|---:|---:|
| Tiêu đề thao tác | 27,3 | 33,6 |
| Nút chính trong xưởng | 20,0 | 24,0 |
| Câu hỏi / câu chốt | 30,3 / 23,4 | 41,7 / 32,2 |
| Sổ, dòng mở rộng và phương trình | 21,5 | 28,0 |

Màu chữ trên giấy đạt 12,91:1 cho mực, 9,26:1 cho lam và 6,15:1 cho chữ phụ. Chữ trắng trên lam 9,99:1, chữ trên nút vô hiệu 5,43:1. Ở cả ba ảnh, nút Tiến cùng tọa độ trên từng cỡ. Các nút chính bên trái thẳng hàng theo đáy.

**Lệnh** · Playwright, Chromium 156.0.8078.79 headless. Dùng `$mesa` và `$flat` như V19, lần lượt ANGLE Mesa llvmpipe LLVM 19.1.7 và Chromium với `--disable-webgl`. Thư viện QR theo README.

```sh
python3 build.py
for browser in "$mesa" "$flat"
do
  python3 -u tests/play.py --chromium "$browser"
  python3 -u tests/qr.py --chromium "$browser"
done
python3 -u tests/release.py --chromium "$mesa"
python3 -u tests/release.py --chromium "$flat" --minutes 3
python3 -u tests/release.py --chromium "$mesa" --minutes 6
```

**Kết quả** · Thử bàn phím cả hai lộ trình ở hai cỡ, đếm mốc, so từng khoảng giờ, nhảy trước sau, đổi bài, câu chốt, dừng khi thổi và đúc, mở sổ trong lò. Bổ sung `tests/lesson.py` để so mục, tiêu đề, phím khi đang đọc, cỡ chữ và công thức. Thử ẩn rồi hiện tab giữa lúc lật sổ ở bước nung, chờ 4,65 giây, cả cảnh lẫn đồng hồ vẫn dừng. Đã chạy lại riêng ca này trên WebGL2 sau khi thêm mô phỏng tab. Sổ không tràn ngang ở 320 × 568, 390 × 844, 568 × 320 và 844 × 390 với chữ 100/125/150/200%.

- Diễn tập từ ZIP ở `/Pottery/`, không tải ngoài và không lỗi console. Bài 3 phút 2D đủ 6 mốc theo lịch 0/15/50/75/105/140, vào Góc xanh giây 140,56 và kết thúc sau 180,12 giây. Bài 6 phút WebGL2 đủ 16 mốc, vào Góc xanh giây 311,01 và kết thúc sau 360,01 giây. Cả hai có ôn bài, tải PNG và thoát.
- Kiểm tra trước/sau cả bốn khóa `silicate.glass`, `silicate.pottery`, `silicate.cement`, `silicate.journey`, không có lần ghi mẫu. Thử nháp cũ, nháp lỗi, chặn lưu, tải lại, làm lại một món, chuột, phím, chạm mô phỏng, mất con trỏ, âm thanh và hai PNG khác nhau. Máy chủ thử 2D ghi BrokenPipe khi trình duyệt ngắt kết nối, bộ thử vẫn hoàn tất. Thử thêm chặn mô-đun cảnh thủy tinh, mất WebGL2 khi mở sổ và lỗi vẽ sau khung đầu. Cả ba chuyển 2D, đọc đúng phản ứng rồi hạ nhiệt được.
- QR giả lập giải mã về đúng thư mục con, ẩn khi hiện câu chốt, rời mở bài, sai đường dẫn hoặc lỗi SVG. ZIP mặc định không có QR. 65 tệp khớp bản dựng 1.244.692 byte, ZIP 398.292 byte. Mở đầu 29 tệp, 933.419 byte, ước tính gzip từng tệp 258.826 byte so với 257.928 ở V21, dưới 1.500.000. Lần đầu vào 01, 02, 03 thêm lần lượt 20.500 / 26.073 / 29.207 byte gzip.

**Giới hạn** · Đo trên máy ảo, GPU phần mềm và phông chữ của Chromium. Chưa thử máy chiếu, điện thoại, GPU phần cứng, quét bằng camera hoặc lớp học thật. Đối chiếu theo [Bài 5](reference/Bai-5.txt), chưa có ảnh SGK.

**Git và phát hành** · Xác minh [f899d3e](https://github.com/NgVietKhang/Pottery/commit/f899d3e7904f8f8f05e5dec402b58d26f1142d41) trên `origin/main`. [GitHub Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51961194408) thành công. Năm tệp web đã đổi khớp từng byte sau khi tính thuộc tính URL học sinh do workflow thêm vào HTML. Trên [trang công khai](https://ngvietkhang.github.io/Pottery/), giải mã QR ở 1366 và 1920, mở đúng bản học sinh trong phiên riêng. Thử từ bọt CO₂ tới lật sổ, về bước và thoát mẫu trên 2D. Tiếp theo là [V23 · Đo tải, tốc độ và phục hồi](PROMPTS-3D-V2.md#v23).

### V21 · Góc xanh, ôn tập và bưu thiếp · Đạt

**Mốc gốc** · Cây sạch ở `c93111d`. Giữ nguyên nhánh `work`, tạo `main` theo [2190d3b](https://github.com/NgVietKhang/Pottery/commit/2190d3bdc2f632b124e418f0788c976de6e837b6) sau khi lấy V19 và V20 từ `origin/main`. Giữ cấu trúc nháp, ba sản phẩm đã xác nhận, mẫu trình chiếu và ba câu theo [Bài 5](reference/Bai-5.txt).

**Thử lại** · Vào [Góc xanh](https://ngvietkhang.github.io/Pottery/#goc-xanh). Chạm lọ, chậu, bệ hoặc dùng ba nút tên món. Câu hỏi cũng ghi **Mẫu** hoặc **Bạn làm**. Thử sai rồi chọn **Không**, **Lớp men**, **Sỏi hoặc đá nhỏ** theo thứ tự ba món. Dấu tích và tên truy cập báo câu đã ôn. Đổi góc, chọn **Lưu ảnh**, ký tên hoặc để trống rồi **Tải PNG · 1080 × 1350**. Đóng ảnh để trở về đúng góc đang xem.

**Phương án D** · Bậu A giữ nắng trái, bóng trên gỗ và bệ, vệt sáng C theo mặt kính. Giảm phản sáng theo độ phủ mực riêng trên chậu ở bậu. SVG đặt ánh men sau lớp mực. Camera 4:5 ngắm gần chính diện và thấp hơn, tạm ẩn kệ phụ, dùng chính cảnh đang mở. Trả lại kệ, đích vẽ, mặt và mức mip trước đó kể cả khi đọc ảnh lỗi. Trên giấy ngà, tách tiêu đề và tên món mẫu khỏi hình, đo chữ ký nghiêng cả phần dấu sau khi phông sẵn sàng. Giữ giới hạn 40 ký tự sau chuẩn hóa NFC. Khi mất WebGL trong lúc mở ảnh, chờ bản 2D dựng xong và dùng lại canvas trên trang. Lỗi đọc riêng đích 3D cho ảnh 2D và vẫn chụp lại bằng 3D được.

**Ảnh** · Giao riêng `V21-doi-chieu.jpg` và `V21.zip`, mở `V21/index.html` sau giải nén. 47 cặp V20/V21 ở 320 × 568, 390 × 844 và 1366 × 768, DPR 1, giảm chuyển động, tắt âm, hai góc WebGL2 và tắt WebGL. Có bài mẫu, bài từ `tests/phase3.json` thêm bệ đã lưu, nét san hô và tẩy, gợi ý, giải thích, ba dấu tích, xem trước, PNG tên giả và trình chiếu. Thêm 15 ảnh từ `garden3d`. Đã giải mã 109 ảnh qua HTTP. Trong từng chế độ, ba PNG cùng tên ở ba cỡ trùng nhau trên máy thử.

**Lệnh** · Chromium 156.0.8078.79 headless, Playwright và Pillow, HTTP dưới `/Pottery/`. Dùng tệp chạy `$mesa` (ANGLE Mesa llvmpipe LLVM 19.1.7) và `$flat` (tắt WebGL) như V19.

```sh
python3 build.py
python3 -u tests/garden3d.py --chromium "$mesa" --photos ../V21/garden
python3 -u tests/sill.py --chromium "$mesa"
python3 -u tests/play.py --chromium "$mesa"
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/release.py --chromium "$mesa"
```

**Kết quả** · Đạt cả bốn bộ. Lượt `play` WebGL2 đã qua phần Góc xanh trước chỉnh sửa cuối chỉ bỏ canvas 2D dư. Đã chạy lại `play` 2D, `garden3d`, `sill` và `release` sau sửa.

- Đích 1080 × 1350 dùng cùng cảnh với camera riêng. Sau chụp và sau lỗi đọc thử, ma trận camera xem, trạng thái kệ và đích khối ở mặt số 3 được giữ nguyên, đích tạm đã giải phóng. So cả ảnh màn hình nghiêng và chính diện trước/sau. Dời vùng đo chân bệ lên theo góc mới, giữ ngưỡng màu. Phân biệt bóng lọ thay đổi trên mặt bệ với vùng mực phải giữ nguyên.
- Trên PNG đã giải mã, chiếu UV từ điểm tẩy (2000, 2690) được (714,6 và 851,1 px) ở dáng loe và (721,7 và 862,9 px) ở dáng tròn. Cả hai nằm đúng trong vùng thay đổi tương ứng 31 × 22 và 33 × 18 px. Giữa lộ men ngà, hai bên còn mực san hô, phía trên có sen lam. Kiểm tra lọ 92 và 32, tên trống, toàn khoảng trắng, dài, dấu tổ hợp, dấu nháy và ký tự HTML. Khi chặn tải vẫn mở và giải mã được ảnh ở thẻ mới.
- Chặn WebGL2, chặn Three.js hoặc `sill.js`, mất ngữ cảnh và lỗi vẽ sau khung đầu đều dùng tiếp được. So toàn khung tranh 2D với ảnh khi lỗi đọc, tách phần chữ do viền khử răng cưa có thể đổi sau mất GPU. Thử thêm 320 × 568 DPR 3, chặn ghi, mất ngữ cảnh ngay khi mở bưu thiếp và làm chậm giải mã SVG 450 ms. Ảnh vẫn đủ món. Đổi tên dài liên tiếp, qua xưởng gốm rồi quay lại vẫn giữ tên và câu đã ôn trong tab. Bốn khóa cũ không đổi.
- Qua ba xưởng, hai nháp v1, nháp v2, lỗi từng phần, hết dung lượng, tải lại, làm lại chậu chỉ thay thành phẩm khi xác nhận, giữ lọ và bệ. Chạm mô phỏng, chuột, phím, thả ngoài, mất focus, sổ tay, ẩn tab, 16 và 6 mốc ở 1366 và 1920, thoát mẫu giữ bài học sinh. Thử tám cỡ với chữ 100/125/150/200%, kiểm tra thêm hai hộp thoại trên 2D, không tràn ngang và vùng bấm đạt 48 × 48 px. ZIP 397.396 byte, 65 tệp khớp bản dựng 1.241.817 byte, chỉ tải nội bộ, không lỗi console.

**Tải và vòng đời** · Mở đầu 29 tệp, 930.544 byte, khoảng 257.928 byte gzip từng tệp trong ngân sách 1.500.000. Vào 01, 02 và 03 lần đầu thêm 20.500 / 26.073 / 29.207 byte gzip. Đo thêm bằng Playwright và CDP ở 390 × 844 DPR 1, giảm chuyển động. Sau làm nóng, mỗi vòng đổi góc, mở ảnh, đợi giải mã và đóng. Đứng yên và mô phỏng tab ẩn đều không vẽ thêm trong một giây.

- Ở vòng 0/5/10/30, khung chụp có 129 lệnh vẽ, 62.130 tam giác. Sau đóng có 67 geometry và 9 texture Three.js, 285 buffer, 13 texture và 3 framebuffer WebGL, 5 canvas DOM, 82 listener. Heap JS sau thu gom lần lượt 6.171.612 / 6.449.144 / 6.535.712 / 6.558.932 byte. Cần tiếp tục theo dõi khi chơi lâu.
- Trung vị / p95 của 30 lượt đổi góc là 2,45 / 3,70 ms xử lý đồng bộ và 32,25 / 50,00 ms từ bấm tới rAF kế tiếp. Từ bấm lưu đến giải mã xong ảnh xem trước là 305,4 / 473,2 ms, gồm 120 ms đợi sửa tên. Đây là thời gian trong trình duyệt, chưa đo lúc điểm ảnh hiện trên màn hình.

**Giới hạn** · Chromium trên máy ảo với GPU phần mềm. Chưa thử GPU phần cứng, điện thoại, máy chiếu, thao tác lưu của hệ điều hành hay người học thật. Hình chữ phụ thuộc phông trên máy. Chưa có bản chụp SGK để so từng dòng.

**Git và phát hành** · Xác minh [0042e8e](https://github.com/NgVietKhang/Pottery/commit/0042e8e83df465a69f8307e009ece609a68bba8c) trên `origin/main`. [GitHub Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51959118340) thành công. Bảy tệp web đã đổi khớp từng byte khi tính cả thuộc tính đường dẫn học sinh do quy trình Pages thêm vào HTML. Trên trang công khai ở 390 × 844, DPR 3, thử cả WebGL2 và 2D từ ba mẫu đến bộ ba đã lưu, ôn đủ ba câu, tải và giải mã PNG có chữ ký. Đóng ảnh 3D vẫn ở góc nghiêng. Tiếp theo là [V22 · Sổ tay và màn hình giáo viên](PROMPTS-3D-V2.md#v22).

### V20 · Đổ khuôn và tháo bệ · Đạt

**Mốc gốc** · Cây sạch ở `c93111d`. Cập nhật nhanh đến [0f272e1](https://github.com/NgVietKhang/Pottery/commit/0f272e1d80de18220a74458a399bb69b8f26cde5) từ `origin/main`, tạo nhánh `main` theo nhánh từ xa. Giữ V19, nháp v1, Bài 5 và mẫu bệ V04. Chỉ đổi phần đúc bệ từ `concrete` đến `saved`.

**Thử lại** · Tại [03 Xi măng](https://ngvietkhang.github.io/Pottery/#xi-mang), chọn **Thêm sỏi**. Kéo khay và thả ngoài cảnh để hủy. Kéo lại về phía khuôn hoặc bấm **Đổ khuôn**. Chọn **Tua nhanh đóng rắn**, mở sổ, đóng sổ, chờ bê tông cứng rồi **Tháo khuôn**. Bấm **Lưu cho góc xanh** mới thay bệ cũ. Nháp vẫn ghi công đoạn. Tải lại khi đang đổ cho khuôn đầy, giữa nhịp đóng rắn sẽ tua lại nhịp 2,2 giây, giữa lúc tháo sẽ thấy bệ chưa xác nhận. Trên bài mẫu 6 phút, chọn **4:50 · Đúc bệ** để vào khuôn đã đầy.

**Phương án D** · Khóa góc cao B trong lúc rót. Dòng có tiết diện thay đổi, đi từ vành cuộn thật của khay tới mặt lưới dâng trong khuôn. Hạt sỏi đi theo đường rơi. Khi tua nhanh, sỏi lún và mặt bớt bóng, lộ vân của chính `slab(1)`. Bốn tấm rút nẹp ra khỏi chân bệ. Hai đầu trượt ra, hai thành dài lật quanh mép ngoài. Trong 422 ms góc đầu hạ từ khoảng 36° xuống 14°, cùng độ dốc với bậu A. Bản SVG cho kéo, bấm, hủy, có dòng đổ và dùng chung `pedestal()` từ lúc cứng. Giảm chuyển động đi thẳng đến kết quả. Giữ `{cast:true, pattern:1}`, lọ, chậu và mốc xác nhận trong `cement.js`.

**Ảnh** · Ngoài Git có `V20-doi-chieu.jpg` và `V20.zip`. Giải nén và mở `V20/index.html`. Có 151 cặp ảnh V19/V20 cùng nháp từ `tests/phase3.json`, bệ cũ, tỉ lệ 80/20, tắt âm, DPR 1. Ba cỡ 320 × 568, 390 × 844 và 1366 × 768, hai góc WebGL2 và tắt WebGL2. Từ vữa tới Góc xanh có 16 ảnh mỗi lượt, thêm ba cặp PNG tên An và bốn cặp trình chiếu. Chụp theo mốc mô phỏng, giảm chuyển động cho các bước trước và sau. Đã sửa chỗ hở trên vành, mép bàn bị xén ở góc thấp và chữ bị dòng 2D che. Chín cặp ảnh bậu và ba cặp PNG 1080 × 1350 khớp từng byte trước và sau. Hai góc 3D xuất cùng một PNG.

**Lệnh** · Chromium 156.0.8078.79 headless, Playwright dưới `/Pottery/`, dùng hai tệp chạy Mesa llvmpipe và tắt WebGL như ở V19.

```sh
python3 build.py
python3 -u tests/casting3d.py --chromium "$mesa"
python3 -u tests/garden3d.py --chromium "$mesa" --photos ../V20/garden
python3 -u tests/measure.py --chromium "$mesa"
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/play.py --chromium "$mesa"
```

**Kết quả** · Các bộ thử đều đạt. Sau lượt đầu, đã khép đầu dòng qua vành cuộn trên 3D và chạy lại build, `casting3d`, `measure`. Thay đổi cuối này không chạm mã bậu hay SVG. Dò trong tọa độ cảnh ở 570, 920 và 1.260 ms. Đầu dòng trùng mép khay, cuối dòng tới cao độ lần lượt 0,035 / 0,371 / 0,692 đơn vị mô hình. Góc giữ nguyên khi đổ, nẹp rút trước khi lật. So vị trí đỉnh, pháp tuyến, UV, màu đỉnh, chỉ số tam giác và ảnh vân thật trên lưới tại khuôn, trên bậu và lúc dựng PNG. Bộ thử chấp nhận URL `blob:` cùng nguồn do trang tạo để đọc ảnh. Yêu cầu tới nguồn ngoài vẫn làm phép thử thất bại.

- Thử chuột, cảm ứng mô phỏng DPR 3, phím, thả ngoài, hủy, mất tiêu điểm, xoay máy, hai góc, mở sổ, tạm dừng, ẩn tab, tải lại, lỗi nháp từng phần và chặn ghi. Tám cỡ, chữ 100/125/150/200%, vùng chạm từ 48 × 48 px. Chặn mô-đun hoặc WebGL2, mất ngữ cảnh giữa dòng và lỗi vẽ lúc mở thành đều tiếp tục được trên SVG.
- `garden3d` thử hai dáng chậu, nét, tẩy, tên, đổi góc và xuất dự phòng. Hồi quy `play` qua 01, 02, 03, nháp cũ, ba câu ôn, xuất ảnh, 16/6 mốc. Kiểm tra riêng 4:50–5:10 đến khi lưu trong bài mẫu rồi thoát. Bốn khóa học sinh giữ nguyên.

**Tải và nhịp** · Mở bài 29 tệp, 928.564 byte, ước tính gzip từng tệp 257.177 byte trong ngân sách 1.500.000. Vào 01, 02, 03 và bàn trộn lần lượt thêm 20.500 / 26.073 / 29.207 / 16.218 byte gzip theo lượt đo. ZIP mặc định 396.070 byte. Cả 65 tệp khớp với thư mục dựng.

- `measure` có chạy cùng hồi quy. Từ trộn tới tháo khuôn tại 390 × 844 và 1366 × 768 lần lượt 35,8 và 37,3 lượt rAF/s. Trung vị / p95 khoảng rAF là 16,7 / 50,0 và 33,3 / 43,3 ms. Thời gian xử lý bấm đồng bộ tương ứng 0,9 / 3,9 và 0,5 / 2,6 ms.
- Đo riêng hai lần đổ, đóng rắn và tháo khuôn tại mỗi cỡ, DPR 1. 390 × 844 có 503 khoảng rAF, trung vị / p95 là 18,40 / 27,39 ms, từ gọi bấm đến rAF đầu 25,95 / 38,18 ms. 1366 × 768 có 481 khoảng, tương ứng 19,80 / 29,30 và 28,05 / 74,27 ms. Đây là 6 lần bấm mỗi cỡ, chưa đo đến lúc điểm ảnh hiện trên màn.
- Đo riêng tại `base` ở 390 × 844, DPR 1, giảm chuyển động. Sau làm nóng, ở vòng 0/5/10/30 từ bê tông đến bệ rồi lùi, vẫn giữ đúng đối tượng bệ cũ. Cùng 42 lệnh vẽ, 8.302 tam giác, 83 geometry, 10 texture Three.js, 362 buffer, 14 texture và 3 framebuffer WebGL, 5 canvas, 87 listener. Heap JS sau thu gom lần lượt 6.667.220 / 6.772.812 / 6.791.536 / 6.816.676 byte. Theo dõi tiếp ở V23. Đứng yên và giả lập ẩn tab lúc đóng rắn đều không vẽ thêm trong 1 giây.

**Giới hạn** · Chỉ kiểm tra Chromium trên máy ảo với GPU phần mềm, chưa thử điện thoại, GPU phần cứng hoặc máy chiếu thật. Tần suất rAF không phải FPS thiết bị thật. Dòng đổ, số hạt và thời gian đóng rắn là minh họa theo [Bài 5 trong kho](reference/Bai-5.txt). Chưa có bản chụp SGK để so từng dòng.

**Git và phát hành** · Xác minh [62ec389](https://github.com/NgVietKhang/Pottery/commit/62ec3895ff0f6e8a4d519ddb1af0089d05f97e5d) trên `origin/main`. [GitHub Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51956927720) thành công. Bốn tệp web thay đổi khớp từng byte với bản dựng. Thử trên Pages ở 320 × 568, DPR 3, WebGL2 và tắt WebGL. Từ nháp vữa có bệ cũ, thêm sỏi, tải lại khi đổ, mở sổ 2,3 giây khi đóng rắn, tiếp tục, tải lại khi tháo và xác nhận bằng phím. Giữ lọ, chậu và bệ cũ tới bước lưu. Tiếp theo là [V21 · Góc xanh, ôn tập và bưu thiếp](PROMPTS-3D-V2.md#v21).

### V19 · Bàn trộn và quyết định thêm sỏi · Đạt

**Mốc gốc** · Cây sạch, `work` và `origin/main` cùng ở [c93111d](https://github.com/NgVietKhang/Pottery/commit/c93111d252d7d633e4285d37662cbb3fff236673). Tạo `main` theo nhánh từ xa, giữ nguyên `work`. Chỉ sửa đoạn `use → mortar → concrete` và thời gian lấy mẫu trong phép đo tương ứng. Giữ dữ liệu v1 và quy tắc xác nhận thành phẩm.

**Thử lại** · Vào [03 Xi măng](https://ngvietkhang.github.io/Pottery/#xi-mang) đến hết **Đóng bao → Sử dụng xi măng**. Chạm cát, nước và bao xi măng theo thứ tự bất kỳ. Chạm lại để bỏ một thứ, nút trộn sẽ khóa. Chọn đủ rồi khuấy trong khay hoặc bấm **Trộn vữa**. Theo [Bài 5](reference/Bai-5.txt), xi măng, nước và cát tạo thành vữa. Thử **Thêm nước**, tải lại, rồi bấm **Thêm sỏi**. Chỉ khi đó mới có bê tông để đúc bệ. Vào thẳng câu hỏi bằng **Trình chiếu → 3 phút → 1:45 · Vữa hay bê tông?**.

**Phương án D** · Dùng góc cao B gần khay hơn, giữ nắng và mặt gỗ A. Lòng khay có bóng ở góc nối thành với đáy. Cát có hạt nhỏ và vân mịn. Khi xô nghiêng, tia nước xuất phát từ vành và chạm mặt nước dâng trong khay. Mũi bay đi hai vòng vào tâm, hạ từng đỉnh lưới và đẩy vữa thành gờ hai bên đường đi. Thử nước chỉ để lại vũng trên vữa và lời nhắc thiếu cốt liệu thô. Khi chọn sỏi, xô nghiêng, sỏi rơi thành ba đợt và chìm một phần theo độ cao của vữa. Sau đó khay lùi nhường chỗ cho khuôn. Giảm chuyển động và tải lại đi thẳng đến trạng thái đã chọn. SVG có dòng nước, rãnh và sỏi khuất chân. Dời khuôn đến lúc có bê tông để đọc đủ nhãn khay.

**Ảnh** · Giao ngoài Git `V19-doi-chieu.jpg` (trên V18, dưới V19) và `V19.zip`. Giải nén rồi mở `V19/index.html`. Có 72 cặp trước/sau từ đóng bao đến đã đổ khuôn, 320 × 568, 390 × 844 và 1366 × 768, hai góc WebGL2 và SVG, gồm cả mốc 1:45 ở 1366 × 768. Cùng `tests/phase3.json`, nháp xi măng 80/20 có bệ cũ, DPR 1, tắt âm, giảm chuyển động. WebGL2 trước dùng SwiftShader, sau dùng Mesa. Thêm 15 ảnh theo thời gian mô phỏng ở 390 × 844, bật chuyển động. Đã sửa cán bay vượt khung 3D ở màn hẹp, che chữ Sỏi trên SVG và xô co nhỏ khi rời cảnh.

**Lệnh** · Chromium 156.0.8078.79 headless, Playwright, HTTP dưới `/Pottery/`. Hai tệp chạy qua `/bin/sh`, `$flat` gọi `exec /usr/bin/chromium --disable-webgl "$@"`, `$mesa` dùng các dòng dưới để bật WebGL2 trên Mesa llvmpipe.

```sh
export EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=3
exec /usr/bin/chromium --use-gl=angle --use-angle=gl-egl --disable-gpu-compositing --disable-gpu-rasterization --ignore-gpu-blocklist --enable-unsafe-swiftshader "$@"
```

```sh
python3 build.py
python3 -u tests/casting3d.py --chromium "$mesa"
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/play.py --chromium "$mesa"
```

**Kết quả**

- `casting3d` thử cả sáu thứ tự thêm nguyên liệu trên WebGL2 và các đường dự phòng. Chặn bước khi thiếu một thứ, thử nước rồi sửa ngay và quay lại. Lấy mẫu lưới ở 850 và 1.650 ms sau khi bấm trộn. Có thêm 509 đỉnh hạ quá 0,06 đơn vị, vị trí mũi bay cũ có rãnh. Dò tia ở tâm từng viên sau khi thêm sỏi, cả 39/39 viên có đỉnh trên và dưới cao độ mặt vữa. Kiểm tra tia nước chạm đúng hai mức khi đang rót.
- Thử nháp chưa có `mix`, mục lỗi hoặc trùng, chặn ghi, bệ cũ, chạm mô phỏng DPR 3, hai ngón, hủy, mất focus, thả ngoài, bàn phím, nút, đổi góc, xoay máy, mở sổ và ẩn tab. Tám cỡ màn, chữ 100/125/150/200%, vùng bấm tối thiểu 48 × 48 px. Chặn WebGL2, chặn mô-đun, mất ngữ cảnh và lỗi khung sau đều giữ lựa chọn và chơi tiếp được bằng SVG.
- Có lượt quá ngưỡng 4 giây khi chạy đồng thời trên SwiftShader và Mesa. Dừng một lượt `play` trên SwiftShader để chuyển sang Mesa. Chạy riêng `casting3d` trên bản cuối qua toàn bộ, giữ ngưỡng cũ.
- `play` đạt trên 2D và WebGL2, qua ba xưởng, cả hai nháp gốm cũ, làm lại từng món, ba câu ôn, xuất PNG và 16/6 mốc ở hai cỡ trình chiếu. Kiểm tra riêng 1:45–2:20 từ câu hỏi qua thêm nước, thêm sỏi rồi thoát mẫu, giữ nguyên bốn khóa học sinh. Lượt 2D đầy đủ diễn ra trước khi hạ cán bay SVG. Đã chụp lại 2D và kiểm tra đường dự phòng với cán mới.
- Thử thêm ở 320 × 568, DPR 3, bật chuyển động, mở sổ giữa lúc rót, tải lại sau mỗi quyết định trên WebGL2 và khi chặn mô-đun. Cả hai giữ lọ, chậu và bệ cũ. Theo CSS tính được, tương phản tiêu đề 12,91:1, hướng dẫn 6,15:1, nút chọn đáp án 9,99:1, nguyên liệu đã chọn 8,09:1. Hai nút trả lời đều 143 × 54 px.

**Dung lượng** · Mở bài 29 tệp, 927.515 byte, ước tính gzip từng tệp 256.891 byte trong ngân sách 1.500.000. Lần đầu vào xưởng 01, 02, 03 và bàn trộn tải thêm lần lượt 20.500, 26.073, 28.993 và 10.484 byte gzip. ZIP mặc định 394.540 byte. So từng byte của 65 tệp với thư mục dựng đều khớp.

**Vòng đời** · Chromium ANGLE Mesa llvmpipe LLVM 19.1.7, 390 × 844, DPR 1, giảm chuyển động, sau khi đã mở cả ba xưởng. Sau một lượt làm nóng, mỗi vòng chọn đủ vật liệu, trộn, thêm sỏi, quay lại bao rồi vào khay. Ở `concrete` các vòng 0/5/10/30 đều có 86 lệnh vẽ, 30.710 tam giác, Three.js 130 geometry và 14 texture, WebGL 551 buffer, 18 texture, 3 framebuffer, 5 canvas trong DOM, 164 listener theo CDP.

Heap JS sau thu gom lần lượt 7.683.468 / 8.107.048 / 8.337.344 / 8.697.616 byte. Cần theo dõi mức tăng khoảng 1 MB ở V23. Đứng yên và giả lập ẩn tab khi rót nước đều không gọi vẽ thêm trong 1 giây.

**Nhịp khi thao tác** · Đo riêng trên cùng máy ảo, DPR 1, bật chuyển động. Bấm thêm nước, trộn vữa, thử nước rồi thêm sỏi. Bốn khoảng minh họa là 1.310 / 1.550 / 1.310 / 1.130 ms. Các cặp số là trung vị / p95 tính bằng ms.

| Cỡ | Lượt rAF/s | Khoảng rAF | Xử lý bấm đồng bộ | Bấm tới lượt rAF sau khi gọi vẽ |
|---|---:|---:|---:|---:|
| 390 × 844 | 11,73 | 73,65 / 152,10 | 2,35 / 10,59 | 137,80 / 173,08 |
| 1366 × 768 | 10,44 | 77,60 / 220,38 | 3,45 / 10,49 | 231,90 / 257,96 |

**Giới hạn** · Chưa đạt mục tiêu 30 lượt/s trên GPU phần mềm. Chưa đo độ trễ đến điểm ảnh để xác nhận phản hồi dưới 100 ms. Chưa thử điện thoại, GPU phần cứng hay máy chiếu thật. Lượng nước, số hạt, thời gian và rãnh là minh họa, không biểu thị tỉ lệ trộn hay mô phỏng va chạm từng viên. Chỉ đối chiếu nội dung Bài 5 trong kho.

**Git và phát hành** · Đã xác minh [fd5d3b5](https://github.com/NgVietKhang/Pottery/commit/fd5d3b54728626e561b088027315ccb4d5ab241f) trên `origin/main`. [GitHub Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51953838858) thành công. Cả năm tệp web đã sửa khớp từng byte ở đường dẫn thông thường với bản dựng cục bộ. Trên Pages ở 320 × 568, DPR 3, đã thử WebGL2 và chặn mô-đun 3D. Mở sổ khi rót nước, tải lại, trộn bằng phím, chọn sai, tải lại rồi thêm sỏi đều giữ đúng bước và ba sản phẩm cũ. Tiếp theo là [V20 · Đổ khuôn và tháo bệ](PROMPTS-3D-V2.md#v20).

### V18 · Thạch cao, nghiền mịn và silo · Đạt

**Mốc gốc** · Cây làm việc sạch. Cập nhật từ V15 đến [0cfe9b7](https://github.com/NgVietKhang/Pottery/commit/0cfe9b7b8886ef9c995aeb6b8da8cd8c40bb22d5) trên `origin/main` bằng fast-forward rồi tạo `main` theo nhánh đó. Giữ nhánh `work`. Chỉ thay khâu hoàn thiện xi măng và chi tiết chuyển tiếp ở hai đầu, giữ nháp `silicate.cement` v1, thứ tự bước và điều kiện phối nguyên liệu của bàn trộn.

**Thử lại** · Vào [03 Xi măng](https://ngvietkhang.github.io/Pottery/#xi-mang) hoặc **Trình chiếu → 6 phút → 3:55 · Tạo clinker**. Bấm **Bật khí làm nguội → Thêm thạch cao → Nghiền mịn → Chuyển vào silo → Đóng bao → Sử dụng xi măng**. Đổi góc bằng nút hình khối. Dùng mốc **4:15 · Bột xi măng** để vào thẳng khay bột trong bài mẫu. Câu hỏi và câu chốt ở mốc này tập trung vào sản xuất và bảo quản. Bao chỉ chứa bột xi măng. Theo [Bài 5](reference/Bai-5.txt), phải trộn với nước và cát mới có vữa.

**Phương án D** · Giữ nắng, cửa sổ cao và sàn của V16–V17. Nhìn chéo từ trên theo B. Hai khung dùng chung cách dựng băng, con lăn viền vàng ở đầu xả và vị trí hạt theo ba làn. Phễu nhỏ cấp thạch cao trắng xen giữa clinker nguội. Hai loại còn nguyên hạt ở bước `gypsum`, cùng xuống khe giữa hai trục rồi bột mịn theo máng ra khay. Ở silo, phần vỏ mở và vạch chia cho thấy bột dâng khi nạp, hạ khi xả. Bao dày lên dưới vòi rồi gập miệng. In nhãn lên lưới giấy có nếp gấp để tránh chữ khuyết khi nhìn xiên. Cùng hàm `sack` dựng bao ở bàn trộn. SVG dùng lại đầu băng và bao, có cặp trục, khay bột và mức silo.

**Ảnh** · Giao `V18-doi-chieu.jpg` (trên V17, dưới V18) và `V18.zip` ngoài Git. Giải nén rồi mở `V18/index.html`. Có 63 cặp trước/sau trên Chromium ở 320 × 568, 390 × 844, 1366 × 768, DPR 1, tắt âm và giảm chuyển động. Cùng dữ liệu `tests/phase3.json` và nháp 80/20 từ clinker nguội đến bàn trộn, hai góc WebGL2 và SVG, thêm trình chiếu ở 1366 × 768. Bổ sung tám khung chuyển động 3D và bốn khung 2D theo thời gian mô phỏng. Đã giải mã 138 ảnh qua HTTP cục bộ. Qua ảnh thử đã hạ điểm ngắm để thấy cả mép khay ở 320 px và thêm nền tối ở thước silo.

**Lệnh** · Chạy từ gốc repo sau khi build. Chromium 156.0.8078.79 headless, Playwright, HTTP dưới `/Pottery/`. Tệp chạy `$flat` gọi `exec /usr/bin/chromium --disable-webgl "$@"` qua `/bin/sh`.

```sh
python3 build.py
python3 -u tests/cement3d.py --chromium /usr/bin/chromium
python3 -u tests/casting3d.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/play.py --chromium /usr/bin/chromium
```

**Kết quả**

- `cement3d` đọc ma trận hạt cách nhau 10 ms mô phỏng khi nghiền. Lượt đầu chỉ có 38/39 viên clinker qua khe vì viên cuối chưa kịp đáp vào phễu. Tính lại quãng chạy từ vị trí viên xa nhất và chừa thời gian rơi. Đã khớp vị trí 39 hạt ở hai đầu chuyển cảnh, đủ 39/39 clinker và 9/9 thạch cao qua khe, hết hạt khi chỉ còn bột. So đỉnh lưới và ảnh nhãn bao sau khi gập với bao ở bàn trộn, trùng nhau. Mức bột tăng khi nạp, giảm khi xả, vẫn còn bột sau khi đóng bao. Một lượt tải lại quá ngưỡng 4 giây khi chạy đồng thời. Chạy lại với `taskset -c 0,1` đạt, giữ ngưỡng cũ.
- Mất ngữ cảnh ở máy nghiền, lỗi vẽ khi vào silo, chặn WebGL2 và chặn mô-đun đều giữ đúng bước, tiếp tục được qua SVG. Đã sửa SVG còn hiện hạt cùng bột khi giảm chuyển động và kiểm tra chiều quay hai trục. Thử thêm ở 320 × 568, chạm mô phỏng DPR 3, bật chuyển động, mở sổ ở silo, tải lại ngay từng bước từ `gypsum` đến `use`. WebGL2 và chặn cả hai mô-đun 3D đều khôi phục kết quả đã chọn, giữ hai nháp cũ và bệ trước. Lúc nhận bao, khay chưa có thành phần nào, nút trộn khóa.
- `casting3d` qua chạm bao và từng nguyên liệu, hai lựa chọn, hủy thao tác, mất focus, kéo ra ngoài, điều khiển bằng phím, sổ, ẩn tab, tạm dừng, tải lại, nháp lỗi một phần, hết dung lượng và lưu bệ. Hai bộ kiểm tra tám cỡ màn và chữ 100/125/150/200%.
- Lượt hồi quy 2D đầu tiên không tăng được tỉ lệ bằng phím khi vừa nhảy mốc. Nhãn mốc có thể hiện trước khi mô-đun xưởng tải xong. Bộ thử nay đợi thanh trượt hiện và xưởng hết trạng thái `inert`, vẫn yêu cầu phím phải tăng từ 55 lên 56. Chạy lại toàn bộ `play` đạt trên 2D và WebGL2, qua ba xưởng, hai nháp v1, làm lại từng món, ba câu ôn, PNG, cảm ứng mô phỏng, chuột, bàn phím, trình chiếu 16 và 6 mốc ở hai cỡ máy chiếu. Thoát mẫu giữ bài học sinh.
- Kiểm tra CSS tính được ở bốn bước, 320 × 568, WebGL2 và SVG. Tiêu đề, lời giải thích và nút chính có độ tương phản 12,91:1 / 6,15:1 / 9,99:1. Nút chính 296 × 54 px, nút đổi góc 48 × 48 px.

**Dung lượng** · Tại 390 × 844, mở bài 29 tệp, 927.207 byte, ước tính gzip từng tệp 256.831 byte (ngân sách 1.500.000). Tải thêm lần đầu ở 01 / 02 / 03 là 20.500 / 26.073 / 28.684 byte gzip. ZIP mặc định 392.266 byte, đã so đủ 65 tệp với bản dựng.

**Vòng đời** · Chromium ANGLE Vulkan SwiftShader, 390 × 844, DPR 1, giảm chuyển động. Sau một lượt làm nóng, mỗi vòng rời rồi mở lại từ `cooled`, đi đến `bag` và lùi về `cooled`. Các số trong bảng là tại bước đóng bao, gồm tài nguyên các máy đã dựng trong cùng lượt.

| Vòng | Lệnh vẽ / tam giác | Geometry / texture Three.js | Buffer / texture / framebuffer WebGL | Canvas / listener | Heap JS sau thu gom (byte) |
|---|---|---|---|---|---:|
| 0 | 61 / 10.010 | 209 / 12 | 868 / 16 / 3 | 5 / 74 | 5.964.664 |
| 5 | 61 / 10.010 | 209 / 12 | 868 / 16 / 3 | 5 / 74 | 6.387.408 |
| 10 | 61 / 10.010 | 209 / 12 | 868 / 16 / 3 | 5 / 74 | 6.573.284 |
| 30 | 61 / 10.010 | 209 / 12 | 868 / 16 / 3 | 5 / 74 | 7.122.944 |

Khi rời xưởng, geometry và texture của Three.js và buffer WebGL về 0. Ngữ cảnh dùng chung còn 4 texture và 3 framebuffer. Heap tăng khoảng 1,16 MB qua 30 vòng, cần theo dõi ở V23. Đứng yên và giả lập ẩn tab giữa lúc đóng bao đều không vẽ thêm trong 1 giây.

**Nhịp chuyển bước** · Chromium SwiftShader, DPR 1, bật chuyển động, hai CPU qua `taskset -c 0,1`. Bấm liên tiếp bốn nút theo thời lượng minh họa 1.750 / 1.950 / 1.700 / 1.600 ms, từ `cooled` đến `bag`. Khi chạy cùng hồi quy đo được 10,69 và 9,37 lượt rAF/s. Bảng dưới là một lượt riêng sau khi các bộ thử kết thúc. Các cặp số là trung vị / p95 tính bằng ms.

| Cỡ | Lượt rAF/s | Khoảng rAF | Xử lý bấm đồng bộ | Từ bấm tới lượt rAF đã gọi vẽ |
|---|---:|---:|---:|---:|
| 390 × 844 | 15,88 | 60,40 / 104,88 | 0,65 / 3,25 | 112,55 / 145,48 |
| 1366 × 768 | 16,43 | 50,10 / 105,29 | 0,65 / 2,75 | 204,25 / 254,57 |

Chưa đạt mục tiêu 30 lượt/s trên máy ảo. Bốn lần bấm mỗi cỡ gồm cả chi phí dựng máy lần đầu. Chưa đo độ trễ đến điểm ảnh để xác nhận phản hồi dưới 100 ms.

**Giới hạn** · Vị trí hạt, tốc độ, lượng bột và vạch mức là minh họa, không biểu thị tỉ lệ thạch cao, công suất hoặc khối lượng thực. Chưa mô phỏng va chạm giữa từng cặp hạt. Chưa thử điện thoại, máy chiếu hay GPU phần cứng. Chỉ đối chiếu Bài 5 trong kho.

**Git và phát hành** · Đã xác minh [7d9cdf3](https://github.com/NgVietKhang/Pottery/commit/7d9cdf3386181e9f43dd51be19f94f4aeebd7e20) trên `origin/main`. [GitHub Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51932739670) thành công. Cả bảy tệp web đã sửa khớp từng byte với bản dựng ở URL thông thường. Trên trang đã phát hành, chạm mô phỏng ở 320 × 568, DPR 3, mở sổ tại silo và tải lại từng bước tới bàn trộn đều đạt trên WebGL2 và khi chặn hai mô-đun cảnh. Tiếp theo là [V19 · Bàn trộn và quyết định thêm sỏi](PROMPTS-3D-V2.md#v19).

### V17 · Trống quay, clinker và làm nguội · Đạt

**Mốc gốc** · Từ [e14abe6](https://github.com/NgVietKhang/Pottery/commit/e14abe645f27f580818c18ee84eb45fb3b460bd0) trên `origin/main` sau V16. Giữ nhánh `work` ở V15. Chỉ sửa phần lò, đường ra băng tải và làm nguội. Không đổi dữ liệu, nhiệt độ, thứ tự hay điều kiện mở bước trong `cement.js` và `cement-draft.js`.

**Thử lại** · Vào [03 Xi măng](https://ngvietkhang.github.io/Pottery/#xi-mang) hoặc **Trình chiếu → 6 phút → 3:40 · Phối nguyên liệu**. Chọn **Mốc 80/20 → Nghiền nhỏ → Phối trộn → Khởi động lò quay**. Bấm **+**, **+**, **−**. Chỉ mức giữa, khoảng 1.450 °C, cho phép **Nung tạo clinker**. Dùng nút hình khối để nhìn máng và vùng cắt. Mốc lớp **3:55 · Tạo clinker** vào thẳng câu hỏi về hạt nóng. Chọn **Bật khí làm nguội** để thấy hạt chuyển xám. Sau đó vẫn phải thêm thạch cao, nghiền mịn và chuyển vào silo trước khi đóng bao, theo [Bài 5](reference/Bai-5.txt).

**Phương án D** · Dùng chung cửa sổ, nắng và sàn của khu phễu V16. Hai góc chéo theo B cho thấy đầu máng, trục lò và chỗ hạt đáp trên băng. Vỏ thép và lớp lót có mặt khép ở hai đầu và mép cắt. Giữ cửa quan sát cố định, quay mạch gạch, vòng truyền và bu lông. Bốn con lăn quay ngược chiều theo tỉ số bán kính. Dành hai dòng cho lời nhắc để khung đứng yên khi chỉnh công suất.

**Đường hạt** · Hai lưới `InstancedMesh` cho phối liệu và clinker. Tính vị trí từ trục lò sang hệ băng, giữ hạt trong lòng trống tới khi cả viên qua vành rồi cho rơi theo quỹ đạo parabol. Hạt đáp xuống ba làn và đi cùng tốc độ mặt băng. Khi bấm khí sớm, tiếp tục từ vị trí vừa vẽ, cho toàn bộ đợt cuối đáp xuống mặt băng. Trên SVG, đổi màu hạt theo bước và giảm ánh lò khi nguội. Giữ nháp `silicate.cement` v1, khi tải lại chỉ dựng lại công đoạn đã chốt.

**Ảnh** · Giải nén `V17.zip` ngoài Git và mở `V17/index.html`. Có 53 cặp trước/sau cùng `tests/phase3.json`, 80/20, tắt âm, giảm chuyển động, DPR 1. Chụp 320 × 568, 390 × 844 và 1366 × 768, hai góc WebGL2 và SVG, từ phối liệu đến thêm thạch cao, thêm mốc 3:55 trên máy chiếu. Qua ảnh thử đã chỉnh khung dọc để không cắt chân băng khi nghiêng và sửa hạt còn treo sau khi bật khí.

**Lệnh** · Chromium 156.0.8078.79 headless qua Playwright, HTTP cục bộ dưới `/Pottery/`. Tệp chạy `$flat` gọi `exec /usr/bin/chromium --disable-webgl "$@"` qua `/bin/sh`.

```sh
python3 build.py
python3 -u tests/cement3d.py --chromium /usr/bin/chromium
python3 -u tests/measure.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/play.py --chromium /usr/bin/chromium
```

**Kiểm thử**

- `cement3d` đọc ma trận từng viên cách nhau 10 ms mô phỏng. Lần đầu chỉ thấy 38/39 viên trong lòng trống. Đã lùi thời điểm nhả viên đầu. Thử lại đủ 39/39 viên qua miệng và chạm mặt băng. Khoảng hở nhỏ nhất theo bán kính bao là 0,076 với vành và 0,093 với gờ, theo đơn vị cảnh. Thành phần phát sáng về 0 sau khi bật khí. Tốc độ góc đo trên vòng truyền là 1,14 rad/s, khoảng 10,9 vòng/phút trong hoạt cảnh. Đây là tốc độ minh họa.
- Hai lượt chạy đồng thời với các bộ khác quá thời gian chờ 4 s khi đổi mốc hoặc tải lại. Chạy lại toàn bộ `cement3d` giới hạn ở hai CPU bằng `taskset -c 0,1` đạt, giữ nguyên ngưỡng. Qua ba mức công suất, nháp cũ, khôi phục phần hợp lệ, hết dung lượng, chạm DPR 3, chuột, phím, thả ngoài, mất focus, 8 cỡ màn và chữ 100/125/150/200%. Dừng khi mở sổ, ẩn tab hoặc tạm dừng trình chiếu. Thoát mẫu giữ nguyên nháp riêng.
- Mất WebGL ở lò, chặn WebGL2 hoặc mô-đun và gây lỗi vẽ lúc bật khí đều tiếp tục được trên SVG. Tại `cooled` chỉ chuyển tiếp sang `gypsum`. Không mở được đóng bao từ clinker nóng hay nguội.
- Thử chạm riêng tại 320 × 568, DPR 3, bấm tăng hai lần, giảm một lần, bật khí sớm rồi tải lại ở bước nguội và sang thạch cao. WebGL2 và khi chặn mô-đun đều giữ chiều cao cảnh 299,03 CSS px ở cả ba mức.
- Hồi quy `play` đạt trên WebGL2 và 2D, qua ba xưởng, chạm, chuột, phím, hai nháp v1, làm lại từng món, ba câu ôn, PNG và hai lộ trình 16 và 6 mốc tại cả hai cỡ trình chiếu. Trong lượt 2D, máy chủ thử ghi `BrokenPipeError` khi mất kết nối, bộ thử hoàn tất với mã 0.
- Đã giải mã 106 ảnh từ trang đối chiếu qua HTTP cục bộ và kiểm tra ZIP. Hai bước liền kề là phối liệu và thạch cao khớp từng byte với ảnh V16 ở ba cỡ trên cả hai đường hiển thị. Đã so 65 tệp trong ZIP mặc định với bản dựng.

**Vòng đời** · Chromium ANGLE Vulkan SwiftShader, 390 × 844, DPR 1, giảm chuyển động. Từ nháp ở lò, đi qua clinker, nguội, lùi về lò rồi rời và vào lại. Sau lượt làm nóng, ở vòng 0/5/10/30 đo cùng 95 lệnh vẽ, 15.286 tam giác, 84 geometry và 6 texture của Three.js. Hiệu số tạo và xóa WebGL là 350 buffer, 10 texture, 3 framebuffer. Giữ 5 canvas, 74 listener. Heap JS sau thu gom lần lượt 5.190.540 / 5.469.792 / 5.593.208 / 6.027.400 byte. Khi rời còn 0 geometry, 0 texture của Three.js và 0 buffer WebGL, 4 texture cùng 3 framebuffer của ngữ cảnh dùng chung. Heap tăng khoảng 0,84 MB sau 30 vòng, cần theo dõi ở V23. Khi đứng yên và khi giả lập ẩn tab giữa hoạt cảnh đều không vẽ thêm trong 1 giây.

| Khung 3D từ nháp lò | Lệnh vẽ | Tam giác | Geometry | Texture | Buffer WebGL |
|---|---:|---:|---:|---:|---:|
| Đủ nhiệt | 95 | 15.286 | 84 | 6 | 350 |
| Clinker nóng | 96 | 16.690 | 85 | 6 | 355 |
| Sau bật khí | 108 | 15.122 | 98 | 6 | 407 |

**Nhịp lò** · `measure` chạy đầy đủ cùng hồi quy ghi 8,9 và 6,9 lượt rAF/s, p95 lần lượt 196,7 và 311,7 ms. Đo riêng lần lượt hai bản trên cùng máy với đoạn đo lò của `measure_factory`, DPR 1, bật chuyển động, đổi công suất tám lần trong khoảng 3,2 giây mỗi cỡ. Khoảng rAF và thời gian xử lý đồng bộ tính theo ms.

| Cỡ màn | Bản | Lượt rAF/s | Khoảng rAF trung vị / p95 | JS trung vị / p95 |
|---|---|---:|---:|---:|
| 390 × 844 | V16 | 13,85 | 50,1 / 150,0 | 0,50 / 0,80 |
| 390 × 844 | V17 | 16,84 | 50,1 / 99,9 | 0,50 / 0,67 |
| 1366 × 768 | V16 | 17,72 | 50,1 / 66,72 | 0,50 / 1,91 |
| 1366 × 768 | V17 | 16,00 | 50,1 / 100,0 | 0,40 / 0,92 |

**Dung lượng** · Dựng lại sau khi chỉnh khung máy và chiều cao lời nhắc. Đo riêng bản cuối ở 390 × 844, cộng gzip theo từng tài nguyên từ mở bài qua ba xưởng.

| Chỉ số (byte) | V16 | V17 |
|---|---:|---:|
| Mở bài, 29 tệp chưa nén | 925.682 | 925.905 |
| Mở bài gzip, ngân sách 1.500.000 | 256.356 | 256.414 |
| Tải thêm 01 / 02 / 03, gzip | 20.500 / 26.073 / 25.226 | 20.500 / 26.073 / 26.814 |
| ZIP mặc định | 388.306 | 389.967 |

**Giới hạn** · Nhịp gọi lại trên SwiftShader dưới mục tiêu 30, p95 ở màn rộng cao hơn V16 trong lượt đo riêng. Chưa đo GPU phần cứng, độ trễ đến điểm ảnh, điện thoại hoặc máy chiếu thật. Quỹ đạo hạt và độ nóng là minh họa, chưa mô phỏng va chạm giữa từng cặp hạt hay truyền nhiệt thực. Chỉ đối chiếu Bài 5 trong kho.

**Git và phát hành** · Đã xác minh [a006c20](https://github.com/NgVietKhang/Pottery/commit/a006c208533ae2fca21ecbb287fcfb3a545a4355) trên `origin/main`. [GitHub Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51929655848) thành công. Ba tệp `factory-scene.js`, `factory.js`, `cement.css` khớp từng byte với bản dựng. Thử lại trên trang đã phát hành với chạm mô phỏng 320 × 568, DPR 3, ba mức công suất, bấm khí sớm, tải lại và thêm thạch cao, đạt trên WebGL2 và khi chặn mô-đun. Tiếp theo là [V18 · Thạch cao, nghiền mịn và silo](PROMPTS-3D-V2.md#v18).

### V16 · Nhà máy và phễu định lượng · Đạt

**Phạm vi** · Nhánh `work` sạch tại `95a2df9`. Sau khi lấy 6 commit mới, tạo nhánh `main` theo `origin/main` ở `33b29b2` (V15). Chỉ làm `ratio → crushed → mixed`. Giữ dữ liệu `silicate.cement` v1, điều kiện `inRange` và thành phẩm đã lưu. Không đưa vật liệu trộn bê tông vào đây.

**Phương án D** · Dùng góc cao của B nhìn vào cả hai phễu, qua hai cặp trục có răng và máng dốc tới khay. Góc thứ hai nhìn từ phía trái. Khung thép sơn xanh, chân bê tông, đường ống và ánh cửa sổ cao theo A. Gộp các thanh cùng vật liệu, dựng riêng gian định lượng khi cần. Tới lò quay mới dựng gian sau. Chỉ dò tia vào phễu. Khi kéo trên 3D, giảm số điểm ảnh nếu máy chậm và trả độ nét lúc thả.

**Định lượng** · Một khối thô minh họa 1% khối lượng mẻ. Tạo trước vị trí của hai cụm, thay số khối hiện ra theo `limestone` và `100 - limestone`. Khi nghiền, rút dần nguyên liệu, cho hạt đi theo hai máng, giữ bột ở hai khay riêng. Kích thước tuyến tính của đống bột 3D tỉ lệ với căn bậc ba phần khối lượng. Khi phối trộn, dồn hai phần vào khay chung và quay cánh trộn. Bản SVG dùng cùng phần khối lượng để chia hai đống bột. Đây là mô hình minh họa, không mô phỏng khối lượng riêng hay va chạm từng hạt.

**Cách thử** · Mở [03 Xi măng](https://ngvietkhang.github.io/Pottery/#xi-mang) hoặc **Trình chiếu → 6 phút → 3:40 · Phối nguyên liệu**. Kéo lên trên phễu để tăng phần của nó, bấm để tăng 5 điểm phần trăm, hoặc dùng hai nút tên nguyên liệu, thanh trượt, phím mũi tên và **Mốc 80/20**. Áp dụng cả trên 2D. Theo [Bài 5](reference/Bai-5.txt), nguyên liệu thô gồm khoảng 80% đá vôi và 20% đất sét. Thử **Nghiền nhỏ → Phối trộn → Khởi động lò quay**. Công suất ban đầu vẫn thấp. Thoát trình chiếu để về nháp riêng.

**Ảnh** · Giải nén `V16.zip` ngoài Git, mở `V16/index.html`. Có 47 cặp trước/sau ở 320 × 568, 390 × 844 và 1366 × 768, DPR 1, giảm chuyển động và tắt âm. Dùng `tests/phase3.json` từ chậu đã lưu qua 55/45, 80/20, nghiền, trộn và lò quay. Cùng lựa chọn góc ở hai bản, thêm mốc lớp 3:40 trên máy chiếu. Thêm hai khung WebGL2 có chuyển động khi nghiền và phối trộn. Khi so ảnh, đã dời khung máy để nút đổi góc không đè lên miệng phễu ở 320 px. Giữ chỗ cho hai dòng hướng dẫn để cảnh không nhảy 23 px ở 390 và 430 px khi tỉ lệ vừa đạt.

**Lệnh** · Chromium 156.0.8078.79 headless qua Playwright, HTTP cục bộ dưới `/Pottery/`. `$flat` là đường dẫn đến tệp thực thi tạm gọi `exec /usr/bin/chromium --disable-webgl "$@"` bằng `/bin/sh`.

```sh
python3 build.py
python3 -u tests/cement3d.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
```

**Kết quả**

- `cement3d` kiểm tra kéo và bấm ở 76/24, 77/23, 80/20, 83/17 và 84/16. Cho nghiền ở ba mốc giữa. Kiểm tra thêm 0/100 và 100/0, số khối trong từng phễu 3D, vị trí hai đống trong SVG, chiều cao cảnh, nháp sau khi thả, đổi góc, mở sổ giữa thao tác và tải lại cả hai bước sau. Đã sửa phép đo để gắn lại bộ đếm lưới sau mỗi lần tải trang.
- Qua chạm DPR 3, hai ngón, thả ngoài, hủy kéo, mất focus, xoay ngang, 8 kích thước và chữ 100/125/150/200%. Vùng bấm từ 48 × 48 CSS px. Chặn WebGL2 hoặc mô-đun vẫn chơi tiếp. Mất ngữ cảnh giữa lúc kéo trả về 80/20 đã chốt. Lỗi vẽ ở bước nghiền chuyển sang 2D tại đúng bước. Thử nháp xi măng v1, hỏng từng phần, hết dung lượng và giữ bệ cũ.
- Khi thử riêng thao tác vuốt trên nhãn SVG, Chromium phát `pointercancel` sau lần di chuyển đầu tiên. Đã giới hạn `touch-action:none` ở SVG bước định lượng, chỉ nhận sự kiện trên hình phễu. Thử lại bằng CDP ở DPR 3 từ 55% lên 80%, đi qua nghiền, phối trộn đến lò và tải lại ở mỗi bước, trên WebGL2 và khi chặn mô-đun.
- `play` qua cả WebGL2 và 2D, 16 và 6 mốc trình chiếu bằng phím, sổ tay, trở về nháp riêng, bốn khóa lưu trữ, hai nháp v1, làm lại một món, ba xưởng, ba câu ôn và xuất PNG. Trong lúc chạy hồi quy đã dựng lại sau khi cố định chiều cao, tránh nút đổi góc, sửa vuốt SVG và tản hạt rơi để tránh tạo vòng trên máng. Chạy lại trọn `cement3d` trên bản cuối.
- Đã giải mã 96 ảnh trong trang đối chiếu qua HTTP cục bộ và kiểm tra ZIP. Ảnh chậu trước khi vào 03 và lò quay sau khi phối trộn khớp từng byte ở cả ba kích thước trên hai đường hiển thị.

**Dung lượng** · Đo ở 390 × 844, DPR 1, từ mở bài qua 01 → 02 → 03. Gzip cộng theo từng tài nguyên trên cùng danh sách URL. Cả 65 tệp trong ZIP khớp bản dựng mặc định.

| Chỉ số (byte) | V15 | V16 |
|---|---:|---:|
| Mở bài, 29 tệp chưa nén | 925.427 | 925.682 |
| Mở bài gzip, ngân sách 1.500.000 | 256.214 | 256.356 |
| Tải thêm 01 / 02 / 03, gzip | 20.500 / 26.073 / 22.930 | 20.500 / 26.073 / 25.226 |
| ZIP mặc định | 385.866 | 388.306 |

**Vòng đời** · Playwright trên ANGLE Vulkan SwiftShader, 390 × 844, DPR 1, giảm chuyển động. Sau hai vòng làm nóng, đi qua nghiền và phối trộn, trở về tỉ lệ, `leave()` rồi `resume()`. Tại 0/5/10/30 vòng, mỗi khung 80/20 dùng 116 lệnh vẽ, 10.702 tam giác, 99 geometry, 6 texture theo Three.js. Khi rời, hai bộ đếm tài nguyên của Three.js về 0. Hiệu số tạo và xóa WebGL ở phễu là 426 buffer, 10 texture và 3 framebuffer. Giữ 5 canvas, 164 listener. Heap JavaScript sau thu gom là 6.792.284 / 6.979.740 / 7.089.532 / 7.294.092 byte. Heap tăng khoảng 0,50 MB, cần theo dõi ở V23. Đứng yên và giả lập ẩn tab đều không vẽ thêm trong một giây.

**Nhịp kéo phễu** · Khi chạy cùng các bộ thử, ghi nhận 11,15 và 10,78 lượt gọi lại mỗi giây ở hai cỡ. Đo riêng lần lượt bản trước và sau trên cùng máy, DPR 1, giảm chuyển động, bắt đầu ở 80/20. Nhấn chuột trên phễu trái, gửi 60 sự kiện `pointermove` trong trang, mỗi lần cách nhau một `requestAnimationFrame`. Mỗi lượt có 60 lần vẽ. Hai cột thời gian tính bằng mili giây.

| Kích thước | Bản | Lượt rAF/s | Khoảng giữa hai lượt, trung vị / p95 | Xử lý sự kiện đồng bộ, trung vị / p95 |
|---|---|---:|---:|---:|
| 390 × 844 | V15 | 13,00 | 66,7 / 116,7 | 0,30 / 0,62 |
| 390 × 844 | V16 | 20,93 | 50,0 / 66,7 | 0,35 / 1,32 |
| 1366 × 768 | V15 | 6,04 | 166,6 / 200,0 | 0,30 / 1,00 |
| 1366 × 768 | V16 | 21,95 | 50,0 / 50,1 | 0,30 / 0,60 |

**Giới hạn** · Nhịp gọi lại trên SwiftShader còn dưới mục tiêu 30. Chưa đo thời gian từ chạm tới điểm ảnh, GPU phần cứng, điện thoại hoặc máy chiếu thật. Chỉ đối chiếu nội dung với Bài 5 trong kho.

**Git và phát hành** · Đã đối chiếu [f61660e](https://github.com/NgVietKhang/Pottery/commit/f61660e0a186ae8b241e05b52340184432d4a80d) trên `origin/main`. [GitHub Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51926299689) thành công. Sáu tệp web thay đổi khớp từng byte với bản dựng qua `curl`. Trên trang đã phát hành ở 390 × 844, DPR 3, thử kéo từ 55/45 đến 80/20, nghiền, phối trộn, sang lò, tải lại từng bước và kiểm tra nút nung còn khóa. Đạt trên WebGL2 và khi chặn `factory-scene.js`. Tiếp theo là [V17 · Trống quay, clinker và làm nguội](PROMPTS-3D-V2.md#v17).

### V15 · Kính soi và lát cắt 3D · Đạt

**Phạm vi** · Nhánh `work` sạch ở V12, cập nhật bằng fast-forward tới `31e435f` trên `origin/main` (V14). Chỉ đổi `fired → inspect → done`. Giữ trình tự Bài 5 trên chậu này. Vẽ trên thân đã khô, phủ men thủy tinh mỏng, nung, chờ nguội rồi soi. Không suy công thức men từ màu vẽ.

**Phương án D** · Giữ men ngà, cửa chớp và ánh sáng trái của A trên chậu. Kính phóng to nét tại tâm vòng tròn. Đọc trực tiếp lớp mực 800 × 800 sau tẩy, ưu tiên nét gần tâm đủ rõ khi soi tự động. Lát cắt nằm cạnh chú giải HTML, ghi “Hình phóng đại, không theo tỉ lệ.” Hai góc máy dưới đèn trắng cho thấy thân gốm, lớp màu nếu có và men trong. Khi soi chỗ tẩy hoặc nền trơn, bỏ khối màu, hạ men sát thân và ghi “Không có nét”. Nếu toàn bộ chậu trơn, chỉ soi tự động mới hiện sóng lam có nhãn “Mẫu” và “Hình vẽ mẫu”. Chạm vào thân luôn đọc bài thật. Không thêm nét minh họa vào chậu hay ảnh.

**Cách thử** · Vào **Trình chiếu → 3 phút → 1:15 · Soi lớp men → Soi tự động**. Chạm lát cắt để đổi góc, chạm hoặc kéo qua hoa văn để so với chỗ trống. Có thể Tab đến chậu, di chuyển bằng mũi tên, giữ Shift để đi bước nhỏ, chọn bằng Enter hoặc phím cách. **Bản học sinh** trả về bài riêng. Trong bài riêng, nháp giữ điểm soi tay `spot` theo hệ 0–4000. Chỉ **Lưu cho góc xanh** ở cuối bước soi mới thay thành phẩm. Tải lại sau khi lưu vẫn giữ nguyên nét và tẩy.

**Kết xuất** · `paint-scene.js` dùng renderer của bàn vẽ với một render target 360 × 216, chỉ vẽ lại mẫu khi màu hoặc góc thay đổi. Đọc ảnh sang Canvas 2D cạnh chú giải. Khôi phục đích vẽ trong `finally` để trả viewport và scissor về chậu. Dọn geometry, vật liệu, texture và bộ đệm khi rời. Nếu không thể vẽ 3D thì hiển thị sơ đồ hai hoặc ba lớp cùng dữ liệu và chữ. Khi đang kéo mà mất phép chiếu, giữ điểm đã chốt trước đó và cho chọn tiếp bằng 2D.

**Ảnh** · Giải nén `V15.zip` ngoài Git và mở `V15/index.html`. Có 54 cặp cùng góc trước/sau, thêm ba ảnh góc thứ hai của lát cắt. Dùng `tests/phase2.json` với sen lam, lá ngọc, sóng vàng, nét san hô có khe tẩy. Ca chậu trơn bỏ các nét, mốc lớp dùng bài mẫu riêng. 320 × 568, 390 × 844 và 1366 × 768, DPR 1, tắt âm, giảm chuyển động. WebGL2 và Chromium tắt WebGL. Đối chiếu từ lò trống, sau nguội, tự soi, nét, khe tẩy, nền, chậu trơn đến lưu và mốc 1:15.

**Lệnh** · Chromium 156.0.8078.79 headless bằng Playwright, HTTP cục bộ dưới `/Pottery/`. `$flat` là đường dẫn đến tệp thực thi tạm gọi `exec /usr/bin/chromium --disable-webgl "$@"` bằng `/bin/sh`.

```sh
python3 build.py
python3 -u tests/paint3d.py --chromium /usr/bin/chromium
python3 -u tests/kiln.py --chromium /usr/bin/chromium
python3 -u tests/garden3d.py --chromium /usr/bin/chromium --photos ../scratch/garden
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/release.py --minutes 3 --chromium /usr/bin/chromium
```

**Kết quả**

- `paint3d` bổ sung đọc màu mặt trước lát cắt và kiểm tra không còn san hô ở khe tẩy, hai góc khác nhau và ảnh WebGL của chậu không đổi, viewport toàn khung, scissor tắt. Thử thả ngoài, mất focus, mở sổ, tải lại, lỗi khi vẽ lát cắt, mất ngữ cảnh, chặn mô-đun, tắt WebGL2 và chậu tẩy hết. Giữ hai dáng, bốn màu, chuột, phím, cảm ứng DPR 3, phủ men, lò và lưu.
- `kiln` qua chỉnh gió, giữ nhiệt, làm nguội, tải lại ở các nhịp và kiểm tra thành phẩm cũ tại `fired`. `garden3d` qua `phase3.json`, hai góc, đổi từng món, vùng tẩy, tên và PNG 1080 × 1350 kể cả khi mất WebGL hay thiếu mô-đun.
- `play` thử ba xưởng, 16 và 6 mốc, nháp v1, nháp lỗi, chặn lưu, bốn khóa dữ liệu, trở lại bài riêng, làm lại một món, ôn bài và xuất ảnh. `release` từ ZIP mặc định qua 6 mốc, đến soi sau 75,37 giây, tới Góc xanh sau 140,30 giây, hết bài sau 180,26 giây. Không lỗi console hay tải tài nguyên ngoài.
- Lúc thử ở 320 × 568, nhãn dài làm khuất 13 px cuối nút. Đã chỉnh tỉ lệ hai cột. Kiểm tra tám kích thước, nút từ 48 × 48 CSS px, chữ 100/125/150/200%. Trên nền ngà, tương phản tính từ CSS của chú giải 12,91, chú thích 6,15, biểu tượng đổi góc 9,26 và nét focus 6,27. Bộ `play` 2D phát hiện ID viền kính trùng với `clipPath` của phễu. Đã đổi riêng thành `lensRim` và dựng lại.

**Chạy lại** · Đã kiểm tra thêm bằng Playwright từ `phase1.json` ở xem men qua lò, soi, tải lại, lưu rồi nạp lại với `spot` sai kiểu trên cả hai đường. Dữ liệu v1 chuyển sang v2, giữ nguyên dãy nét. Phép thử lỗi vẽ lúc nhấn xuống được chỉnh để xác minh cử chỉ dở bị hủy và lần chạm kế tiếp thực hiện được. Một lượt `paint3d` quá hạn chờ tải bước vẽ trong lúc dựng lại. Lượt `play` WebGL2 chạy cùng nhiều bộ dừng ở kiểm tra tạm dừng đóng rắn. Chạy lại trọn `paint3d` và cả hai lượt `play` sau khi đổi ID đều đạt. Không đổi thời hạn hoặc logic xi măng. `kiln`, `garden3d` và diễn tập 3 phút đã đạt trước khi đổi ID. Ảnh sau lấy từ bản cuối. Đã giải mã đủ 111 ảnh trong trang đối chiếu qua HTTP cục bộ và kiểm tra ZIP.

**Dung lượng** · Trình thử Playwright riêng ở 390 × 844, DPR 1, đi từ mở bài qua 01 → 02 → 03. Đếm tệp đã gọi, cộng gzip từng tệp của hai bản trên cùng danh sách URL nội bộ. Chưa tính tiêu đề HTTP.

| Chỉ số (byte) | V14 | V15 |
|---|---:|---:|
| Mở bài, 29 tệp chưa nén | 923.646 | 925.427 |
| Mở bài gzip, ngân sách 1.500.000 | 255.815 | 256.214 |
| Tải thêm 01 / 02 / 03, gzip | 20.500 / 25.827 / 22.930 | 20.500 / 26.073 / 22.930 |
| Mở thẳng nháp soi, 39 tệp gzip | 278.273 | 280.076 |
| ZIP mặc định, 65 tệp | 384.066 | 385.866 |

**Vòng đời** · ANGLE Vulkan SwiftShader. Mở nháp ở nét san hô, gọi `leave()` rồi `resume()` của xưởng gốm và đổi góc lát cắt. Khung riêng của mẫu có màu dùng 4 lệnh, 432 tam giác. Ở 0/5/10/30 vòng sau làm nóng, 41 geometry, 12 texture theo Three.js, 168 buffer, 16 texture và 4 framebuffer theo lượt tạo trừ lượt xóa của WebGL, 5 canvas trong DOM và 131 listener. Khi rời, geometry và texture do Three.js đếm về 0. Heap JS sau thu gom lần lượt 5.510.888 / 5.890.076 / 6.170.948 / 6.510.360 byte. Heap còn tăng, cần theo dõi ở V23. Đứng yên và mô phỏng ẩn tab đều có 0 lần kết xuất thêm trong một giây.

**Nhịp kéo kính** · Dùng Playwright đi qua lại 60 lần di chuyển chuột trên nét san hô và khe tẩy ở từng cỡ, song song với `play`. Đo khoảng giữa các lần gọi `requestAnimationFrame` và thời gian xử lý đồng bộ sự kiện `pointermove` trên chậu. Các cột thời gian dùng mili giây.

| Cỡ | Lượt rAF/s | Khoảng rAF trung vị / p95 | Xử lý đồng bộ trung vị / p95 |
|---|---:|---:|---:|
| 390 × 844 | 57,3 | 16,7 / 16,8 | 2,20 / 14,99 |
| 1366 × 768 | 58,7 | 16,7 / 16,8 | 2,40 / 19,32 |

**Giới hạn** · Đây là nhịp gọi lại trên máy ảo. Chưa đo thời gian đến khi màn hình hiển thị điểm ảnh, toàn bộ bộ nhớ GPU, điện thoại hay máy chiếu thật. Chưa đối chiếu SGK ngoài tệp Bài 5 của kho.

**Git và phát hành** · Xác minh [4deca62](https://github.com/NgVietKhang/Pottery/commit/4deca6297fae608985d104c1b5616b69d48f0f09) trên `origin/main`. [Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51921443790) thành công. Bảy tệp web đã đổi khớp từng byte với bản dựng khi tính cả thuộc tính đường dẫn học sinh trong `index.html`. Trên [trang đang chạy](https://ngvietkhang.github.io/Pottery/#gom) ở 390 × 844, thử nháp sau nung có nét san hô và khe tẩy, soi tự động, đổi góc 3D, soi khe bằng Enter, tải lại, kiểm tra chậu cũ rồi lưu. Chặn `paint-scene.js` và thử lại bằng 2D. Tiếp theo là [V16 · Nhà máy và phễu định lượng](PROMPTS-3D-V2.md#v16).

### V14 · Lò gạch và cửa gió · Đạt

**Phạm vi** · Cây làm việc sạch ở V12. Lấy `origin/main` mới nhất tại `a847834` (V13), giữ nguyên nhánh `work`. Chỉ thay bước `firing`. Giữ `app/kiln.js`, nhịp ổn định, giữ nhiệt, làm nguội, cấu trúc nháp, hai dáng và thành phẩm trước đó. Theo Bài 5, chậu đã khô, vẽ dưới men, tráng lớp men thủy tinh mỏng rồi nung, để nguội trước khi soi. Dùng mức tương đối cho mô phỏng. Không gán °C chung cho gốm.

**Phương án D** · Giữ gạch đất nung ấm và ánh ngày từ trái của A. Thêm các hàng gạch so le trong lòng vòm, hai đà và 11 song đỡ thanh củi, vân mặt cắt, núm đồng, cửa trượt và nan nằm trong hốc gang. Chậu trên kệ, hai hàng lửa dạng khối và than ở buồng dưới. Thay bốn đèn tầm xa bằng hai nguồn ngắn dưới kệ. Ánh hắt theo mức nhiệt, rõ nhất trên gạch sát lửa và chân chậu. Bản 2D cũng có vỉ, củi, khe thay đổi theo núm và ánh hắt ở buồng dưới. Tăng tương phản thước và viền nút gió. Không thêm tài nguyên ngoài.

**Cách thử** · Từ **02 Gốm → Tráng men → Phủ tự động → Nung chậu** hoặc **Trình chiếu → 6 phút → 2:50**. Đổi góc nhìn khi lò còn trống. Chạm đống củi hoặc bấm **Thêm củi**. Bấm **+** hai lần tới **Lớn**, kiểm tra **Giữ nhiệt** bị khóa. Bấm **−** về **Vừa**, chờ **Đủ nhiệt**, giữ rồi đợi nguội. Ra khỏi mức vừa thì phải ổn định lại. Tải lại bắt đầu từ đầu nhịp đã lưu. Đến màn soi vẫn giữ thành phẩm cũ.

**Ảnh** · Giải nén `V14.zip` ngoài Git, mở `V14/index.html`. Đã kiểm tra đủ 90 ảnh, lọc theo cỡ, đường hiển thị và nhịp. 45 cặp trước/sau cùng góc ở 320 × 568, 390 × 844, 1366 × 768, DPR 1, tắt tiếng, giảm chuyển động. Dùng `tests/phase2.json` đặt về xem thử men, dáng Loe với sen, lá, sóng, vệt san hô và khe tẩy. Có góc nhìn thẳng, lò trống, yếu, quá mạnh, đủ nhiệt, nguội 70% thời gian, bước trước, sau và mẫu lớp riêng. Chặn mô-đun lò để chụp 2D. Khi xem ảnh phát hiện xoay vân làm lệch trục củi và cắt mất một đầu ở 390 px. Đã sửa để xoay quanh trục dọc cục bộ rồi chụp lại.

**Lệnh** · Chromium 156.0.8078.79 headless qua Playwright, HTTP cục bộ dưới `/Pottery/`. `$flat` là tệp thực thi tạm chạy `exec /usr/bin/chromium --disable-webgl "$@"` qua `/bin/sh`.

```sh
python3 build.py
python3 -u tests/kiln.py --chromium /usr/bin/chromium
python3 -u tests/paint3d.py --chromium /usr/bin/chromium
python3 -u tests/measure.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/play.py --chromium /usr/bin/chromium
```

**Kết quả**

- `kiln` thử hai cách thêm củi, chạm đúp, phím, gió trước củi, tăng quá rồi giảm, rời mức đủ, hai góc, chọn xưởng, ẩn tab, về xem men, mẫu lớp và trả lại bài riêng. Bổ sung tải lại ở lò trống, yếu, ổn định, quá mạnh, đủ nhiệt, giữ và nguội bằng đồng hồ thử có kiểm soát bên cạnh hành trình chạy theo thời gian thật. Đo kênh đỏ trên gạch trái theo tọa độ chiếu. Từ thấp đến cao là lò trống, nguội 70%, yếu, đủ, quá mạnh. So vùng miệng và thân trên giữa lò trống và gió lớn thấy khớp. Thử mất ngữ cảnh, lỗi vẽ sau khi đã thêm củi, chặn WebGL2 hoặc Three.js, phần nháp lò sai và tiếp tục bằng 2D.
- `paint3d` qua hai dáng, bốn màu, tẩy, phím, cảm ứng DPR 3, phủ men, sửa, nung, soi, lưu, chậu trơn, chặn mô-đun và lỗi giữa thao tác. Mặt sau và tẩy hết đều có 0 điểm khác so với chậu trơn theo ngưỡng của bộ thử.
- Kiểm tra riêng bằng Playwright với `phase1.json` từ xem men, cả 3D và 2D. Qua tám kích thước từ 320 × 568 tới 1920 × 1080, chữ 100/125/150/200%, nút tối thiểu 48 × 48 CSS px. Thử thả ngoài, chuyển focus khi giữ phím cách, bấm củi bằng chuột, im lặng, chuyển nháp v1 sang v2 và giữ nét đến khi soi. Tương phản tính từ màu CSS của chữ trạng thái thường và đủ nhiệt lần lượt 6,50 và 9,26 trên nền ngà. Vạch nhiệt cam, đỏ và lam so với rãnh lần lượt 4,05, 3,96 và 7,59.
- `play` đạt trọn bộ trên WebGL2 và khi tắt WebGL. Thử 16 và 6 mốc, sổ tay giữa lần giữ nhiệt, thoát mẫu, bốn khóa lưu riêng, nháp v1, nháp hỏng và chặn lưu, cảm ứng, ba xưởng, làm lại một món, ôn tập và PNG. Lượt tắt WebGL chạy trước sửa xoay trục củi 3D. Đã chạy lại `kiln`, `paint3d` và kiểm tra riêng nháp v1 trên bản cuối. Trong lượt `measure`, phần lò chạy sau lần dựng cuối.

**Đo** · ANGLE Vulkan SwiftShader, DPR 1 cho lò. Cộng gzip từng tệp, không tính bộ ảnh vào gói chạy. `measure` mở ba xưởng theo thứ tự 01 → 02 → 03. Mở bài V14 có 29 tệp, 923.646 byte, 255.815 byte gzip trong ngân sách 1.500.000. Ba xưởng lần lượt tải thêm 20.500 / 25.827 / 22.930 byte gzip. Kiểm tra cả 65 tệp trong từng ZIP khớp thư mục dựng.

| Chỉ số | V13 | V14 |
|---|---:|---:|
| Mở thẳng nháp vẽ, byte gzip | 278.085 | 278.273 |
| Tải thêm từ nháp vẽ tới lò, byte gzip | 5.634 | 6.937 |
| ZIP web, byte | 382.575 | 384.066 |
| Lệnh vẽ / tam giác, khung toàn cảnh khi có lửa | 46 / 32.458 | 32 / 39.502 |
| Lệnh vẽ / tam giác, khung chỉ đổi dáng lửa | 46 / 32.458 | 30 / 11.082 |
| Geometry / texture / bộ đệm khi có lửa | 13 / 6 / 55 | 14 / 6 / 60 |

**Chi phí vẽ** · V14 gộp 16 ngọn lửa trong một lần vẽ. Khi chỉ lửa chuyển động, giữ phần hình ngoài buồng đốt và bỏ tam giác của chậu, mái vòm. Đối chiếu khung cắt và toàn cảnh cùng thời điểm ở 390 × 844, gió lớn, không thấy điểm ảnh RGB khác. Dùng lại cơ chế hạ độ phân giải sau ba khung chậm liên tiếp. Đứng yên khi chưa nhóm và giả lập ẩn tab khi lửa cháy đều có 0 lần vẽ thêm trong một giây.

**Vòng đời** · Ngoài `measure` ở 0/5/10, chạy lại phần lò bằng trình thử tạm tới 30 vòng **Xem thử men → Nung chậu → Thêm củi → Quay lại**, bật giảm chuyển động cho vòng lặp. Đếm lần tạo trừ lần xóa bộ đệm WebGL. Khi về bàn men ở cả bốn mốc, hai bản còn 156 bộ đệm, 4 canvas trong DOM và 130 bộ lắng nghe. Các geometry và texture lò đã vẽ đều nhận lệnh giải phóng. Heap JS sau thu gom ở 0/5/10/30 lần lượt là 5.970.496 / 6.255.800 / 6.453.128 / 6.820.712 byte (V13) và 6.008.180 / 6.284.920 / 6.535.696 / 6.886.944 byte (V14). Heap vẫn tăng ở cả hai bản, cần theo dõi ở V23. Chưa đo toàn bộ bộ nhớ GPU.

**Lỗi khi thử** · Hai lượt `kiln` quá hạn khi chờ sang soi sau tải lại nhịp nguội. Mốc đầu đã khôi phục đúng và nút vẫn khóa. Riêng chỗ này dùng thời hạn mặc định 10 giây của trang thử thay cho hàm chờ 4 giây để bao gồm cả thời gian dựng lại cảnh và 2,1 giây nguội. Thêm kiểm tra ở 649/650 ms ổn định và 499/500 ms giữ, nguội khi giảm chuyển động. Không chỉnh đồng hồ trong ứng dụng.

**Giới hạn** · Đo riêng phần đổi gió của `measure_kiln` trên hai bản cùng máy, sau khi các bộ khác kết thúc. Cùng nháp, bật chuyển động, tám lần đổi gió mỗi cỡ. Khoảng giữa các lần gọi lại và thời gian xử lý sự kiện JS tính bằng ms.

| Bản và cỡ | Lượt rAF/s | Khoảng rAF trung vị / p95 | JS đồng bộ trung vị / p95 |
|---|---:|---:|---:|
| V13 · 390 × 844 | 3,5 | 258,4 / 481,6 | 3,95 / 7,04 |
| V14 · 390 × 844 | 20,9 | 33,3 / 150,0 | 3,00 / 10,38 |
| V13 · 1366 × 768 | 12,7 | 49,9 / 183,3 | 2,85 / 4,28 |
| V14 · 1366 × 768 | 16,2 | 33,3 / 183,3 | 4,60 / 7,89 |

Khi chạy cùng bộ khác, `measure` ghi V14 chỉ 5,9 và 3,1 lượt/s. Tải máy ảo dao động mạnh. Chưa đạt mục tiêu 30 lượt/s trên SwiftShader. Chưa đo độ trễ tới khi ảnh hiện ra trên màn hình hay thử điện thoại và máy chiếu vật lý.

**Git và phát hành** · Đã xác minh [7b352ca](https://github.com/NgVietKhang/Pottery/commit/7b352cac81728c00a9c14f709fd62deb624dde8a) trên `origin/main`. [Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51917949087) thành công. Đối chiếu `kiln-scene.js`, `firing.js`, `kiln.css` và `index.html` trên [web](https://ngvietkhang.github.io/Pottery/#gom) khớp từng byte với bản dựng sau khi thay thuộc tính đường dẫn học sinh ở index theo `build.py`. Dùng nháp thử ở 390 × 844 trên Pages, phủ men, thêm củi, tăng quá, giảm, giữ và chờ tới màn soi trên WebGL2 rồi chặn riêng mô-đun lò để thử lại bằng 2D. Tiếp theo là [V15 · Kính soi và lát cắt 3D](PROMPTS-3D-V2.md#v15).

### V13 · Phủ men trên mặt cong · Đạt

**Phạm vi** · Nhánh sạch ở V08, cập nhật bằng fast-forward tới `95a2df9` trên `origin/main`. Chỉ đổi bước tráng và xem thử. Theo Bài 5, vẽ trên thân mộc đã khô, tráng một lớp men thủy tinh mỏng rồi nung, để nguội và soi. Giữ nội dung bài, luật nhiệt, nháp v1/v2, tọa độ 0–4000, hai dáng và thành phẩm cũ đến khi xác nhận lưu.

**Phương án D** · Giữ gỗ và cửa chớp A ở bàn vẽ. Trước đây men luôn đi từ miệng xuống. Nay lấy điểm chạm trên lưới ở hệ tọa độ chậu. Ước lượng khoảng cách bằng cung ở bán kính trung bình, chênh lệch bán kính và độ cao. Vùng ướt đổi độ bóng Phong, phản chiếu hai ô cửa phía trái theo pháp tuyến và độ phủ. Giảm lóa theo độ đục của mực. Lớp trong không ghi lên Canvas. Dùng lại cùng lưới, không thêm texture, renderer hay khóa lưu. Bản 2D cắt lớp sáng SVG theo vòng tròn từ điểm chạm và theo biên chậu.

**Thao tác** · Vào **02 Gốm → Vẽ lên chậu**, vẽ một vệt san hô bên trái, tẩy giữa nét rồi bấm **Tráng men**. Giữ ngón ở bụng, vuốt lên khoảng một phần tư chiều rộng khung vẽ và dừng để xem mép men. Thả khi đã đi ít nhất 38 đơn vị trên khung 400 để phủ nốt từ mép hiện tại. Nhấc sớm, mất con trỏ, đổi hướng hoặc mở sổ giữa cử chỉ thì bỏ phần thử. **Phủ tự động** bắt đầu ở vai trái. Giảm chuyển động bỏ qua nhịp trải nốt 460 ms. **Vẽ tiếp** trả về đúng tranh, **Nung chậu** đưa cùng dáng và nét vào lò. Mốc lớp ở **Trình chiếu → 6 phút → 2:50**.

**Ảnh** · Giải nén `V13.zip` ngoài Git và mở `V13/index.html`. 54 cặp ảnh cùng góc ở 320 × 568, 390 × 844 và 1366 × 768, DPR 1, tắt tiếng, giảm chuyển động. Dùng `phase2.json` với cùng bộ sóng, sen, lá, hai đường màu và khe tẩy. So thân mộc, chạm ở (148, 211), vuốt lên 97,5 đơn vị và phủ hết. Mốc nửa tính theo đường vuốt, không đo diện tích. Có cả màn vẽ, xoay xem 3D, lò và mẫu riêng của lớp. Đồng hồ trình chiếu chạy lúc chụp.

**Sửa lỗi khi đối chiếu** · Ở V12, một đường cọ lớn qua hai điểm vẽ theo từng khung khác bản đọc từ nháp ở mép khử răng cưa. So kênh alpha trên Canvas 800 × 800 ngay trước khi tráng thấy 56 điểm khác ở Tròn, 50 ở Loe. V13 phát lại danh sách nét một lần khi bấm **Tráng men**, cùng cách với lò. Không thay các tọa độ hay thao tác tẩy. Ảnh dùng nét đã phục hồi từ nháp, chụp trước sửa này và trước khi điều chỉnh hiệu năng khi vuốt.

**Lệnh kiểm tra** · Chromium 156.0.8078.79 headless qua Playwright, HTTP cục bộ dưới `/Pottery/`. `$flat` là tệp thực thi tạm gồm `#!/bin/sh` và `exec /usr/bin/chromium --disable-webgl "$@"`.

```sh
python3 build.py
python3 -u tests/paint3d.py --chromium /usr/bin/chromium
python3 -u tests/kiln.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
```

**Kết quả**

- `paint3d` thử hai điểm phủ cách nhau 144 đơn vị. Cùng độ dài vuốt, chỉ phía chạm đổi màu bề mặt. So Canvas mực khi bắt đầu tráng, giữa lần vuốt, phủ hết và tải lại. Đối chiếu màu san hô và nền lộ trong khe tẩy trên WebGL2. So toàn khung chậu khi vuốt và khi bấm phủ tự động. Kiểm tra cả hai dáng qua sổ tay, xoay máy, sửa tranh, đưa vào lò, soi và lưu. Thử tám kích thước, chữ 100–200%, vùng bấm tối thiểu 48 × 48 CSS px.
- Chặn WebGL2 hoặc mô-đun bàn vẽ thì vuốt và phủ tự động bằng 2D. Thử mất ngữ cảnh và lỗi kết xuất giữa nét hoặc giữa lần phủ. Không tự chuyển bước khi lỗi. Mặt sau và chậu đã tẩy hết đều có 0 điểm khác chậu trơn theo ngưỡng của phép thử.
- `kiln` qua WebGL2, tắt WebGL2 và chặn mô-đun. Khi máy ảo chậm, phép đọc sau phím Enter có thể bỏ lỡ nhịp ổn định 1,5 giây. Sửa phép thử để ghi cả trạng thái và khóa nút ngay trong sự kiện bấm, vẫn đợi đủ nhiệt. Không đổi mã lò.
- `play` qua toàn bộ trên 2D. Trên WebGL2, khi máy ảo quá tải, lần đầu dừng ở trình chiếu. Lần kế qua cả hai lộ trình 16 và 6 mốc, sổ tay, tách dữ liệu mẫu, ba câu ôn, PNG, làm lại một món, hai nháp v1 và luồng gốm đến lưu. Lượt này dừng khi đợi thông báo nháp hỏng tự ẩn. Chạy lại từ `storage` bằng các hàm của bộ thử, cùng cấu hình và kiểm tra lỗi. Nháp hỏng, chặn lưu, cảm ứng ở bậu, gốm và xi măng đều đạt. Hai ca `cement.mouse` và `glass.touch` đạt khi tăng giới hạn đợi bộ chọn bước từ 4 lên 20 giây trong trình chạy tạm. Không đổi luật chơi hay thời gian mô phỏng. Chưa có một lượt WebGL2 liền mạch qua toàn bộ `play`.
- Đã chạy lại toàn bộ `paint3d` sau khi điều chỉnh độ phân giải và phản hồi lần chạm đầu. `kiln` và lượt `play` 2D chạy trước điều chỉnh. Đã kiểm tra tính toàn vẹn ZIP ảnh, mở qua HTTP cục bộ và kiểm tra tải đủ 108 ảnh cùng bộ lọc.

**Đo** · Hai bản cùng Chromium headless, ANGLE Vulkan SwiftShader, 390 × 844, DPR 3. Tải từng xưởng theo thứ tự 01 → 02 → 03. Gzip cộng riêng từng tệp. Đối chiếu đủ 65 tệp trong từng ZIP với thư mục dựng.

| Phép đo | V12 | V13 |
|---|---:|---:|
| Mở bài, số tệp / byte | 29 / 921.805 | 29 / 923.223 |
| Gzip mở bài, ngân sách 1.500.000 byte | 255.201 | 255.664 |
| Gzip tăng thêm vào 01 / 02 / 03, byte | 20.500 / 25.347 / 22.930 | 20.500 / 25.790 / 22.930 |
| Gzip mở thẳng bước tráng men, byte | 276.818 | 278.085 |
| ZIP, byte | 381.312 | 382.575 |
| Lệnh vẽ / tam giác tại khung cuối | 2 / 15.552 | 51 / 33.888 |
| Geometry / texture | 38 / 9 | 38 / 9 |
| Canvas DOM / bộ lắng nghe | 4 / 130 | 4 / 130 |
| Khung thêm khi đứng yên / giả lập ẩn tab | 0 / 0 | 0 / 0 |
| Nhịp gọi lại rAF trung bình khi vuốt, lượt/s | 15,7 | 25,0 |
| Khoảng rAF trung vị / p95, ms | 66,60 / 100,00 | 33,40 / 67,53 |
| JS xử lý di chuyển trung vị / p95, ms | 0,20 / 0,61 | 0,10 / 0,51 |
| Đến lúc gửi lệnh vẽ trung vị / p95, ms | 59,70 / 104,24 | 34,45 / 73,85 |

**Vòng đời** · Dùng `phase2.json` đặt về `glaze`, giảm chuyển động, làm nóng hai vòng rồi lặp **Vẽ tiếp → Tráng men → Phủ tự động**. Khi vuốt, V13 chỉ vẽ lại chậu nếu độ phân giải không đổi. Khi đổi độ phân giải hoặc kết thúc, dựng lại toàn cảnh để giữ bóng chân. Số tài nguyên ổn định ở lượt 0/5/10/30. Đếm riêng các lần tạo và xóa bộ đệm WebGL cho thấy cả hai bản giữ 156 bộ đệm ở bốn mốc. Heap JS sau thu gom lần lượt 5.654.260 / 5.808.404 / 5.825.260 / 5.852.624 byte ở V12 và 5.708.632 / 5.885.644 / 5.929.556 / 5.943.132 ở V13. Theo dõi mức tăng 234.500 byte ở V23. Đo đứng yên một giây và giả lập `document.hidden` kèm `visibilitychange` trong 1,11 giây.

**Giới hạn** · Đo riêng 60 sự kiện di chuyển mô phỏng theo rAF sau khi nhấn chuột, bật chuyển động. Lần đầu V13 chỉ đạt 7,0 lượt/s. Đã gửi lệnh ngay ở lần chạm đầu và dùng `motionBudget` sau ba khung chậm liên tiếp. Trong lần đo cuối, xử lý chạm đầu mất 19,1 ms, chiều rộng bộ đệm WebGL đổi từ 743 xuống 390 rồi về 743 px. Canvas mực vẫn là 800 × 800. Tải máy ảo dao động nhiều. Số đo cuối thấp hơn mục tiêu 30 lượt/s, không suy ra tốc độ trên máy thật hay thời điểm màn hình hiện ảnh. Chưa thử điện thoại hoặc máy chiếu vật lý.

**Git và phát hành** · Đã xác minh [70bba01](https://github.com/NgVietKhang/Pottery/commit/70bba01becf899ee1d7c9a44e931ed63f0993af9) trên `origin/main`. [Lượt Pages](https://github.com/NgVietKhang/Pottery/actions/runs/51914764774) thành công. Cả sáu tệp JS và CSS đã sửa trên [web](https://ngvietkhang.github.io/Pottery/#gom) khớp từng byte với bản dựng. Trên Pages ở 390 × 844, thử WebGL2 rồi chặn mô-đun bàn vẽ để thử 2D. Cả hai đều giữ nét qua vuốt, sửa, phủ tự động và chuyển vào lò. Tiếp theo là [V14 · Lò gạch và cửa gió](PROMPTS-3D-V2.md#v14).

### V12 · Vẽ và xoay xem · Đạt

**Phạm vi** · Cập nhật nhánh sạch từ V08 đến `aa84db0` của `origin/main`. Giữ trình tự Bài 5, vẽ dưới men trên thân mộc đã khô, sau đó tráng men, nung, để nguội và soi. Không đổi nội dung bài, lưới sản phẩm, nháp v1/v2, hai dáng hay tọa độ 0–4000. Chỉ thay thành phẩm khi xác nhận lưu.

**Phương án D** · Bàn vẽ dùng cửa chớp, nắng trái và gỗ của A như ở V11. Bỏ kệ và dây lá khỏi khung, đưa chén sứ đựng màu qua trái, ống cọ có đầu vuốt nhọn qua phải. Màn hẹp cắt bớt dụng cụ ở mép. Chậu giữ nguyên khung chính diện cuối bước làm khô. Các bước dùng chung bàn vẽ cũng thấy phông mới. Giữ nguyên cách phủ và soi.

**Thao tác** · `hitAt` lấy giao điểm gần nhất trên chậu. Khi vẽ, `pick` chỉ nhận UV của tam giác mặt trước trong đường biên tranh. Khi di chuyển bằng phím, `project` nội suy trên tam giác UV và dò ngược để tránh phần khuất. Khi xoay xem, cho kéo từ cả mặt trơn của chậu. Khóa nút đổi chế độ giữa cử chỉ. Sửa lỗi phát hiện khi chạy lại hành trình 2D, cho phép bắt đầu kéo cọ từ nền và chỉ ghi từ điểm đầu tiên trên thân. Khi đổi hướng hoặc đổi DPR, chốt phần đã vẽ và không nối điểm thuộc khung mới. Kiểm tra cả trường hợp trình duyệt đổi DPR trước khi phát sự kiện.

**Cách thử** · Mở [02 Gốm](https://ngvietkhang.github.io/Pottery/#gom) hoặc **Trình chiếu → 6 phút → 2:30 · Đóng dấu hoa sen**. Thử đặt dấu bằng phím mũi tên, Shift và Enter. Kéo cọ từ ngoài vào, tẩy một đoạn và hoàn tác. Chọn **Xoay xem**, kéo trên chậu hoặc bấm mũi tên rồi chọn **Vẽ**. Ở 2D chỉ có góc chính diện. Mở sổ giữa nét, về tạo dáng rồi làm khô lại, thử tráng men và quay lại sửa.

**Ảnh** · Giải nén `V12.zip` ngoài Git và mở `V12/index.html`. Đối chiếu 35 cặp ảnh cùng góc ở 320 × 568, 390 × 844 và 1366 × 768, DPR 1, tắt tiếng, giảm chuyển động. Dùng `phase2.json` với danh sách nét trống hoặc cùng bộ sen, sóng, lá, hai đường màu và chỗ tẩy. Gồm tạo dáng, chậu chưa vẽ, hai dáng có mực, góc xoay WebGL2, bước tráng men và mốc trình chiếu với mẫu riêng.

**Lệnh kiểm tra** · Chromium 156.0.8078.79 headless qua Playwright, HTTP cục bộ dưới `/Pottery/`. Chạy từ gốc kho. `$flat` là tệp thực thi tạm gồm hai dòng `#!/bin/sh` và `exec /usr/bin/chromium --disable-webgl "$@"`.

```sh
python3 build.py
python3 -u tests/paint3d.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/measure.py --chromium /usr/bin/chromium
```

- `paint3d` kiểm tra bốn màu trên Canvas và WebGL2, dấu lá ở [2800, 1710] đặt bằng phím rồi chạm lại tâm con trỏ cho đúng [2800, 1710] trên cả Tròn và Loe. Kiểm tra tẩy, hoàn tác, tách nét qua miệng và biên, thả ngoài, mở sổ, đổi DPR 1 → 3 rồi xoay 390 × 844 → 844 × 390 ở DPR 2 giữa nét. Chuyển sang xem và kéo không thêm nét. Qua 8 kích thước, chữ 100–200% và nút tối thiểu 48 × 48 CSS px.
- Tắt WebGL2 hoặc chặn mô-đun, vẽ và hoàn tác được. Mất ngữ cảnh hoặc lỗi kết xuất sau khung đầu giữa nét vẫn về đúng bước, giữ mực và vẽ tiếp bằng 2D. Thử đổi dáng, phủ dở, phủ tự động, nung, soi, lưu rồi mở lại. So với chậu trơn, Tròn và Loe khác lần lượt 10.654 và 10.767 điểm ảnh ở mặt trước, đều bằng 0 ở mặt sau và sau khi tẩy hết.
- `play` qua WebGL2 và 2D, từ hai nháp v1, nháp hỏng, chặn lưu, hai ngón, mất capture và đổi tab đến làm lại riêng một món, đủ ba xưởng, ba câu ôn và PNG. Đi 16 và 6 mốc bằng phím ở hai cỡ máy chiếu. Thoát trình chiếu giữ bốn khóa học sinh.
- Đã xem ảnh đối chiếu và kiểm tra trang tải đủ 70 ảnh. 16 cặp ảnh 2D và ba cặp tạo dáng WebGL2 khớp từng byte. Khung lớp dùng cùng mốc, đồng hồ vẫn chạy khi chụp.

**Đo** · Chromium headless với ANGLE Vulkan SwiftShader. Gzip cộng theo từng tài nguyên. Tất cả 65 tệp trong ZIP khớp bản dựng. Vào thẳng nháp vẽ `phase2.json` ở 390 × 844, DPR 3. Đo tài nguyên sau hai vòng làm nóng, mỗi vòng trở lại tạo dáng rồi làm khô để vào vẽ. Giảm chuyển động khi đo vòng đời.

| Phép đo | V11 | V12 |
|---|---:|---:|
| Mở bài, số tệp / byte | 29 / 920.934 | 29 / 921.805 |
| Gzip mở bài, ngân sách 1.500.000 byte | 254.876 | 255.201 |
| Gzip thêm vào 01 / 02 / 03, byte | 20.500 / 25.793 / 22.930 | 20.500 / 25.347 / 22.930 |
| Gzip mở thẳng nháp vẽ, byte | 275.960 | 276.818 |
| ZIP, byte | 380.457 | 381.312 |
| Lệnh vẽ / tam giác, toàn cảnh | 55 / 32.168 | 51 / 33.888 |
| Geometry / texture / bộ đệm WebGL | 52 / 13 / 215 | 38 / 9 / 156 |
| Canvas DOM / bộ lắng nghe | 4 / 116 | 4 / 117 |
| Khung thêm khi đứng yên / giả lập ẩn tab | 0 / 0 | 0 / 0 |

Số tài nguyên trong bảng ổn định qua lượt 0/5/10/30. Thêm một bộ lắng nghe thay đổi DPR khi mở bàn vẽ. Heap JS sau thu gom ở bốn lượt lần lượt là 5.509.300 / 5.780.440 / 5.938.160 / 6.437.824 byte trên V11 và 4.840.244 / 5.164.084 / 5.275.456 / 5.604.876 byte trên V12. Theo dõi mức tăng 764.632 byte ở V23. Đo đứng yên 1 giây và giả lập `visibilitychange` với `document.hidden` trong hơn 1,1 giây. Khi mở thêm tab, Chromium headless vẫn báo `visible`, nên chỉ tính lần ẩn mô phỏng.

**Nhịp vẽ** · Vẽ lớp mực và cập nhật chậu trong cùng lượt rAF. Dùng khung bao đoạn Bézier, bán kính cọ và sai lệch hình chiếu lớn nhất tại đỉnh lưới để giới hạn vùng WebGL cần vẽ. Khi chạm vùng chân, kết thúc đường kéo hoặc đổi góc, dựng lại cả bàn. Trong phép so với toàn cảnh, phát hiện và sửa 175 điểm khác ở bóng tiếp xúc sau khi nhấc bút. Kiểm tra lại 16 khung giữa nét và bốn khung sau khi thả, gồm cọ lớn và tẩy trên Tròn và Loe. Không còn điểm nào lệch tổng ba kênh RGB quá 10. Khi xoay bằng hai ngón rồi trở về vẽ, nháp không đổi. Tương phản chữ tiêu đề, chế độ đã chọn, chế độ còn lại và nút tráng men lần lượt 12,91 / 9,99 / 7,86 / 9,99 trên 1.

Sau khi dừng các bộ thử khác, chạy riêng `measure_pen` trên hai bản với cùng 180 sự kiện chuột dọc hình elip, DPR 3, 390 × 844, chuyển động mặc định. Mốc gửi lệnh tính từ sự kiện di chuyển đầu tiên đang chờ đến khi `renderer.render` trả về. Một lượt có thể gộp nhiều mẫu. Đây là thời gian JS và nhịp gọi lại của trình duyệt.

| Đo trên cùng máy, trung vị / p95 | V11 | V12 |
|---|---:|---:|
| Trung bình lượt rAF/s | 30,6 | 54,5 |
| Khoảng rAF, ms | 16,70 / 83,30 | 16,70 / 33,30 |
| JS xử lý sự kiện, ms | 1,00 / 2,50 | 1,10 / 2,70 |
| Tới khi gửi lệnh, ms | 22,10 / 32,13 | 6,20 / 18,05 |
| Lượt gửi có sự kiện đang chờ | 92 | 179 |

**Giới hạn** · Trên ANGLE Vulkan SwiftShader, nhịp gọi lại còn dưới mục tiêu 60 khi vẽ. Ở phép so điểm ảnh riêng DPR 1, bốn lần đặt cọ và tẩy đến lúc gửi lệnh đầu mất 15,4–64,9 ms. Chưa đo thời điểm màn hình hiện nét, chưa thử điện thoại hoặc máy chiếu vật lý. Lượt `measure` toàn bộ chạy cùng hồi quy nên không dùng để so tốc độ. Sau sửa bóng chân, chạy lại `paint3d`, phép đo bút, kiểm tra phần vẽ trong hành trình và cảm ứng của `play` trên cả hai đường. Ảnh đối chiếu dùng khung tĩnh từ nháp, chụp trước sửa bóng khi nhấc bút.

**Git và phát hành** · Đã xác minh [edbf8f2](https://github.com/NgVietKhang/Pottery/commit/edbf8f2686bbd5910a57e9e3d423debc314b9bb9) trên `origin/main`. [Lượt tự động](https://github.com/NgVietKhang/Pottery/actions/runs/51906409096) không thấy gói `github-pages` khi triển khai, chạy lại cùng lượt thì thấy hai gói. [Lượt mới](https://github.com/NgVietKhang/Pottery/actions/runs/51906597033) trên cùng commit thành công. Đối chiếu [Pages](https://ngvietkhang.github.io/Pottery/#gom) thấy năm tệp JS đã sửa trùng từng byte với bản dựng. HTML khớp sau khi thêm URL học sinh như workflow. Thử trên Pages ở 390 × 844, WebGL2 và 2D. Đặt dấu sen bằng phím, xoay trên bản 3D, tải lại và hoàn tác trên cả hai bản. Tiếp theo là [V13 · Phủ men trên mặt cong](PROMPTS-3D-V2.md#v13).

### V11 · Bàn xoay và hai dáng chậu · Đạt

**Phạm vi** · Bắt đầu từ `ea93ae8` trên `origin/main`, giữ nhánh `work` ở V08. Chỉ làm `shape → dry` và điểm nối với màn vẽ hiện có. Theo Bài 5, tạo hình trên bàn xoay, làm khô thân mộc rồi mới vẽ dưới men. Nhịp 1,3 giây và thay đổi bề mặt minh họa quá trình làm khô. Giữ nháp v2, cách đọc v1, tọa độ 0–4000 và thành phẩm trước khi xác nhận.

**Phương án D** · Dùng chung cửa chớp, nắng trái và gỗ A với bàn nhào. Góc ngang thấy miệng, thành, vòng chân và trục. Bệ đứng yên, trục đỡ đĩa gỗ có rãnh tiện. Dấu trên vành quay cùng chậu. Tia chạm vào lưới chậu, bỏ qua phông. Giữ nội suy hai biên dạng V03 và chiếu lại mực bằng UV của dáng đã chọn. Khi khô, vệt sáng dịu đi và thân chuyển sang ngà. Góc nhìn tiến về đúng khung chính diện của bàn vẽ trong khoảng 432 ms cuối của hoạt cảnh đất. Màn vẽ dùng chung cao độ và thông số chiếu, giữ phông, công cụ và cách vẽ cũ.

**Cách thử** · Vào [02 Gốm](https://ngvietkhang.github.io/Pottery/#gom) hoặc **Trình chiếu → 6 phút → 2:10 · Tạo dáng**. Kéo trên chậu sang trái hoặc phải, thả để chọn. Dùng Tab rồi Enter hoặc phím cách trên **Tròn** và **Loe**. Thử nút đổi góc, bấm **Làm khô**, mở sổ khi thấy **Làm khô · Tua nhanh** rồi đóng lại. **Đến bước vẽ** bỏ qua thời gian còn lại. Đặt dấu, vẽ, tẩy một phần, quay lại đổi dáng và làm khô lần nữa. Giảm chuyển động đi thẳng đến màn vẽ. Khi tải lại giữa bước khô, nhịp chạy lại từ đầu.

**Ảnh trước và sau** · Đã xem 41 cặp trong `V11.zip` ngoài Git. Giải nén và mở `V11/index.html`. Đã kiểm tra tải đủ 82 ảnh qua HTTP. Cùng nháp `phase3.json` đặt về `smooth`, có dấu sen, nét và sản phẩm cũ. Ảnh ở 320 × 568, 390 × 844 và 1366 × 768, DPR 1, tắt tiếng. Gồm bước trước, hai dáng, góc nghiêng WebGL2, đang khô, thân mộc, màn vẽ và mẫu trình chiếu riêng. Giảm chuyển động trừ hai ảnh khô ở 560 và 1.255 ms theo đồng hồ JS. CSS bản 2D cũ chạy theo đồng hồ riêng. Ba ảnh đất mịn WebGL2 trùng từng byte. Bản 2D dùng hình bàn xoay chung nên thấy cả trục mới ở bước đất mịn. Bản này vẫn chọn giữa hai dáng cố định và không xoay góc.

**Kiểm thử** · Chromium 156.0.8078.79 headless, Playwright qua HTTP dưới `/Pottery/`. Chạy từ gốc repo. `$flat` trỏ tới tệp thực thi tạm hai dòng `#!/bin/sh` và `exec /usr/bin/chromium --disable-webgl "$@"`.

```sh
python3 build.py
python3 -u tests/clay3d.py --chromium /usr/bin/chromium
python3 -u tests/paint3d.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
```

- `clay3d` thêm ca kéo từ nền, thả ngoài, hủy khi mất tiêu điểm, đổi Loe → Tròn → Loe bằng kéo và phím, kiểm tra nháp gồm dấu, nét, tẩy và sản phẩm. Cả hai đường giữ nguyên dãy `actions` và ảnh Canvas mực sau vòng đổi dáng. Bản 2D đã sửa lỗi nét biến mất lúc khô. Mở sổ 2.500 ms sau 400 ms làm khô, độ khô đứng yên. Sau khi đóng sổ 850 ms vẫn đang khô, thêm 100 ms đã vào bước vẽ. Khung bao lưới WebGL2 và ô vẽ 2D lệch dưới 1 CSS px giữa cuối bước khô và màn vẽ. Kiểm tra nhãn tua nhanh, tạm dừng trình chiếu và thoát về nháp học sinh.
- Thử mất ngữ cảnh và lỗi kết xuất sau khung đầu trong lúc kéo, chặn WebGL2 hoặc mô-đun. Đường dự phòng tiếp tục từ dáng đã chốt. Kiểm tra bổ sung trên hai tab Chromium khi tắt giả lập tiêu điểm của Playwright. Chuyển tab giữa lần kéo hủy dáng dở. Khi ngắt WebGL2 trong lúc khô, SVG giữ mức khô, nét và thời gian còn lại qua 2.800 ms giả lập ẩn tab.
- Đo 33 mức nội suy, mỗi mức 194 đỉnh ở đáy gồm đường nối lưới. Không có đỉnh dưới mặt kê. Sai lệch giữa các cặp đỉnh đối xứng qua trục dưới 10⁻¹⁵ đơn vị cảnh. Trong 6.402 tia xuống mặt đĩa, 16 tia trùng cạnh không trả giao điểm. Kiểm tra lại hai phía cách 10⁻⁷ đơn vị đều trúng mặt đĩa. Sai lệch cao độ lớn nhất dưới 1,1 × 10⁻⁸.
- `paint3d` qua hai dáng, màu, dấu, tẩy, miệng, biên, xoay xem, phủ, nung, soi và lưu. Số điểm khác chậu trơn ở mặt trước Tròn và Loe là 10.654 và 10.767. Mặt sau và chậu tẩy hết đều bằng 0. Đã thử DPR 3, 8 kích thước, chữ 100–200%, nút từ 48 × 48 CSS px. Tương phản tiêu đề, hướng dẫn, nút được chọn và nút chưa chọn lần lượt 12,91 / 6,15 / 9,99 / 13,92 trên 1.
- Trong các ảnh đối chiếu ở 320 / 390 / 1366 px, cạnh ô chậu trước và sau khi vào màn vẽ giữ ở 291,81 / 390 / 704 px trên WebGL2 và 320 / 390 / 704 px trên 2D. Trước V11, ở 390 và 1366 px, chỉ riêng thay đổi tỉ lệ chiếu 3D từ 3,64 xuống 2,98 đã làm thân chậu rộng thêm khoảng 22%. Bản 2D ở 1366 px nhảy từ 600 lên 704 px.
- `play` qua cả WebGL2 và 2D, từ hai nháp v1, nháp hỏng, chặn lưu, chạm hai ngón và đổi hướng tới làm lại một món, đủ ba xưởng, câu ôn và PNG. Kiểm tra 16 và 6 mốc bằng phím ở hai cỡ máy chiếu, tạm dừng và thoát mẫu giữ bốn khóa học sinh.

**Đo trên cùng máy** · Chromium headless, ANGLE Vulkan SwiftShader, DPR 1, giảm chuyển động. Mở bài trống, vào 01, 02 và 03, cộng gzip từng tệp tải thêm. So từng tệp của ZIP với bản dựng. Nạp `phase2.json` ở 390 × 844. Từ màn vẽ quay lại bàn xoay, chọn Loe rồi làm khô để về màn vẽ. Sau hai vòng làm nóng, lấy số đo ở bước tạo dáng. Khi kéo, bắt đầu bằng chuột, gửi một sự kiện di chuyển mỗi lượt rAF, bỏ 5 lượt đầu rồi lấy 100 mẫu. Thời gian ghi theo trung vị / p95.

| Phép đo | V10 | V11 |
|---|---:|---:|
| Mở bài, số tệp / byte | 29 / 920.085 | 29 / 920.934 |
| Gzip mở bài trên ngân sách 1.500.000 byte | 254.634 | 254.876 |
| Gzip tăng thêm ở 01 / 02 / 03, byte | 20.500 / 24.957 / 22.930 | 20.500 / 25.793 / 22.930 |
| ZIP, số tệp / byte | 65 / 379.395 | 65 / 380.457 |
| Lệnh vẽ / tam giác | 72 / 40.672 | 32 / 30.918 |
| Geometry / texture / bộ đệm WebGL | 68 / 10 / 282 | 26 / 7 / 108 |
| Canvas trong DOM / bộ lắng nghe | 4 / 129 | 4 / 129 |
| Lượt vẽ thêm khi đứng yên / giả lập ẩn, mỗi lần 1 giây | 0 / 0 | 0 / 0 |
| JS đồng bộ khi di chuyển ở 390 × 844 (ms) | 0,10 / 0,41 | 0,10 / 0,20 |
| Gửi sự kiện tới lượt rAF kế ở 390 × 844 (ms) | 48,20 / 64,92 | 31,15 / 65,81 |
| Khoảng giữa hai rAF ở 390 × 844 (ms) | 50,00 / 83,20 | 33,30 / 66,71 |
| JS đồng bộ khi di chuyển ở 1366 × 768 (ms) | 0,10 / 0,30 | 0,10 / 0,30 |
| Gửi sự kiện tới lượt rAF kế ở 1366 × 768 (ms) | 49,60 / 71,02 | 34,45 / 63,77 |
| Khoảng giữa hai rAF ở 1366 × 768 (ms) | 50,00 / 66,71 | 33,30 / 66,70 |
| Trung bình lượt rAF/s khi kéo, màn dọc / ngang | 20,13 / 20,27 | 25,75 / 24,39 |

**Giới hạn** · Số geometry, texture, bộ đệm, canvas và bộ lắng nghe giữ nguyên ở lượt 0/5/10/30. Heap JS sau thu gom V10 lần lượt 6.471.812 / 6.784.756 / 6.943.960 / 7.355.592 byte, V11 là 5.933.784 / 6.176.224 / 6.332.404 / 6.732.636 byte. Theo dõi mức tăng 798.852 byte ở V23. Đã gộp các dấu trên vành, bỏ vẽ lại SVG khi kéo 3D và giữ giới hạn điểm ảnh khi chuyển động. Đo nhịp kéo sau khi các bộ thử đã dừng. SwiftShader còn dưới mục tiêu 30 lượt/s. Nhịp gọi lại không đo thời điểm hiển thị thực tế. Chưa thử trên điện thoại và máy chiếu vật lý.

**Git và phát hành** · Đã xác minh [f2c3f91](https://github.com/NgVietKhang/Pottery/commit/f2c3f91908054231a8148601981283c0e55fc16a) trên `origin/main`. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51903326236) thành công. Tám tệp JS và CSS đã đổi trên [Pages](https://ngvietkhang.github.io/Pottery/#gom) trùng từng byte với bản dựng. HTML khớp khi thêm URL học sinh như workflow. Thử trực tiếp trên Pages tại 390 × 844, giảm chuyển động, WebGL2 và 2D. Chọn Tròn rồi Loe, mỗi lần đều tải lại, vào vẽ và quay về tạo dáng. Nháp giữ nét và chậu đã lưu. Tiếp theo là [V12 · Vẽ và xoay xem](PROMPTS-3D-V2.md#v12).

### V10 · Nước, đất sét và sạn · Đạt

**Phạm vi** · Bắt đầu từ `77f6b64` trên `origin/main`. Chỉ đổi `water → knead → clean → smooth`. Giữ nguyên trình tự Bài 5, nháp gốm v2, nét và chậu đã lưu. `main.js` vẫn quyết định số lượt nhào và danh sách sạn qua cùng lệnh cho thao tác trực tiếp và nút. Không lưu lưới, góc nhìn hay cử chỉ dở.

**Phương án D** · Dùng lại vân gỗ, cửa chớp và nắng A của `sill-room.js` riêng cho bàn nhào. Ca có thành trong, mỏ rót viền ngà và quai. Mặt nước giữ ngang khi ca nghiêng. Dòng rơi từ mỏ vào hõm đất. Đất ướt sẫm hơn, bắt sáng trên nếp gấp. Khi ấn, đất bẹt xuống và nổi nếp gần ngón tay theo hai trục của góc nhìn. Ba hạt sạn khô có mặt gãy, nhô lên khỏi hõm. Nhặt sạn để lộ hõm trên cùng lưới đất. SVG cũng giữ dấu từng hạt. Chất lỏng và độ dẻo là minh họa.

**Cách thử** · Vào 02 hoặc chọn **Trình chiếu → 6 phút → 1:50 · Chuẩn bị đất**. Kéo hoặc chạm ca, ấn ba lần, nhặt từng hạt, rồi đặt đất lên bàn xoay. Dùng **Thêm nước**, **Nhào đất**, **Nhặt sạn** bằng phím thay cho thao tác trên cảnh. Nút hình khối đổi góc khi tay đã thả và chuyển động đã dừng. Thử mở sổ khi đang nhào, chuyển tab, chạm lại chỗ đã nhặt và tải lại. Chỉ lượt đã chốt được tính. Bản 2D giữ góc cố định và hiện ngay kết quả thêm nước.

**Ảnh đối chiếu** · Gói ngoài Git `V10.zip` có `V10/index.html`, 58 cặp trước/sau và 18 ảnh góc nghiêng mới. Đã xem ảnh và kiểm tra tải đủ 134 ảnh qua HTTP. Dùng `phase3.json` đặt về bước thêm nước, giữ nét và thành phẩm cũ, tắt tiếng. Cùng góc chính diện ở 320 × 568, 390 × 844 và 1366 × 768, cả WebGL2 và 2D. DPR 1, giảm chuyển động trừ khi chụp lúc đổ ở 430 ms bằng đồng hồ JS điều khiển. Kiểm tra cả bước tạo dáng và mốc trình chiếu. Ảnh bước tạo dáng trùng trong vùng cảnh ở cả ba cỡ. Hai ảnh WebGL2 dọc có khác biệt ở dải điều khiển bên dưới.

**Kiểm thử** · Chromium 156.0.8078.79 headless, Playwright, đường dẫn HTTP `/Pottery/`. Từ gốc repo, `$flat` là đường dẫn tuyệt đối tới tệp thực thi tạm gồm hai dòng `#!/bin/sh` và `exec /usr/bin/chromium --disable-webgl "$@"`.

```sh
python3 build.py
python3 -u tests/clay3d.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
```

- `clay3d` kiểm tra miệng ca và tia từ đầu dòng tới đất, cao độ đáy khi ấn, mất capture, mở sổ, ẩn rồi hiện tab, tải lại, đổi góc, chạm lại hõm và so nháp khi nhặt bằng nút. Thử mất ngữ cảnh, lỗi vẽ sau khung đầu, chặn WebGL2 và chặn mô-đun. Tiếp tục qua SVG, giữ nháp, tới tạo dáng, vẽ và lưu. Thử phóng chữ tới 200%, 8 kích thước, DPR 3 và nút từ 48 × 48 CSS px. Tương phản tiêu đề, hướng dẫn, nút chính lần lượt 12,91 / 6,15 / 9,99 trên 1.
- Đo bổ sung trên lưới ở hai góc, 3 mức nhào, 15 vị trí và 3 lực ấn. Cả 270 trường hợp đều có 81 đỉnh chạm mặt bàn, không đỉnh nào ở dưới. Mỗi cạnh trong 7.680 cạnh thuộc hai tam giác ngược chiều dọc cạnh. Ở tâm chiếu của từng viên sạn, tia gặp sạn trước đất ở cả hai góc. Đo sâu theo bán kính so với hai điểm cách tâm 0,22 đơn vị về hai phía, ba hõm sâu khoảng 0,070–0,084 đơn vị cảnh.
- Khi chuyển tiêu điểm qua lại giữa hai tab Chromium lúc đang nhào hoặc nhặt, cả hai chế độ giữ nguyên nháp. Chromium headless phát `blur` và `focus`. Kiểm tra riêng `visibilitychange` bằng mô phỏng. Chạy bài mẫu từ mốc 1:50 đến bước nhặt sạn rồi thoát, hai khóa có sẵn của học sinh vẫn nguyên.
- `play` qua cả WebGL2 và 2D, gồm hai nháp v1, nháp lỗi, chặn lưu, làm lại một món, ba xưởng, câu ôn, PNG, 16 và 6 mốc ở hai cỡ máy chiếu. Lần đầu chạy WebGL2 cùng các phép đo khác, nhịp thổi ngắn lên 51%, rộng 163 px so với 229 px ở nhịp dài, trượt ngưỡng 1,45 lần. Chạy lại trọn bộ riêng đạt 37% và 88%, rộng 139 và 227 px. Giữ nguyên mã và phép thử thủy tinh. Máy chủ HTTP thử ghi một `BrokenPipeError` khi gửi tệp. Không có lỗi trang hoặc phản hồi HTTP lỗi trong bộ thử, mã thoát 0.

**Đo trên cùng máy** · Chromium headless, ANGLE Vulkan SwiftShader, 390 × 844, DPR 1, giảm chuyển động. Mở bài trống rồi vào 01, 02 và 03. Tính gzip từng tài nguyên tải thêm. So từng tệp trong ZIP mặc định với bản dựng. Đo khi đã tải xong bước nhào. Bỏ 5 lượt đầu, lấy 100 lần di chuyển khi giữ chuột.

| Phép đo | V09 | V10 |
|---|---:|---:|
| Mở bài, số tệp / byte | 29 / 920.085 | 29 / 920.085 |
| Gzip mở bài trên ngân sách 1.500.000 byte | 254.634 | 254.634 |
| Gzip tăng thêm ở 01 / 02 / 03, byte | 20.500 / 23.337 / 22.930 | 20.500 / 24.957 / 22.930 |
| ZIP, số tệp / byte | 65 / 377.764 | 65 / 379.395 |
| Lệnh vẽ / tam giác trước khi ấn | 58 / 20.884 | 32 / 20.228 |
| Lưới / texture / bộ đệm WebGL sau làm nóng | 60 / 9 / 249 | 27 / 6 / 110 |
| Canvas trong DOM / bộ lắng nghe | 4 / 165 | 4 / 165 |
| Lần vẽ thêm lúc đứng yên / giả lập ẩn, mỗi lần 1 giây | 0 / 0 | 0 / 0 |
| JS đồng bộ khi di chuyển, trung vị / p95 (ms) | 0,20 / 0,40 | 0,20 / 0,30 |
| Từ gửi sự kiện tới lượt rAF kế, trung vị / p95 (ms) | 33,15 / 55,70 | 31,95 / 51,60 |
| Khoảng giữa hai rAF, trung vị / p95 (ms) | 33,30 / 50,10 | 33,30 / 50,00 |
| Nhịp trung bình khi vuốt (lượt rAF/s) | 27,03 | 29,27 |

**Giới hạn** · Sau làm nóng, lặp từ nhào về thêm nước, qua nhặt hết sạn rồi quay lại nhào. Ở lượt 0/5/10/30, số geometry, texture, bộ đệm, canvas và bộ lắng nghe giữ nguyên. Heap JS sau thu gom của V09 là 6.605.524 / 6.679.912 / 6.685.616 / 6.799.600 byte, V10 là 6.309.748 / 6.364.564 / 6.367.680 / 6.422.240 byte. V10 còn tăng 112.492 byte, cần theo dõi ở V23. Đo thời gian riêng khi đã dừng các bộ thử khác. Nhịp trung bình trên GPU phần mềm còn dưới 30 lượt rAF/s. Số đo này không xác nhận thời điểm hiển thị hay tốc độ trên thiết bị thật. Chưa thử điện thoại, máy chiếu vật lý hoặc diễn tập theo thời gian thực.

**Git và phát hành** · Đã xác minh [dadc11a](https://github.com/NgVietKhang/Pottery/commit/dadc11a8a50bfa73b2a677673b046d40e751c861) trên `origin/main`. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51899708233) thành công. [Pages](https://ngvietkhang.github.io/Pottery/#gom) trả HTTP 200. Bốn tệp `clay.js`, `clay-scene.js`, `main.js`, `sill-room.js` trùng từng byte với bản dựng. HTML trùng khi thêm URL học sinh theo workflow. Trên Pages ở 390 × 844, giảm chuyển động, thử WebGL2 và 2D. Tải lại sau lượt nhào đầu giữ một lượt, tải lại sau khi chạm sạn giữa còn hạt 0 và 2. Dùng nút nhặt nốt rồi qua bước tạo dáng. Tiếp theo là [V11 · Bàn xoay và hai dáng chậu](PROMPTS-3D-V2.md#v11).

### V09 · Ống thổi và hoàn thiện lọ · Đạt

**Phạm vi** · Từ `9fccb35` trên `origin/main`. Chỉ sửa `blow → review → saved`. Giữ Bài 5, hai khoảng nhiệt, phản ứng, cách tính hơi từ thời điểm nhấn và thả, nháp v1 và mẫu trình chiếu riêng. Không lưu lưới. Nhịp dở có thể hủy. Khi thả, nháp giữ dáng đang xem. Chỉ **Hoàn thiện lọ** mới thay `product` bằng `{air, finished:true}`.

**Phương án D** · Thay khung cửa cũ bằng bàn, chớp và nắng của A như ở bước ủ. Đầu ống rỗng có vành loe. Miệng khối thủy tinh bám một vòng cố định trên vành khi bầu nở. Nội suy pháp tuyến chưa chuẩn hóa theo hai đường sinh để vệt cửa C chạy theo độ cong. Ánh nóng ở cổ và mép dịu dần. Khi xác nhận, lọ rời ống, có vành bo và đáy phẳng, dựng lên rồi nguội về xanh rêu `#258974` trước khi có nước và hoa. Giữ vật liệu V02 và dùng cùng màu hoa với bậu và PNG. Độ nóng, phần trăm hơi và nhịp hoàn thiện là minh họa. Cắt và mài bóng được thể hiện bằng thay đổi hình dạng miệng lọ.

**Cách thử** · 01 → **Bắt đầu thổi** hoặc **Trình chiếu → 3 phút → 0:15 · Thổi lọ**. Thử giữ ngắn, thả ngoài nút, xoay xem và thổi lại lâu hơn. Cũng có thể dùng **Tự thổi · Thon** (22%) và **Tự thổi · Tròn** (92%). Nút **Thổi lại** giữ lọ cũ ở góc xanh tới lần xác nhận sau. Giảm chuyển động hoặc tải lại sẽ hiện ngay kết quả của bước. Chế độ 2D dùng chung nhịp hoàn thiện, giữ phông cũ và không xoay.

**Ảnh** · Đã xem các cặp ảnh và xác minh trang đối chiếu tải đủ 122 ảnh qua HTTP. Gói `V09.zip` ngoài Git có trang `V09/index.html`, 52 cặp trước/sau và 18 ảnh diễn tiến. Từ `phase3.json`, đặt bước `blow`, hơi 0, giữ lọ cũ, tắt tiếng. Chromium headless ở DPR 1, giảm chuyển động. Mỗi cỡ 320 × 568, 390 × 844, 1366 × 768 đều có lúc chưa thổi, hai dáng và thành phẩm sau tải lại, hai góc trên WebGL2 và chính diện trên SVG. Có thêm ảnh bậu và PNG 1080 × 1350 của từng dáng ở 390 × 844, mốc 0:15 ở 1366 × 768. Ảnh diễn tiến dùng đồng hồ JS điều khiển, bật chuyển động, tự thổi 92%.

**Kiểm thử** · Từ gốc repo, HTTP dưới `/Pottery/`, Playwright và Chromium 156.0.8078.79. Biến `$flat` trỏ tới tệp thực thi tạm gồm hai dòng `#!/bin/sh` và `exec /usr/bin/chromium --disable-webgl "$@"`.

```sh
python3 build.py
python3 -u tests/glass3d.py --chromium /usr/bin/chromium
python3 -u tests/sill.py --chromium /usr/bin/chromium
python3 -u tests/garden3d.py --chromium /usr/bin/chromium --photos ../garden
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
```

- `glass3d` cộng thể tích các đoạn nón cụt lấy từ đỉnh lưới. Qua 101 mức 0–100, thể tích tăng, cổ vẫn trong vành. Kiểm tra nước, cành, đáy và vành ở mọi mức lưu được. Khi thử tự thổi, đọc độ phồng, góc, độ nóng, nước và hoa trên cảnh. Sổ tạm dừng chuyển động. Thử mất ngữ cảnh khi giữ, lỗi vẽ giữa nhịp, chặn WebGL2 và chặn mô-đun. Có thể hủy, thử lại và xác nhận qua SVG. Đã tách thiết lập giảm chuyển động từ phép thử lò khi đo giữa nhịp và chờ sự kiện đóng sổ trước khi tua đồng hồ thử.
- `sill` và `garden3d` kiểm tra chọn vật ở hai góc, làm lại lọ khi còn nháp khác, giữ đồ cũ tới khi chốt, thay từng món, xem ảnh và phục hồi qua 2D. Với từng dáng 22% và 92%, ảnh bậu và PNG WebGL2 sau tải lại trùng từng điểm ảnh với V08. Trong vùng x 95–489, y 750–809 của PNG, lấy bề ngang giữa hai điểm ngoài cùng có G−R > 45 và B−R > 33 ở mỗi hàng. Trung vị là 148 và 309 px ở 3D, 149,5 và 308,5 px ở 2D. Vệt trái trên lọ đã nguội dịch vào trong 12,27% và 10,82% bề ngang kính khi đổi góc ở xưởng.
- `play` kiểm tra 8 cỡ, phím, chuột, cảm ứng mô phỏng, giữ ngắn/dài và thả ngoài, hủy, mất capture, đổi tab, nháp cũ, lỗi bộ nhớ, ba xưởng, ôn và xuất ảnh. Có 16 và 6 mốc ở hai cỡ trình chiếu. Thử thêm ở 1366 × 768, bấm **Tiến** khi đồng hồ hiện **0:15**, giữ và thả ngoài, làm lại, tự thổi, xác nhận, sang vẽ rồi thoát. Hai khóa có sẵn từ `phase3.json` vẫn nguyên. Đã thử cả WebGL2 và 2D.
- Thử chữ 125/150/200%, nút từ 48 × 48 CSS px. Tương phản từ CSS của tiêu đề, lời dẫn, phần trăm hơi, nút chính, nút đang giữ và phần đầy trên nền thước lần lượt 12,91 / 6,15 / 9,26 / 9,99 / 7,74 / 7,89 trên 1.

**Đo trên cùng máy** · Chromium headless, ANGLE Vulkan SwiftShader, 390 × 844, DPR 1, giảm chuyển động. Mở bài trống qua HTTP rồi vào 01, 02, 03. Tính gzip từng tệp mới tải. So từng tệp trong ZIP mặc định với bản dựng. Đo riêng ở bước thổi sau khi tải xong. Bỏ bốn lượt đầu rồi ghi 20 lần nhấn phím cách và ba nhịp giữ khoảng 1,6 giây.

| Phép đo | V08 | V09 |
|---|---:|---:|
| Mở bài, số tệp / byte | 29 / 918.545 | 29 / 920.085 |
| Gzip mở bài trên ngân sách 1.500.000 byte | 254.068 | 254.634 |
| Gzip tăng thêm ở 01 / 02 / 03, byte | 19.831 / 23.337 / 22.930 | 20.500 / 23.337 / 22.930 |
| ZIP, số tệp / byte | 65 / 376.529 | 65 / 377.764 |
| Lượt vẽ / tam giác | 32 / 9.742 | 27 / 16.272 |
| Geometry / texture / bộ đệm WebGL | 29 / 5 / 119 | 22 / 5 / 89 |
| Canvas trong DOM / bộ lắng nghe | 4 / 96 | 4 / 96 |
| Lần vẽ thêm khi đứng yên / giả lập ẩn, mỗi lần 1 giây | 0 / 0 | 0 / 0 |
| JS đồng bộ khi nhấn, trung vị / p95 (ms) | 5,00 / 7,24 | 4,50 / 6,20 |
| Tới lượt gọi rAF kế, trung vị / p95 (ms) | 27,10 / 56,68 | 28,70 / 42,59 |
| Khoảng giữa hai rAF khi giữ, trung vị / p95 (ms) | 16,70 / 33,40 | 16,70 / 33,40 |
| Nhịp trung bình khi giữ (lượt rAF/s) | 53,94 | 45,32 |

**Giới hạn** · Sau làm nóng, lặp **Tròn → Hoàn thiện lọ → Thổi lại**. Ở lượt 0/5/10/30, các số đếm tài nguyên trên không tăng. Heap JS sau thu gom của V08 là 6.008.052 / 6.092.568 / 6.252.580 / 6.545.320 byte, V09 là 5.794.808 / 5.881.296 / 5.920.272 / 6.131.076 byte. DOM của V09 giữ 1.004 nút. Chưa tách hết phần tăng 336.268 byte, cần theo dõi ở V23. Số tam giác tăng khi thay phòng, làm đầu ống và tăng lát xoay. Nhịp gọi rAF trung bình giảm trên GPU phần mềm. Không suy ra thời điểm điểm ảnh xuất hiện, phản hồi dưới 100 ms hay tốc độ khung hình trên máy thật. Chưa thử điện thoại, máy chiếu vật lý hoặc diễn tập trọn bài theo đồng hồ.

**Git và phát hành** · Đã xác minh [2ac8e5a](https://github.com/NgVietKhang/Pottery/commit/2ac8e5a0d67cb76a246ca76b585290c3402a9740) trên `origin/main`. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51891017925) thành công. [Pages](https://ngvietkhang.github.io/Pottery/#thuy-tinh) trả HTTP 200. Sáu tệp JS/CSS trùng bản dựng từng byte. HTML trùng khi thêm URL học sinh theo workflow. Trên Pages ở 1366 × 768, giảm chuyển động, thử cả WebGL2 và 2D từ nháp `soft` có lọ cũ 22%, giữ rồi thả ngoài, làm lại, tự thổi tròn, xác nhận, tải lại và sang gốm. Trước khi xác nhận vẫn là lọ 22%, sau khi tải lại là 92%. Tiếp theo là [V10 · Nước, đất sét và sạn](PROMPTS-3D-V2.md#v10).

### V08 · Lò nấu, bọt khí và hạ nhiệt · Đạt

**Phạm vi** · Từ `3d21686` trên `origin/main`. Chỉ thay cảnh `heat → gas → cool → soft` và phần sổ tay liên quan. Giữ nguyên dữ liệu v1, hai phương trình trong `glass-draft.js`, khâu phối liệu của V07 và bước thổi cũ. WebGL2 dùng bàn gỗ, cửa chớp, tường và nắng trái của A. Nồi có đáy trong, thành và vành dày. Lưới mặt mẻ vồng ở chỗ tiếp xúc với thành, gợn khi nung và dịu lại khi ủ. Ánh hắt giới hạn trong lò. Viền mặt mẻ và phản sáng theo pháp tuyến trên bọt lấy ý từ C. Góc chếch nhìn vào lòng nồi, nút đổi góc khóa khi công suất đang thay đổi.

**Cách thử** · Từ 01 → Đưa vào lò hoặc Trình chiếu → 0:50, bấm **+**. Nung phối liệu ở 1.500–1.800 °C. Bọt CO₂ nổi từ dưới mặt mẻ. Chạm bọt, nút **CO₂** hoặc **Xem phản ứng**. Phương trình chỉ có CaCO₃ và Na₂CO₃ phản ứng với SiO₂. Sổ trong 01 giải thích nguồn bọt, kể cả khi lật trang. Trường hợp có K₂CO₃ chỉ đọc riêng từ ngoài 01. Ở 1:10 chọn **Hạ nhiệt** rồi **−** để ủ xuống khoảng 700–1.200 °C cho độ nhớt thích hợp. Bấm **Vì sao thổi được?** để đọc về chất rắn vô định hình ngay cạnh nồi. **Bắt đầu thổi** mới chuyển sang ống. Công suất, màu, độ gợn và nhịp bọt là minh họa tua nhanh, không dùng để vận hành lò thật.

**Ảnh** · Gói `V08.zip` ngoài Git có `V08/index.html`, 54 cặp trước/sau và ba góc chếch bổ sung. Cùng nháp `phase3.json` đổi bước sang `heat`, hơi bằng 0, giữ lọ cũ và tắt tiếng. WebGL2 và SVG ở 320 × 568, 390 × 844, 1366 × 768. Tám trạng thái mỗi cỡ từ lúc vừa vào lò tới `soft`, gồm 60% nhịp nung và 50% nhịp ủ theo đồng hồ JS. Hoạt cảnh CSS của SVG cũ dùng đồng hồ riêng. Có thêm sáu cặp ở mốc trình chiếu 0:50 và 1:10. Đã xem ảnh, chỉnh góc chếch tránh cắt bệ, giảm vùng chói, dời nút CO₂ khỏi mặt mẻ và kiểm tra trang đối chiếu tải đủ 111 ảnh qua HTTP.

**Kiểm thử** · Playwright với Chromium 156.0.8078.79 headless, HTTP dưới `/Pottery/`. Biến `$flat` là tệp thực thi tạm gồm hai dòng `#!/bin/sh` và `exec /usr/bin/chromium --disable-webgl "$@"`.

```sh
python3 build.py
python3 -u tests/glass3d.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
```

- `glass3d` kiểm tra trực tiếp cao độ, độ gợn, cường độ ánh sáng, bọt từ dưới đi qua mặt mẻ, chạm bọt ở góc chếch và bấm bằng phím. Chạm ngoài không chuyển bước. Thử lỗi vẽ sau khung đầu khi đang ủ, mất ngữ cảnh, chặn mô-đun, chặn WebGL2, hết dung lượng, nháp lỗi từng phần, giữ ba sản phẩm, mở sổ và tạm dừng bài mẫu. Khi hai bọt SVG chồng nhau ở chế độ giảm chuyển động, phép thử đã đổi sang chạm bọt trên cùng.
- Ngoài phép thử giả lập ẩn trong bộ, đã dùng giao thức DevTools mở tab khác trong Chromium headless khi vừa bấm **+** và **−**, cả WebGL2 và 2D. Sau 1,7 giây ẩn, nhận đúng `visibilitychange`, nháp vẫn `changing`, nút tiếp còn khóa. Đóng tab kia rồi tải lại giữa nhịp, lò chạy lại nhịp đã chọn và dừng ở đúng khoảng nhiệt. Nháp `ready` mở tiếp ngay.
- `play` chạy cả hai đường hiển thị. Đối chiếu phương trình với Bài 5, thử lật sổ và tách trường hợp kali. Kiểm tra nháp cũ, làm lại, ba xưởng, ôn và lưu PNG. Thử chuột, phím, cảm ứng mô phỏng, thả ngoài, mất capture, tám cỡ, nút ≥ 48 × 48 px, 16 và 6 mốc ở hai cỡ máy chiếu và thoát mẫu giữ nguyên bài học sinh. `glass3d` thử phóng chữ 125/150/200%. Tương phản tính từ màu CSS là 6,79:1 cho nhiệt độ, 6,15:1 cho nội dung, 9,99:1 cho nút chính, 5,43:1 khi khóa, 5,02:1 cho dấu công suất bị khóa, 6,04:1 cho chữ CO₂ trên màu cam đậm nhất và 3,61:1 cho viền nút trên nền ngà.

**Đo trên cùng máy** · Chromium 156, ANGLE Vulkan SwiftShader, 390 × 844, DPR 1, giảm chuyển động. Đếm tài nguyên đã tải qua HTTP từ mở bài trống → 01 → 02 → 03, gzip từng tệp. So từng tệp ZIP mặc định với thư mục dựng. Đo lò ở `heat` đã sẵn sàng, quay về `mix`, vào lại lò và tăng công suất.

| Phép đo | V07 | V08 |
|---|---:|---:|
| Mở bài, số tệp / byte | 29 / 918.209 | 29 / 918.545 |
| Gzip mở bài trên ngân sách 1.500.000 byte | 253.974 | 254.068 |
| Gzip tăng thêm ở 01 / 02 / 03, byte | 17.682 / 23.337 / 22.930 | 19.831 / 23.337 / 22.930 |
| ZIP, số tệp / byte | 65 / 374.277 | 65 / 376.529 |
| Lượt vẽ / tam giác | 89 / 23.850 | 69 / 25.556 |
| Geometry / texture / bộ đệm WebGL | 66 / 5 / 273 | 33 / 5 / 135 |
| Canvas trong DOM / bộ lắng nghe | 4 / 96 | 4 / 96 |
| Khung vẽ thêm khi đứng yên / giả lập ẩn, mỗi lần 1 giây | 0 / 0 | 0 / 0 |
| Bấm − ở bước nung, JS đồng bộ, trung vị / p95 (ms) | 17,20 / 42,90 | 23,05 / 26,20 |
| Tới lượt gọi rAF kế, trung vị / p95 (ms) | 116,75 / 150,10 | 152,40 / 160,90 |

**Giới hạn** · Ở các lượt 0/5/10/30, số tài nguyên trong bảng giữ nguyên. Heap JS sau thu gom của V07 là 5.916.952 / 6.416.968 / 6.574.500 / 7.008.780 byte, V08 là 5.738.764 / 6.156.772 / 6.238.756 / 6.687.368 byte. Chưa tách hết phần tăng 948.604 byte của V08, cần theo dõi tiếp ở V23. Đo thời gian riêng sau các bộ thử, bỏ bốn lượt đầu rồi lấy 20 lượt. Trên SwiftShader, trung vị tới rAF tiếp theo tăng 35,65 ms. Đây là thời gian tới lần gọi lại, không đo được lúc điểm ảnh xuất hiện. Chưa xác nhận mục tiêu 100 ms, 30/60 khung hình mỗi giây, máy chiếu, điện thoại thật hoặc diễn tập theo đồng hồ. Bản 2D giữ phông SVG cũ, không đổi góc.

**Git và phát hành** · Đã xác minh [5b92ef2](https://github.com/NgVietKhang/Pottery/commit/5b92ef2cd94671eccc5126fa7276795694c26685) trên `origin/main`. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51874880714) thành công. [Pages](https://ngvietkhang.github.io/Pottery/#thuy-tinh) trả HTTP 200. Sáu tệp JS/CSS trùng từng byte với bản dựng. HTML trùng khi thêm đường dẫn học sinh theo workflow. Đã chơi trên Pages từ chọn khay qua nung, xem phương trình, mở sổ, ủ, tải lại và tới bước thổi ở cả WebGL2 và 2D với giảm chuyển động. Tiếp theo là [V09 · Ống thổi và hoàn thiện lọ](PROMPTS-3D-V2.md#v09).

### V07 · Ba khay và ba cối · Đạt

**Phạm vi** · Từ `0a6e668` trên `origin/main`, giữ nhánh `work` ở cùng mốc. Chỉ đổi `select → grind → mix`. Dùng chung bàn gỗ, chớp xanh, nắng từ trái và ánh sáng bù của A. Bỏ kệ và cọ ở bàn nguyên liệu. Cối sứ có chân, lòng và đáy trong riêng, gờ men phản sáng dịu hơn kính. Cát gồm hạt rời, soda vón thành cụm nhỏ, đá vôi còn cạnh vỡ. Sau nghiền, ba cối chỉ còn bột mịn. Dòng hạt đi qua vành từng cối theo góc nghiêng rồi rơi xuống bát. Đây là mô phỏng minh họa, không dùng thể tích bột để suy ra công thức phối hay tỉ lệ SiO₂. Giữ Bài 5, các phản ứng, hai khoảng nhiệt, mốc trình chiếu và định dạng nháp.

**Cách thử** · Vào 01, lấy đá vôi và cát trắng. Thiếu soda thì chưa nghiền được. Lấy soda, trả rồi lấy lại. Dùng nút đổi góc để nhìn lòng cối. Bấm **Nghiền riêng**, đợi chày nhấc lên rồi kéo một cối xuống hoặc bấm **Phối trộn**. Trước khi thả, mở sổ, đổi tab hoặc mất con trỏ sẽ hủy kéo. Khi đã thả đủ xa, mở sổ tạm dừng nhịp đổ. Quay lại lúc đang đổ sẽ trở về ba cối bột. Tải lại dùng bước đã chốt trong nháp v1. Chế độ giảm chuyển động đi thẳng đến kết quả từng lệnh.

**Ảnh đối chiếu** · Gói `V07.zip` ngoài Git có `V07/index.html` cho 36 cặp trước/sau, chín góc chếch bổ sung và thư mục `trinh-chieu` có tám ảnh ở 1366 × 768. So sánh WebGL2 và 2D ở 320 × 568, 390 × 844 và 1366 × 768. Cùng nháp trống, góc chính và thứ tự lấy. Chụp khi chưa lấy, đã đủ, đang nghiền, nghiền xong, đang đổ và trộn xong. Lấy mốc 32% nhịp nghiền và 55% nhịp phối theo đồng hồ JS. Chày SVG cũ dùng đồng hồ CSS riêng. Khi xem ảnh đã sửa đoạn bột khuất ở gờ men và mặt bàn 2D tụt xuống lúc phối. Công thức chỉ còn trên ba nút HTML.

**Kiểm thử** · Chromium 156.0.8078.79 headless, Playwright, HTTP dưới `/Pottery/`. Biến `$flat` trỏ tới tệp thực thi tạm gồm hai dòng `#!/bin/sh` và `exec /usr/bin/chromium --disable-webgl "$@"`.

```sh
python3 build.py
python3 -u tests/glass3d.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/sill.py --chromium /usr/bin/chromium
```

- `glass3d` kiểm tra nhãn một lần, cảm ứng mô phỏng, thiếu soda, bàn phím, chặn phối sớm, kéo ngắn, thả ngoài, mất focus và mất quyền giữ con trỏ. Thử mở sổ và giả lập ẩn tab. So khung khi hủy với trước khi kéo. Kiểm tra ba dòng xuất phát ở đúng cối dù lấy đá vôi trước, kết thúc trong bát, hết dòng khi quay lại và khi phối xong. Thử tải lại, mất WebGL2 giữa lúc kéo, lỗi vẽ ở khung sau, chặn WebGL2, chặn mô-đun và hết dung lượng. Trong lúc bổ sung phép thử đã sửa cách đợi sự kiện đóng sổ và chạm đúng lớp hạt trên khay SVG.
- `play` kiểm tra nháp cũ v1/v2, lỗi lưu, sổ tay, ba xưởng, làm lại một món, ôn tập và xuất PNG. Thử tám cỡ, vùng bấm tối thiểu 48 × 48 px, chuột, cảm ứng mô phỏng và bàn phím. Đi qua 16 và 6 mốc trình chiếu ở hai cỡ máy chiếu. Thử riêng từ nháp `phase3.json` làm lại lọ, bỏ soda, vào mốc 0:30, lấy ba loại trong bài mẫu rồi nghiền, phối và sang lò. Thoát mẫu giữ nguyên dữ liệu học sinh ở cả hai đường hiển thị.
- `sill` kiểm tra phần dùng chung trên bậu ở hai góc, xoay lọ, chọn vật thật, không chọn nhầm đạo cụ, phục hồi nháp và dự phòng. Chữ 125/150/200% qua các cỡ của bộ thử. Tương phản tính từ màu CSS đạt 13,92:1 cho chữ trên nút nguyên liệu, 8,35:1 khi chọn, 3,61:1 cho viền trên nền ngà, 6,27:1 cho nét focus, 9,99:1 cho nút chính và 5,43:1 khi khóa.

**Đo trên Chromium headless** · ANGLE Vulkan SwiftShader, 390 × 844, DPR 1, giảm chuyển động. Mở bài với dữ liệu trống, sau đó vào 01 → 02 → 03. Gzip tính từng tệp. Kích thước ZIP theo `build.py` mặc định, đã so từng tệp với thư mục dựng.

| Phép đo | V06 | V07 |
|---|---:|---:|
| Mở bài, số tệp / byte | 29 / 917.954 | 29 / 918.209 |
| Mở bài, byte gzip trên ngân sách 1.500.000 | 253.891 | 253.974 |
| Gzip tăng thêm từng xưởng, byte | 15.176 / 23.337 / 22.930 | 17.682 / 23.337 / 22.930 |
| ZIP, số tệp / byte | 65 / 371.684 | 65 / 374.277 |
| Chọn khay, lượt vẽ / tam giác | 73 / 43.328 | 61 / 40.506 |
| Geometry / texture / bộ đệm | 69 / 5 / 280 | 41 / 7 / 171 |
| Canvas trong DOM / bộ lắng nghe | 4 / 163 | 4 / 163 |
| Khung thêm khi đứng yên / giả lập ẩn, mỗi lần 1 giây | 0 / 0 | 0 / 0 |
| Bấm nút cát, JS đồng bộ, trung vị / p95 (ms) | 4,45 / 12,90 | 3,60 / 6,00 |
| Tới lần gọi rAF tiếp theo, trung vị / p95 (ms) | 87,55 / 105,50 | 86,85 / 93,40 |

**Bộ nhớ và giới hạn** · Sau làm nóng, đi 01 → bậu → 01. Ở vòng 0/5/10/30, các số tài nguyên trong bảng giữ nguyên. Heap JS sau thu gom ở V06 là 6.831.528 / 7.122.764 / 7.237.708 / 7.655.932 byte, ở V07 là 6.574.348 / 6.796.616 / 6.902.960 / 7.252.648 byte. Chạy thêm từ xưởng 01 với `WeakRef`, còn truy cập được 1 trong 31 cảnh bàn sau vòng 30, số bộ đệm giữ ở 171. Chưa quy hết mức tăng 678.300 byte của V07. Tiếp tục theo dõi ở V23. Thời gian lấy và trả cát đo riêng sau các bộ thử, bỏ bốn lượt làm nóng rồi lấy 20 lượt. Nhịp gọi lại không cho biết thời điểm điểm ảnh xuất hiện trên màn hình. Chưa xác nhận mốc 100 ms, 30/60 khung hình mỗi giây, điện thoại, máy chiếu thật hoặc diễn tập theo đồng hồ.

**Git và phát hành** · Đã xác minh [7478cb2](https://github.com/NgVietKhang/Pottery/commit/7478cb293dad6c9d9d679e561b9d0734d15b77be) trên `origin/main`. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51872362410) thành công. [Pages](https://ngvietkhang.github.io/Pottery/#thuy-tinh) trả HTTP 200. Bảy tệp JS/CSS trùng từng byte với bản dựng. HTML trùng khi thêm thuộc tính đường dẫn học sinh theo workflow. Trên Pages đã thử thiếu nguyên liệu rồi lấy đủ, nghiền, phối và chuyển sang lò bằng nút ở cả WebGL2 và SVG, có bật giảm chuyển động. Tiếp theo là [V08 · Lò nấu, bọt khí và hạ nhiệt](PROMPTS-3D-V2.md#v08).

### V06 · Màn mở bài và khung thao tác · Đạt

**Phạm vi** · Bắt đầu từ `origin/main` ở `6d0d657`, giữ nguyên nhánh `work` tại `d60ad8f`. Theo phương án D và [cột A](mau-3d/Bo-cuc.webp), thanh trên có lọ nét đơn và sổ tay. Dùng nền ngà `#FAF6ED`, mực `#222E34`, nút lam `#214370` bo 5 px. Tên xưởng ở trang đầu và tiêu đề mở bài có chân. Lời mời, câu hỏi và điều khiển dùng chữ hệ thống. Giữ cảnh V05, các bước, công thức Bài 5, lời giảng và định dạng nháp. Câu mở bài chỉ hỏi vị trí thủy tinh trên chậu.

**Cách thử** · Bấm **Vào xưởng**, lấy cát, về trang đầu và tải lại. Bậu vẫn là ba món mẫu. Dòng **Tiếp theo** chỉ xưởng thủy tinh có bản nháp. **Chơi tiếp** giữ cát đã chọn. Vào **Chọn xưởng** để đổi xưởng. Tên xưởng hiện tại có gạch dưới và `aria-current`. Khi làm lại, **Nháp mới · Giữ món cũ** cho biết món đã lưu vẫn ở trên bậu. **Bắt đầu lại** đặt tiêu điểm vào **Giữ hành trình**. Escape hủy và trả tiêu điểm. Chỉ **Xóa và bắt đầu lại** mới đặt lại cả ba xưởng.

**Ảnh đối chiếu** · Gói `V06.zip` ngoài Git có `V06/index.html` để chọn 48 cặp ảnh toàn màn cùng dữ liệu và góc nhìn, cùng ảnh của hai bộ `final` và trình chiếu. Tám cỡ có hai góc của mẫu. Các cỡ 320 × 568, 390 × 844, 568 × 320 và 1366 × 768 có thêm nháp `phase2.json`, danh sách, xác nhận, chữ 200%, bộ ba `phase3.json` kèm bệ vân 1 và ba trạng thái 2D. Ở 390 × 844, thanh trên 64 px, phần giới thiệu 128 px, cảnh 392 px và dòng đổi góc 49 px kể cả đường kẻ. Cột thao tác ở 1366 × 768 rộng 380 px. So với A, thêm trạng thái ngay cạnh nút đổi góc để phân biệt mẫu và bài làm.

**Lỗi đã sửa khi thử** · Ở 320 × 568, dòng trạng thái của nháp làm lại từng khiến trang cao dư 7 px. Rút gọn dòng này và giữ giải thích ở danh sách. Đã tách quy tắc dàn nút khỏi phần tiêu đề sau khi phát hiện tiêu đề xuống bốn dòng. Ảnh trình chiếu cho thấy câu hỏi lặp và nút học sinh lọt vào dưới bậu khi chuyển nút đổi góc. Đã ẩn các mục đó trong bản mẫu và bổ sung kiểm thử cho cả hai thời lượng.

**Lệnh** · Chạy trong repo. Biến `$flat` trỏ tới tệp thực thi tạm gồm dòng `#!/bin/sh` và `exec /usr/bin/chromium --disable-webgl "$@"`.

```sh
python3 build.py
python3 -u tests/sill.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/final.py --chromium /usr/bin/chromium --photos ../V06/kiem-3d
python3 -u tests/final.py --chromium /usr/bin/chromium --flat --photos ../V06/kiem-2d
```

- `sill` kiểm tra chạm và phím ở hai góc, thả ngoài, mất focus, đổi lọ 92 → 22, nháp cũ, lỗi cục bộ, mất WebGL2, chặn WebGL2 và chặn mô-đun.
- `final` so 65 tệp ZIP với bản dựng, chặn mạng ngoài, thử 11 mốc cũ và thêm trang có nháp, chọn xưởng, xác nhận đặt lại. Thử 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768 và 1920 × 1080 ở 100/125/150/200% trên cả hai đường hiển thị. Trang vừa chiều cao ở mức mặc định. Khi chữ lớn, cho cuộn dọc. Nút kiểm tra đạt tối thiểu 48 × 48 px. Thử lỗi sau khung đầu ở lọ, lò và bậu, tải PNG dự phòng. Thử thêm ở 200% bằng bàn phím trên 320 × 568 và 568 × 320, có tải lại, giữ và xóa nháp.
- Tỉ số tương phản tính từ màu CSS trên giấy ngà đạt 12,91:1 cho mực than, 6,15:1 cho lời mời, 6,27:1 cho viền focus và 3,61:1 cho viền nút phụ. Chữ trắng trên lam đạt 9,99:1. Mực than trên nền chọn đạt 11,48:1. Chữ nút vô hiệu trên nền xám đạt 5,43:1.
- `play` chạy hành trình học sinh, sổ tay và hồi quy ba xưởng. Thử nháp cũ v1 và v2, lỗi lưu, chạm mô phỏng, chuột, phím, ngắt thao tác, xoay máy, thay một món, ôn bài, tải PNG và đặt lại. Bản trình chiếu đi bằng phím qua 16 mốc 6 phút và 6 mốc 3 phút ở 1366 × 768 và 1920 × 1080. Dừng, mở sổ, trở về và thoát mẫu giữ nguyên bốn khóa của học sinh.

**Đo trên Chromium 156.0.8078.79 headless** · ANGLE Vulkan SwiftShader, 390 × 844, DPR 1, giảm chuyển động. Dùng cùng tệp nháp trống ở cả hai bản. Gzip tính riêng từng tệp theo cách đo của `tests/measure.py`. Không nạp ba xưởng ngay khi mở trang.

| Phép đo | V05 | V06 |
|---|---:|---:|
| Mở bài, số tệp / byte | 29 / 918.323 | 29 / 917.954 |
| Mở bài, byte gzip trên ngân sách 1.500.000 | 254.291 | 253.891 |
| Vào 01 rồi 02 rồi 03, byte gzip thêm từng xưởng | 15.176 / 23.337 / 22.930 | 15.176 / 23.337 / 22.930 |
| ZIP mặc định, số tệp / byte | 65 / 372.077 | 65 / 371.684 |
| Lượt vẽ / tam giác khi đổi góc | 134 / 63.298 | 134 / 63.298 |
| Geometry / texture / bộ đệm | 67 / 9 / 285 | 67 / 9 / 285 |
| Canvas trong DOM / bộ lắng nghe | 4 / 169 | 4 / 169 |
| Khung thêm trong 1 giây đứng yên / giả lập ẩn | 0 / 0 | 0 / 0 |
| Đổi góc, JS đồng bộ, trung vị / p95 (ms) | 1,00 / 1,52 | 1,10 / 1,62 |
| Tới lần gọi rAF kế tiếp, trung vị / p95 (ms) | 105,50 / 167,96 | 107,50 / 119,61 |

**Bộ nhớ và giới hạn** · Sau làm nóng, đi bậu → 01 → bậu và đổi góc. Ở vòng 0/5/10/30, số tài nguyên trong bảng giữ nguyên. Heap JS sau thu gom ở V05 là 6.972.000 / 7.257.476 / 7.388.828 / 7.813.676 byte, ở V06 là 7.037.540 / 7.285.604 / 7.422.112 / 7.813.476 byte. Theo dõi bằng `WeakRef`, chỉ còn truy cập được 1 trong 71 cảnh ở vòng 30 trên mỗi bản. Bản thân bộ đo cũng giữ tham chiếu yếu. Chưa quy hết phần tăng 775.936 byte của V06, tiếp tục theo dõi ở V23. Đo nhịp riêng sau khi kết thúc các bộ thử, bỏ 4 lượt làm nóng, lấy 20 lượt. Thời gian tới rAF không đo độ trễ hiển thị. Chưa xác nhận mốc 100 ms, 30/60 khung hình mỗi giây, điện thoại, máy chiếu thật hoặc diễn tập theo đồng hồ.

**Git và phát hành** · Đã xác minh [6660d30](https://github.com/NgVietKhang/Pottery/commit/6660d30f1429545a8e29e30e28f4981c1e7695ca) trên `origin/main`. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51815628447) thành công. [Pages](https://ngvietkhang.github.io/Pottery/) trả HTTP 200. Bảy tệp CSS và JS thay đổi trùng từng byte với bản dựng. HTML trùng khi thêm thuộc tính đường dẫn học sinh theo workflow. Trên Pages, cả WebGL2 và 2D đều qua lấy cát, về trang đầu, tải lại, mở danh sách, hủy đặt lại, chơi tiếp, mở trình chiếu có QR rồi thoát. Chưa thử quét QR bằng điện thoại thật. Tiếp theo là [V07 · Ba khay và ba cối](PROMPTS-3D-V2.md#v07).

### V05 · Không gian bậu và cách chọn vật · Đạt

**Phạm vi** · Lấy `48fe14d` từ `origin/main`, giữ nhánh `work` tại `d60ad8f`. Trang đầu, Góc xanh và PNG dùng phòng riêng trong `sill-room.js`. Theo phương án D và [mẫu A](mau-3d/A.webp), hai cánh chớp xanh bên trái có khung, lưng và 56 nan nghiêng chung một lượt vẽ. Sáu ván gỗ bo cạnh đỡ bệ, bát pha màu bên trái và ống cọ bên phải. Kệ có ba mẫu gốm. Vân gỗ, vôi, vệt nắng và bóng tiếp xúc được vẽ bằng mã. Bóng tĩnh không mô phỏng từng cành lá. Không thay phòng của các xưởng, giao diện V06, công thức Bài 5, dữ liệu lưu hoặc tranh 2D.

**Cách thử** · Ở trang đầu, đổi góc bằng nút hình khối. Chạm hoa ngà để mở xưởng 01, lá trên chậu để mở xưởng 02, mép bệ để mở xưởng 03. Ở Góc xanh, ba điểm đó mở đúng câu ôn. Tia chỉ xét các lưới con của lọ, chậu và bệ theo khoảng cách. Bắt đầu và kết thúc trên cùng món mới chọn. Kệ, bát và ống cọ không chuyển trang. Khi thiếu WebGL2, dùng **Chọn xưởng** hoặc ba nút ôn. Khi vùng cảnh hẹp hơn 360 hoặc thấp hơn 330 CSS px, ẩn kệ. PNG luôn dùng góc chính đầy đủ.

**Ảnh đối chiếu** · Gói `V05.zip` ngoài Git có `V05/index.html`, dữ liệu thử, ảnh và nhật ký. Đã xem 24 cặp ở 320 × 568, 1366 × 768 (DPR 1) và 390 × 844 (DPR 2). Từng cỡ có góc chính và nghiêng cho mẫu, nháp `phase3.json` kèm bệ v1, lọ làm lại từ 92 xuống 22 và Góc xanh. Giữ hai vị trí camera, nới khung ở màn hẹp để thấy dụng cụ. Lúc đầu nới cả khung xuất làm lệch vị trí bệ. Đã trả khung PNG về bề rộng cũ 7,35. Ba cặp còn lại là ảnh tải 1080 × 1350 tên An, màn dự phòng sau lỗi vẽ và PNG 2D. Trong mỗi bản, ảnh tải từ hai góc ở 320 và 390 trùng nhau. Cả ảnh màn hình dự phòng và PNG 2D trùng từng byte giữa hai bản.

**Lệnh** · Chạy tại gốc repo. Các bộ thử tự phục vụ thư mục con `/Pottery/`. `$flat` trỏ đến tệp tạm chạy `exec /usr/bin/chromium --disable-webgl "$@"`.

```sh
python3 build.py
python3 -u tests/sill.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium /usr/bin/chromium
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/garden3d.py --chromium /usr/bin/chromium --photos ../V05/kiem-thu/anh
```

- `sill` đạt ở hai góc với mẫu, nháp cũ và lọ vừa lưu. Điểm thử cũ không còn nằm trong lá. Đã chiếu điểm bên trong phiến từ lưới thật thay cho tọa độ cũ, tránh cả gân sát đường biên. Thử giữ chuột từ kệ tới hoa, mất tiêu điểm và thả ngoài. Đổi cỡ 320 → 390 khôi phục kệ. Tải lại giữa bước vẽ và đọc nháp hỏng từng phần đúng như trước. Chặn WebGL2 và chặn mô-đun Three.js riêng vẫn đi được cả ba xưởng bằng danh sách và phím.
- `garden3d` đạt tám cỡ, chữ tới 200%, hai dáng, thay từng món, nét và vùng tẩy, mở và tải ảnh, mất WebGL2 và thiếu mô-đun. Chạy thêm `final.fail_frame` ở bậu sau khung đầu, xuất được PNG dự phòng. Thử khi bật chuyển động, từ các bước cuối của ba xưởng lưu lọ 22, chậu Tròn có sóng san hô và bệ vân 1. Tải lại, bấm bằng chuột ở hai góc để ôn rồi về mở bài, chạm lại cả ba món.
- `play` đạt trên WebGL2 và 2D, gồm toàn hành trình, hai nháp gốm v1, ba xưởng, khôi phục, chặn lưu, làm lại một món, phím và cảm ứng mô phỏng. Trình chiếu đi bằng phím qua 16 mốc của bản 6 phút và 6 mốc của bản 3 phút ở 1366 × 768 và 1920 × 1080. Đã thử dừng, mở sổ, trở lại, thoát mẫu và so cả bốn khóa học sinh. Đây là thử chuyển mốc, chưa diễn tập theo đồng hồ thực.

**Tải và vòng đời** · Chromium 156.0.8078.79 headless, ANGLE Vulkan SwiftShader, 390 × 844, DPR 1, giảm chuyển động. Chi phí lần đầu vào 01 / 02 / 03 vẫn lần lượt là 15.176 / 23.337 / 22.930 byte gzip. Dùng `release.unpack` so từng tệp trong ZIP mặc định với bản dựng.

| Phép đo | V04 | V05 |
|---|---:|---:|
| Mở bài, tệp / byte | 28 / 911.811 | 29 / 918.323 |
| Gzip riêng từng tệp mở bài, ngân sách 1.500.000 byte | 251.434 | 254.291 |
| ZIP, tệp / byte | 64 / 369.120 | 65 / 372.077 |
| Lượt vẽ / tam giác, mẫu góc nghiêng | 123 / 59.276 | 134 / 63.298 |
| Geometry / texture / bộ đệm WebGL | 75 / 7 / 330 | 67 / 9 / 285 |
| Canvas trong DOM / bộ lắng nghe | 4 / 165 | 4 / 169 |
| Khung thêm trong 1 giây đứng yên / mô phỏng ẩn | 0 / 0 | 0 / 0 |
| Đổi góc, xử lý JS đồng bộ, trung vị / p95 (ms) | 1,05 / 2,10 | 1,05 / 1,90 |
| Tới lần gọi rAF kế, trung vị / p95 (ms) | 117,95 / 164,40 | 123,80 / 138,50 |

**Giới hạn** · Đo nhịp riêng từng bản sau khi dừng các bộ thử khác, 4 lượt làm nóng và 20 lần đổi góc. Lần đầu V05 chạy đồng thời với hồi quy cho trung vị / p95 tới lần gọi lại là 248,15 / 364,80 ms. Thời gian đến lần gọi lại không đo độ trễ hiển thị. Chưa xác minh mốc 100 ms, 30/60 khung mỗi giây, điện thoại hoặc máy chiếu thật.

**Bộ nhớ** · Qua bậu → thủy tinh → bậu, số geometry, texture, bộ đệm, canvas và bộ lắng nghe giữ nguyên ở lượt 0/5/10/30 sau làm nóng. Heap JS sau thu gom của V04 là 6.916.440 / 7.122.728 / 7.244.528 / 7.721.620 byte, V05 là 7.018.316 / 7.326.180 / 7.428.328 / 7.838.248 byte. Kiểm tra riêng bằng `WeakRef`, ở lượt 30 trong 33 cảnh bậu đã dựng chỉ còn truy cập được 1 cảnh và 1 camera, 135 mesh, 67 geometry, 53 vật liệu và 9 texture như lượt 0. Trong lần gắn bộ đo đó, phần tăng lớn nhất trên ảnh chụp heap thuộc nhóm `code` (600.672 byte). Bản thân bộ đo cũng giữ tham chiếu yếu. Chưa quy hết phần tăng 819.932 byte của lần đo chính, cần tiếp tục theo dõi ở V23.

**Git và phát hành** · Đã xác minh [7f473ee](https://github.com/NgVietKhang/Pottery/commit/7f473eee0f9f72ae7dd95c0257e3e98c2f7a5bbf) trên `origin/main`. [Quy trình phát hành](https://github.com/NgVietKhang/Pottery/actions/runs/51809647227) thành công. [GitHub Pages](https://ngvietkhang.github.io/Pottery/) trả HTTP 200. Ba mô-đun `sill.js`, `sill-room.js` và `studio.js` trùng từng byte với bản dựng. Trên Pages, đã lưu cả ba món, tải lại, thử hai góc ở Góc xanh và trang đầu. PNG tên An của bộ mới trùng từng byte với bản cục bộ. Tiếp theo là [V06](PROMPTS-3D-V2.md#v06).

### V04 · Bệ bê tông có mặt và cạnh · Đạt

**Mô hình** · Bắt đầu từ `1e92ab2` trên `origin/main`, giữ nhánh `work` tại `d60ad8f`. Theo phương án D và [mẫu A](mau-3d/A.webp), `slab(1)` dùng nền bê tông ấm và hạt đá nhỏ phân bố theo cùng một mẫu. Bệ rộng 5,9, sâu 2,95, cao 0,72 đơn vị mô hình. Mép vát 0,047, chân cao 0,089 và lùi 0,135 mỗi phía. Các dải vân từ mặt trên xuống chân tính theo chiều dài thật dọc mặt nghiêng. Chỗ nối giữa các dải ở góc có thể cắt ngang một hạt. Hạt trên bệ cứng là vân bề mặt. Hạt sỏi khi trộn và đổ vẫn có khối.

**Từ khuôn đến bậu** · `models.js` cung cấp kích thước chung cho lòng khuôn, nẹp tạo chân, mặt kê và bóng. `casting-scene.js` rút từng tấm cùng nẹp ra ngoài trước khi nhấc. Bệ đặt tại cao độ mặt gỗ trong xưởng. `scene.js` và `sill.js` dùng chung cách vẽ bóng tiếp xúc trên mặt phẳng. Lọ và chậu lấy cao độ từ cùng bệ ở trang đầu, Góc xanh và PNG. Giữ `{cast:true, pattern:1}`, công đoạn trộn, nhãn tua nhanh, bước xác nhận, Bài 5 và cách vẽ SVG/Canvas dự phòng.

**Ảnh** · Gói riêng `V04.zip` ngoài Git có `V04/index.html`, hai nháp, 24 cặp ảnh và nhật ký. Xem bằng mắt với cùng dữ liệu từ `tests/phase3.json` và nháp xi măng v1. Có sáu cặp ở mỗi cỡ 320 × 568 và 1366 × 768 (DPR 1), 390 × 844 (DPR 2), từ lúc còn khuôn đến bệ rỗng, sau tải lại, Góc xanh ở hai góc và mở bài. Thêm hai cặp cận cảnh góc thấp và cạnh bên bằng camera của bài thử, hai cặp PNG tên An và hai cặp dự phòng 2D. Không thêm góc máy trong giao diện. Ở từng bản, PNG WebGL2 1080 × 1350 tải từ hai góc trùng từng byte. Nạp nguyên nháp đã lưu bằng V03 vào V04 giữ cả ba món, PNG khớp với lần lưu từ V04. PNG 2D trước và sau trùng từng byte.

**Kiểm thử** · Từ gốc repo, các bộ thử tự mở máy chủ cục bộ dưới `/Pottery/`. `$flat` là tệp shell tạm chạy `exec /usr/bin/chromium --disable-webgl "$@"`.

```sh
python3 build.py
python3 -u tests/casting3d.py --chromium /usr/bin/chromium
python3 -u tests/sill.py --chromium /usr/bin/chromium
python3 -u tests/garden3d.py --chromium /usr/bin/chromium --photos ../V04/kiem-thu/anh
python3 -u tests/play.py --chromium "$flat"
python3 -u tests/cement3d.py --chromium /usr/bin/chromium
```

- `casting3d` qua hai nhánh nước và sỏi, chạm, chuột, phím, kéo, thả ngoài, hủy, mất focus, tải lại lúc đổ và đóng rắn, làm lại, nháp hỏng từng phần và hết dung lượng. Dừng, mở sổ, ẩn tab và thoát trình chiếu 3/6 phút giữ bài học sinh. Thêm ca gây lỗi vẽ sau khung đầu, kiểm tra vẫn giữ nước đã chọn và lưu được bệ qua 2D. Cũng qua chặn WebGL2, thiếu mô-đun và mất ngữ cảnh.
- `sill` đo ngay trên cảnh. Khoảng cách chân bệ đến bàn bằng 0. Sai số đáy lọ và chân chậu so với mặt kê đều dưới 0,000001 đơn vị. Trên cả 92 tam giác, tỉ lệ chiều dài cạnh trong UV so với mô hình nằm trong khoảng 0,2985069–0,2985083. Đạt chọn vật ở hai góc, quay lại, thử nháp cũ, mất WebGL2 và chọn bằng danh sách.
- `garden3d` qua đổi góc, thay sản phẩm, giữ nét và vùng tẩy, mở và tải ảnh, thiếu mô-đun và mất ngữ cảnh. Thử riêng `final.fail_frame` sau khung đầu của bậu, tải được PNG 2D. Đã thử tám cỡ và chữ tới 200% ở bàn đúc và Góc xanh.
- `cement3d` qua toàn bộ dây chuyền đến bàn trộn. `play` qua hồi quy 2D cả ba xưởng, hai nháp gốm v1, chuột, cảm ứng mô phỏng, phím, sổ tay, 16 và 6 mốc ở hai cỡ trình chiếu, ôn bài và xuất ảnh.
- Khi bật chuyển động, đã đo khoảng cách tại khuôn trước và trong lúc tháo. Phép thử riêng ban đầu lấy khung đầu sau khi bấm, lúc tấm gỗ đã dịch 0,0032. Đo lại từ khung đứng yên trước khi bấm cho sai số giữa lòng khuôn và bệ dưới 0,000001. Nẹp cách thân bệ 0,04 khi nhấc qua thành. Chân chạm bàn xuyên suốt 20 khung đã ghi. PNG sau khi lưu và tải lại vẫn trùng bản giảm chuyển động.

**Dung lượng và phản hồi** · Chromium 156.0.8078.79 headless, ANGLE Vulkan SwiftShader. ZIP có 64 tệp trùng bản dựng. Ở 390 × 844, DPR 1, giảm chuyển động, gzip riêng từng tài nguyên. Vào xưởng 01 / 02 / 03 lần đầu tải thêm lần lượt 15.176 / 23.337 / 22.930 byte gzip ở cả hai bản.

| Chỉ số | Trước | V04 |
|---|---:|---:|
| Mở bài, 28 tệp (byte) | 909.043 | 911.811 |
| Mở bài, gzip (byte), ngân sách 1.500.000 | 250.538 | 251.434 |
| Bàn đúc sau nhà máy, gzip (byte) | 8.332 | 8.580 |
| ZIP web mặc định (byte) | 367.976 | 369.120 |
| Lệnh vẽ / tam giác ở bước đã lưu bệ | 46 / 8.882 | 44 / 8.862 |
| Đổi góc bệ, xử lý JS đồng bộ, trung vị / p95 (ms) | 0,15 / 0,30 | 0,15 / 0,40 |
| Đến lần gọi rAF kế, trung vị / p95 (ms) | 67,30 / 87,17 | 63,55 / 77,78 |
| Khung thêm khi đứng yên / mô phỏng ẩn tab, mỗi lần 1 giây | 0 / 0 | 0 / 0 |

Đo 20 lần đổi góc sau 4 lượt làm nóng, có bộ thử khác chạy cùng máy. Thời gian đến lần gọi lại không đo độ trễ hiển thị. Chưa xác minh phản hồi trong 100 ms hoặc 30/60 khung mỗi giây trên thiết bị thật, chưa thử điện thoại hay máy chiếu thật.

**Vòng đời** · Sau làm nóng, qua lại Góc xanh → bệ đã lưu. Tại lượt 0/5/10/30, V04 giữ 40 geometry, 7 texture, 176 bộ đệm WebGL, 4 canvas trong DOM và 90 bộ lắng nghe. Bản gốc có 42 geometry và 183 bộ đệm. Heap JS sau thu gom trước là 6.351.480 / 6.798.800 / 7.007.848 / 7.465.912 byte, sau là 6.390.120 / 6.916.588 / 7.099.592 / 7.619.284 byte. Cả hai bản đều tăng. Chưa tách hết phần tăng khoảng 1,23 MB ở V04, cần theo dõi thêm ở V23.

**Thử lại** · Trong xưởng 03, từ bước vữa chọn **Thêm sỏi → Đổ khuôn → Tua nhanh đóng rắn → Tháo khuôn**. Đổi góc, chọn **Lưu cho góc xanh**, tải lại, mở **Góc xanh** và **Lưu ảnh** ở cả hai góc.

**Git và phát hành** · Đã xác minh [135fc56](https://github.com/NgVietKhang/Pottery/commit/135fc566c3d0ef54b3536324f67f79ca762f5f02) trên `origin/main`. [Quy trình phát hành](https://github.com/NgVietKhang/Pottery/actions/runs/51807246073) thành công. [GitHub Pages](https://ngvietkhang.github.io/Pottery/) trả HTTP 200, bốn mô-đun đã sửa trùng từng byte với bản thử. Trên Pages đã đổi góc trong xưởng, tháo khuôn, lưu, tải lại, kiểm tra tiếp xúc và tải PNG trùng bản cục bộ. Tiếp theo là [V05](PROMPTS-3D-V2.md#v05).

### V03 · Chậu gốm và lớp mực dùng chung · Đạt

**Phạm vi** · Đã đưa bản cục bộ lên `d60ad8f` của `origin/main` bằng fast-forward. Theo phương án D và [mẫu A](mau-3d/A.webp), `geometryFor` thêm gờ bo, rãnh dưới gờ, đáy khoét nông và vòng chân chạm mặt kê. Các lát thân Tròn và Loe cùng cao độ để đổi dáng trên bàn xoay. Vết tiện nhẹ theo chiều cao, đất mờ dần khi khô. Độ bóng và phản sáng cửa sổ phụ thuộc phần đã phủ, giảm chói ở biên để đọc được lam, ngọc, san hô và vàng trên nền ngà.

**Dữ liệu** · Bàn xoay, bàn vẽ, lò và bậu dùng chung vật liệu trong `vessel.js`. Mực Canvas 800 × 800 có alpha, tách khỏi nền và men. Bàn xoay bỏ lưới màu chồng bên ngoài. Giữ `scaleAt`, `replay`, tọa độ 0–4000, nhóm tam giác phía trước và quy tắc tẩy. Bậu WebGL2 và ảnh Canvas 2D chỉ dùng cành lá lam với chỉ kép khi thiếu sản phẩm gốm. Chậu trơn hoặc tẩy hết vẫn trơn. Giữ riêng các dấu mẫu của bài trình chiếu, ví dụ trong kính soi, các chế độ cọ, xác nhận lưu và nội dung Bài 5.

**Đối chiếu** · Gói riêng `V03.zip` có `V03/index.html`, nháp thử, ảnh và nhật ký ngoài Git. Đã xem 42 cặp cùng dữ liệu và góc trên Chromium headless, giảm chuyển động. Có 20 cặp ở 390 × 844 (DPR 2), 10 cặp mỗi cỡ 320 × 568 và 1366 × 768 (DPR 1), thêm hai cặp PNG 1080 × 1350 mang tên An. Trên cả hai bản, ảnh tải của cùng nháp ở hai góc trùng từng byte. Ảnh sau vẫn thấy miệng, chân, sen, sóng, nét ngọc sát mép và vết tẩy giữa nét san hô. Khi quay phải, nét gần biên đi vào giữa mặt thấy được.

**Chạy từ gốc repo** · Dùng bản dựng ở đường dẫn con `/Pottery/`.

```sh
python3 build.py
python3 -u tests/clay3d.py --chromium /usr/bin/chromium
python3 -u tests/paint3d.py --chromium /usr/bin/chromium
python3 -u tests/kiln.py --chromium /usr/bin/chromium
python3 -u tests/garden3d.py --chromium /usr/bin/chromium --photos ../V03/kiem-thu/anh
python3 -u tests/play.py --chromium "$flat"
```

- Thêm phép thử trong `paint3d`. So ảnh lớp màu bàn xoay và lò với Canvas bàn vẽ. Quay mô hình 180° trong bộ thử để kiểm tra phần ngoài khoảng xoay của giao diện. Trên khung 320 × 320, đếm điểm có tổng chênh lệch tuyệt đối ba kênh RGB trên 20 so với cùng chậu trơn. Mặt trước Tròn / Loe / mẫu khác 10.654 / 10.767 / 12.262 điểm. Cả ba mặt sau và hai chậu tẩy hết đều khác 0 điểm.
- Lần đầu chạy `clay3d` cùng lúc chụp ảnh quá 4 giây chờ `draw` sau khi đóng sổ ở bước làm khô. Chạy riêng qua với cùng ngưỡng. Đã thử đóng sổ, ẩn tab, mất con trỏ, hỏng nháp, hết dung lượng, thiếu mô-đun, chặn WebGL2 và mất ngữ cảnh.
- `kiln` qua WebGL2 và hai đường dự phòng sau sáu lần chạy chưa trọn. Ba lần quá hạn 4 giây chờ mở lò hoặc quay về xem men, kể cả một lần chạy riêng. Ba lần còn lại liên quan thời điểm đọc mức nhiệt và nút, làm nguội sau tải lại và mở chọn xưởng sau ẩn tab. Sửa bài thử để đọc nút cùng lúc với mức nhiệt, bắt mốc đầu tiên bằng `MutationObserver` khi tải lại và mở chọn xưởng trong cùng lượt hiện lại tab. Vẫn kiểm tra nút bị khóa khi giữ nhiệt và làm nguội, chờ 1.400 ms khi ẩn và 1.200 ms trong hộp chọn. Giữ giới hạn chờ, thời gian nung và logic lò. Máy ảo chậm vẫn có thể quá hạn.
- `$flat` là tệp shell tạm chạy `/usr/bin/chromium --disable-webgl "$@"`. Toàn bộ `play.py` qua hồi quy 2D ở ba xưởng, hành trình, sổ tay và cả 16 / 6 mốc ở hai cỡ trình chiếu. Đã thử chuột, phím, cảm ứng mô phỏng, mất capture, thả ngoài, mất focus và đổi hướng. Kiểm tra riêng trên WebGL2 bằng `lesson.sample` và `lesson.isolation` ở 1366 × 768. Thoát mẫu giữ ảnh bàn vẽ và cả bốn khóa. Hai nháp v1 từ `phase1.json` ở bước vẽ và xem trước đều giữ nét sát biên sau đổi dáng trên cả hai đường hiển thị.
- Kiểm tra bổ sung với hai nháp trong gói ảnh và hai bản bỏ hết nét. Trên WebGL2 và 2D, đi từ vẽ đến nung, soi, lưu, tải lại và xuất PNG. Đổi góc ở bàn và lò nếu có. Cả tám ảnh đúng 1080 × 1350. So với chậu trơn cùng dáng, mỗi ảnh có nét đều giữ bốn màu, mép ngọc và khoảng trống giữa hai đoạn san hô. Gây lỗi vẽ sau khung đầu ở bàn xoay, bàn vẽ, lò và bậu. Cả bốn về 2D, tiếp tục đổi dáng, đặt bút, giữ mức nhiệt hoặc tải PNG. Lần đầu chạy đoạn thử bổ sung nháp v1 mở nhầm trang đầu, đã chạy lại đúng `#gom`.
- `garden3d` qua 8 kích thước và phóng chữ tới 200%, thay từng sản phẩm, tải và mở ảnh, đổi góc, mất WebGL2 và thiếu mô-đun. Vùng tẩy 31 × 24 px trên ảnh thử ở lệnh này lộ nền ngà giữa hai phần san hô. Hai PNG từ hai góc trùng từng byte.

**Tải và phản hồi** · Chromium 156.0.8078.79 headless, ANGLE Vulkan SwiftShader, HTTP cục bộ ở 390 × 844. ZIP gồm 64 tệp trùng từng byte với thư mục dựng. Chỉ đổi `art.js`, `drawing.js`, `paint-scene.js`, `patterns.js`, `sill.js` và `vessel.js`. Mở bài DPR 3, gzip riêng từng tài nguyên. Các lần vào xưởng 01 / 02 / 03 đầu tiên vẫn tải thêm 15.176 / 23.337 / 22.930 byte gzip.

| Chỉ số | Trước | V03 |
|---|---:|---:|
| Mở bài, 28 tệp (byte) | 906.050 | 909.043 |
| Mở bài, gzip (byte), ngân sách 1.500.000 | 249.253 | 250.538 |
| ZIP cục bộ (byte) | 367.365 | 367.976 |
| Lệnh vẽ / tam giác của cả bàn vẽ | 72 / 37.662 | 72 / 39.582 |
| Đổi góc, xử lý đồng bộ, trung vị / p95 (ms) | 13,9 / 44,6 | 9,4 / 26,1 |
| Đổi góc tới rAF kế, trung vị / p95 (ms) | 321,5 / 450,6 | 218,7 / 346,7 |
| Xử lý đồng bộ khi di bút, trung vị / p95 (ms) | 1,4 / 3,6 | 2,0 / 5,0 |
| Khoảng giữa hai rAF khi di bút, trung vị / p95 (ms) | 16,7 / 141,6 | 16,7 / 166,7 |
| Khung thêm khi đứng yên / mô phỏng tab ẩn, mỗi lần 1 giây | 0 / 0 | 0 / 0 |

Dùng nháp Tròn bốn màu, DPR 1, giảm chuyển động. Đổi giữa Vẽ và Xoay xem 20 lần sau 4 lượt làm nóng, đo 34 sự kiện di bút, 151 / 152 khoảng giữa các lần gọi lại của trình duyệt. Một lần mở bài đến canvas và phông mất 4.240,8 / 3.071,9 ms. Độ trễ cao ở một số khung, nhất là p95 khi di bút. Đây là phép đo trên máy ảo có tải thay đổi. Chưa xác nhận phản hồi hiển thị trong 100 ms hoặc 30/60 khung mỗi giây trên thiết bị thật, chưa thử điện thoại hay máy chiếu thật.

**Vòng đời** · Quay lại tạo dáng rồi làm khô và về bàn vẽ. Sau khi làm nóng, ở lượt 0/5/10/30, cả hai bản đều có 69 geometry, 13 texture, 281 bộ đệm WebGL, 4 canvas trong DOM và 116 bộ lắng nghe. Sau thu gom, theo dõi bằng `WeakRef` còn một cảnh. Heap JS trước là 5.428.528 / 5.855.060 / 6.037.668 / 6.451.904 byte, sau là 5.440.128 / 5.820.180 / 6.021.320 / 6.451.924 byte. Mức tăng khoảng 1 MB xuất hiện cả ở bản gốc. Chưa tách hết chi phí theo dõi và bộ nhớ giữ lại, cần kiểm tra tiếp ở V23.

**Git và cách thử** · Đã xác minh [bf0b1c2](https://github.com/NgVietKhang/Pottery/commit/bf0b1c2b043d474de1506b2ae7ddb6f1e7fe49d0) trên `origin/main`. Workflow phát hành thành công. [GitHub Pages](https://ngvietkhang.github.io/Pottery/) trả HTTP 200, sáu mô-đun trùng bản đã thử. HTML chỉ khác thuộc tính `data-student` do workflow gắn URL học sinh. Đã mở WebGL2 trên Pages, đổi góc bậu, xoay nháp Tròn, xem trước men, kiểm tra nét và khoảng tẩy, mở sản phẩm thử và tải PNG 1080 × 1350. Để thử lại, vào xưởng gốm, chọn Tròn hoặc Loe, vẽ và tẩy một đoạn, bấm **Xoay xem** rồi **Vẽ**. Phủ men, nung, soi, lưu và vào Góc xanh. Thử thêm lượt để trơn. Tiếp theo là [V04](PROMPTS-3D-V2.md#v04).

### V02 · Lọ thủy tinh theo góc nhìn · Đạt

**Mô hình và phương án D** · Từ `fc55f91` trên `origin/main`, giữ đường sinh Bézier theo `air` và màu kính xanh rêu `#258974` của [A](mau-3d/A.webp). Trong `models.js`, vành bo nối vỏ với lòng lọ, đáy trong cao hơn mặt kê 0,14 đơn vị mô hình. Mặt nước ở cao độ 1,305, có mép cong và đường nước tính từ giao điểm với thành trong. `studio.js` giới hạn độ xòe của đầu cành theo bán kính phần đáy phẳng. Xưởng, mở bài, Góc xanh và PNG dùng chung lọ. Giữ nháp `{air, finished}`, bước xác nhận, cách thổi, nội dung Bài 5 và đường SVG/Canvas 2D.

**Vệt cửa** · Lấy độ mảnh và chuyển động của [C](mau-3d/C.webp). Tính hướng phản xạ trong phòng từ pháp tuyến và hướng nhìn, phân biệt camera trực giao ở xưởng với camera phối cảnh ở bậu và ảnh. Trên ống, nội suy cả vị trí và pháp tuyến theo lượng hơi. Đã sửa nét đứt khi nghiêng bằng cách chiếu hướng phản xạ lên trục ngang của cửa. Đây là phản xạ gần đúng, không mô phỏng khúc xạ qua nhiều lớp hoặc nước sóng sánh.

**Ảnh và nháp** · Gói riêng `V02.zip` có trang so sánh `V02/index.html`, ảnh gốc, hai nháp và nhật ký. Đã xem cùng dữ liệu trước/sau trên Chromium 156.0.8078.79 headless, ANGLE Vulkan SwiftShader, giảm chuyển động. Có 36 cặp ảnh trên ống, ở xưởng sau tải lại và ở Góc xanh sau tải lại, với hơi 22 và 92, hai góc, 320 × 568 và 390 × 844 ở DPR 2, 1366 × 768 ở DPR 1. Bốn cặp còn lại là PNG tải từ hai góc. Ở từng bản, hai PNG 1080 × 1350 của cùng một nháp trùng từng byte. Vành, viền đáy và vệt trên vai thay đổi khi nghiêng. Giữa hai góc ở 390 × 844, vệt cửa trái dịch vào giữa khoảng 12% bề ngang phần kính đo được ở lọ hẹp và 11% ở lọ rộng. Vẫn thấy cành và mực nước. Khi chụp có một lần máy chủ HTTP cục bộ ghi `BrokenPipeError` lúc tải lại, cả 40 cặp đều mở và giải mã được.

**Kiểm thử trên bản dựng** · Chạy từ gốc repo dưới đường dẫn con `/Pottery/`.

```sh
python3 build.py
python3 -u tests/glass3d.py --chromium /usr/bin/chromium
python3 -u tests/sill.py --chromium /usr/bin/chromium
python3 -u tests/garden3d.py --chromium /usr/bin/chromium --photos ../V02/kiem-thu/anh
```

- `glass3d` thử thêm 100 mức hơi từ 1 đến 100. Kiểm tra vị trí đỉnh vành sau biến dạng với vòng đầu ống, chỗ nối vành với lòng, các đỉnh cành, nước và đường nước so với đáy và tiết diện trong. Với hai nháp thủy tinh v1 từ `phase3.json`, đo lại vệt cửa bằng điểm ảnh ở hai góc, quay về góc đầu và đối chiếu nháp. Đã thử chạm, kéo, bàn phím, đổi công suất, mất focus, mở sổ và ẩn tab.
- `sill` và `garden3d` qua chọn ba món, chạm hoa và lá, làm lại lọ, nháp v2, thay từng sản phẩm, chữ 125–200%, nét lam, nét san hô, vùng tẩy và xuất PNG. Chặn WebGL2, thiếu mô-đun, mất ngữ cảnh, nháp lỗi và hết dung lượng đều có đường tiếp tục. Gây lỗi vẽ sau khung đầu bằng `final.fail_frame` ở lọ và bậu, kiểm tra thổi lại, xác nhận lọ hẹp và tải ảnh 2D.
- `lesson.isolation` ở 1366 × 768 với WebGL2 kiểm tra dừng khi thổi, phím P/C, sổ, hai ảnh và thoát mẫu. Bốn khóa lưu của học sinh giữ nguyên. Chạy thêm `python3 -u tests/play.py --chromium "$flat"` với `$flat` trỏ tới tệp shell tạm có quyền thực thi gọi `/usr/bin/chromium --disable-webgl "$@"`. Đạt đường 2D qua 16 và 6 mốc trình chiếu ở 1366 × 768 và 1920 × 1080, hai nháp gốm cũ ở `phase1.json` và `phase2.json`, hồi quy chuột, phím, chạm mô phỏng, mất capture, xoay máy và chuyển tab.

**Tải và vòng đời** · ZIP 64 tệp trùng với bản dựng, chỉ đổi `models.js` và `studio.js`. Đo qua HTTP cục bộ ở 390 × 844, mở bài DPR 3, gzip từng tài nguyên. Các lần vào xưởng 01 / 02 / 03 lần đầu vẫn tải thêm lần lượt 15.176 / 23.337 / 22.930 byte gzip.

| Chỉ số | Trước | V02 |
|---|---:|---:|
| Mở bài, 28 tệp (byte) | 903.202 | 906.050 |
| Mở bài, gzip (byte), ngân sách 1.500.000 | 248.014 | 249.253 |
| ZIP web cục bộ (byte) | 366.124 | 367.365 |
| Lệnh vẽ / tam giác, lọ đã lưu ở xưởng | 83 / 50.656 | 82 / 33.728 |
| Xử lý JS đồng bộ khi đổi góc, trung vị / p95 (ms) | 8,9 / 22,6 | 3,6 / 14,4 |
| Tới lần gọi rAF kế, trung vị / p95 (ms) | 906,5 / 1.319,9 | 314,1 / 715,6 |
| Khung vẽ thêm khi đứng yên / mô phỏng ẩn tab (mỗi lần 1 giây) | 0 / 0 | 0 / 0 |

**Giới hạn đo** · Đổi góc lọ 92 ở 390 × 844, DPR 1, giảm chuyển động, lấy 20 lần sau làm nóng. Thời gian tới callback gồm cả lúc chờ trình duyệt. Thời gian mở bài tới canvas và phông ở lượt đo dung lượng là 8.478,8 / 6.980,9 ms trước/sau. Máy ảo còn chạy kiểm thử khác, tải thay đổi giữa các lượt. Không dùng chênh lệch này để kết luận tăng tốc. Chưa xác minh phản hồi trong 100 ms, 30/60 khung mỗi giây, điện thoại hay máy chiếu thật. Lệnh đo thêm `tests/measure.py` trên bản gốc dừng chủ động sau phần bậu, thổi, vẽ và đất. Bảng trên dùng phép đo riêng cùng kịch bản cho cả hai bản.

**Theo dõi bộ nhớ** · Sau làm nóng, lặp Thổi lại → Tròn → Hoàn thiện lọ. Tại lượt 0/5/10/30 trên V02, số geometry là 37/36/36/36 và bộ đệm WebGL là 153/149/149/149. Bản gốc nhiều hơn một bộ đệm ở từng mốc. Hai bản đều giữ 4 texture, 4 canvas trong DOM và 83 bộ lắng nghe. Theo dõi bằng `WeakRef` sau thu gom chỉ thấy một cảnh còn sống. Heap JS trước là 4.947.332 / 5.180.128 / 5.323.900 / 5.714.940 byte, sau là 4.903.176 / 5.174.104 / 5.328.416 / 5.714.532 byte. Chưa xác định hết phần tăng khoảng 0,81 MB ở bản mới, tiếp tục theo dõi ở V23.

**Lưu ý kiểm thử** · Trong ba lượt bổ sung khi máy bận, gửi lệnh chuột tuần tự không đạt tỉ lệ bề ngang 1,45. Hai lần có đo dấu thời gian ghi nhận 1.238,3 và 1.151,0 ms giữa hai sự kiện cho nhịp dự kiến 180 ms. Khi hẹn gửi lệnh nhả độc lập với thời gian chờ lệnh nhấn, Chromium ghi nhận 189,9 và 2.418,1 ms, lưu hơi 21 và 87 theo đúng công thức cũ. Sau tải lại và xác nhận, phần kính rộng 109 và 225 px. Giữ nguyên ngưỡng so và cách thổi. Chạy lại riêng phép thử tuần tự đạt 157 và 233 px với khoảng thực tế 761,0 và 2.873,1 ms, mở sổ khi giữ không tự lưu. Lượt `play.py` 2D chạy đồng thời hết 4 giây chờ bước `hard` khi thử lại đóng rắn. Chạy lại toàn bộ đạt với cùng giới hạn.

**Git và cách thử** · Mã web và bài thử ở [a293dda](https://github.com/NgVietKhang/Pottery/commit/a293ddadba17928a6bb911524111a8a4414f17c8). Đã xác minh trên `origin/main`. Workflow phát hành thành công. [GitHub Pages](https://ngvietkhang.github.io/Pottery/) trả HTTP 200, cả hai mô-đun trùng từng byte với bản đã thử. Đã mở WebGL2, nghiêng lọ 92 ở xưởng, làm lại lọ 22, tải lại, đổi góc bậu và tải PNG 1080 × 1350 trên Pages. Thử bằng **Thon** hoặc **Tròn** → **Hoàn thiện lọ** → đổi góc → tải lại, sau đó vào Góc xanh và **Lưu ảnh**. Phiên tiếp theo là [V03](PROMPTS-3D-V2.md#v03).

### V01 · Góc máy và ánh sáng ở bậu · Đạt

**Phần đã làm** · Lấy `0757bfd` trên `origin/main` làm mốc. Theo [A · Nắng qua chớp](mau-3d/A.webp), đổi hai góc của trang đầu và Góc xanh sang phối cảnh ngang tầm bàn, giữ nút cũ. Góc chính nhìn hơi từ trái, góc nghiêng nhìn từ phải. Nắng ấm từ trên trái, bóng ngắn lệch sang phải và lùi về sau. Hai lớp bóng tĩnh nằm trên gỗ và mặt bệ, bóng lọ thu theo bề ngang lọ trước khi gắn hoa. Camera xuất ảnh độc lập, lấy góc chính ở tỉ lệ 4:5. Trong 64 tệp của ZIP web chỉ `sill.js` thay đổi. Giữ mô hình, giao diện, nháp, trình chiếu và ánh sáng riêng từng xưởng. Không đưa ảnh tham khảo vào web.

**Ảnh đối chiếu** · Gói riêng `V01.zip` có `V01/index.html`, ảnh gốc, nháp JSON, PNG và nhật ký. Đã xem 30 cặp ảnh trước/sau, cùng bộ dữ liệu ở hai góc và ba cỡ 320 × 568, 390 × 844 (DPR 2), 1366 × 768 (DPR 1), giảm chuyển động. Gồm trang đầu với ba mẫu, trang đầu và Góc xanh với lọ hẹp/rộng (`air` 22/92), chậu vẽ lam và san hô có vết tẩy, bệ vân 1. Thấy trọn hoa, miệng lọ, chân chậu và mép bệ. Dải mặt bệ ở giữa hai món chạm được. Khi đổi góc bóng vẫn sát chân vật. Đây là bóng tiếp xúc vẽ bằng Canvas, không mô phỏng bóng từng cành lá.

**Chạy lại** · Từ gốc repo, đã chạy hai lệnh đầu trên cả mốc gốc và bản V01. Các bài thử tự mở máy chủ HTTP dưới `/Pottery/`.

```sh
python3 build.py
python3 -u tests/measure.py --chromium /usr/bin/chromium
python3 -u tests/sill.py --chromium /usr/bin/chromium
python3 -u tests/garden3d.py --chromium /usr/bin/chromium --photos ../V01/kiem-thu/anh
```

**Hành vi** · `tests/journey.py` chiếu điểm trên mô hình qua camera thật ra tọa độ màn hình. `sill.py` chạm hoa → thủy tinh, lá → gốm, mặt bệ → xi măng ở cả hai góc, kiểm tra nút bằng Enter/Space, danh sách bằng phím và nút lùi. So trực tiếp nội dung canvas để viền focus của nút không làm sai kết quả. Qua kiểm tra chữ 125–200%, mẫu, nháp từ `phase2.json` và `phase3.json`, làm lại lọ, dữ liệu hỏng, chặn WebGL2, thiếu mô-đun và mất ngữ cảnh.

**Thử bổ sung** · 36 lần chọn đúng câu ôn ở Góc xanh với lọ hẹp, gồm 6 điểm trên lọ, chậu, bệ × 2 góc × 3 cỡ. Đã thử thả chuột ra ngoài, mở sổ, xoay máy, khóa lưu trữ, báo lỗi vẽ sau khung đầu rồi xuất PNG 2D. Thử riêng `lesson.isolation` với tạm dừng khi thổi, phím P/C, mở sổ, hai PNG và nháp xi măng. Thoát trình chiếu giữ nguyên bốn khóa lưu của học sinh. Thử cả nháp `phase1.json` ở bước vẽ và xem trước. Đã qua nhánh chuột `play.phase2` từ đổi dáng đến làm lại, gồm mất focus khi vuốt men, tải lại, nung và soi.

**Lưu ý khi chạy thử** · Một lần thử nháp v1 ở 390 × 844, cảm ứng DPR 2, chạy đồng thời với `measure.py` hết 4 giây chờ bước xem trước. Chạy lại riêng ở đúng cấu hình đó và ca chuột chuẩn đều đạt với cùng giới hạn. Máy chủ HTTP cục bộ ghi một lần `BrokenPipeError` khi phía trình duyệt ngắt kết nối trong bộ thử bổ sung. Bộ thử chạy hết, không ghi nhận lỗi JavaScript ngoài dự kiến.

**Ảnh lưu** · `garden3d.py` kiểm tra 8 kích thước, vùng chạm 48 px, đổi từng món và mở ảnh tải. Với cùng nháp, hai tệp PNG 1080 × 1350 từ hai góc giống nhau từng byte. Nét san hô hai bên phần tẩy và nét lam phía trên vẫn còn, giữa vết tẩy lộ men ngà. Đóng bưu thiếp trả về đúng góc, giữ nguyên ba sản phẩm. Khi mất WebGL2 hoặc thiếu mô-đun vẫn xuất được PNG 2D.

**Đo trên Chromium 156.0.8078.79 headless, ANGLE Vulkan SwiftShader** · Mở bài ở 390 × 844, DPR 3. Gzip ước tính bằng cách nén riêng từng tài nguyên.

| Chỉ số | Trước | V01 |
|---|---:|---:|
| Mở bài, 28 tệp (byte) | 901.419 | 903.202 |
| Mở bài, gzip (byte), ngân sách 1.500.000 | 247.245 | 248.014 |
| Tải thêm lần đầu vào xưởng 01 / 02 / 03, gzip (byte) | 15.176 / 23.337 / 22.930 | 15.176 / 23.337 / 22.930 |
| ZIP web cục bộ (byte) | 365.354 | 366.124 |
| Đến lúc có canvas và phông, một lần chạy `measure.py` (ms) | 2.558,2 | 2.912,4 |
| Mở bài luân phiên, 8 lần mỗi bản sau làm nóng, trung vị / p95 (ms) | 2.728,7 / 5.759,4 | 2.815,2 / 5.019,7 |
| Xử lý JS đồng bộ khi đổi góc, trung vị / p95 (ms) | 4,9 / 35,3 | 2,7 / 7,3 |
| Từ lúc đổi góc đến lần gọi rAF kế, trung vị / p95 (ms) | 1.022,7 / 1.279,7 | 322,9 / 842,4 |
| Khung vẽ thêm khi đứng yên / mô phỏng tab ẩn (mỗi lần 1 giây) | 0 / 0 | 0 / 0 |
| Lệnh vẽ / tam giác, trang đầu góc chính, 390 × 844, DPR 1 | 123 / 72.412 | 123 / 74.020 |

**Giới hạn thời gian đo** · Đo luân phiên mở bài với ngữ cảnh trình duyệt mới mỗi lượt. Đo riêng 20 lần đổi góc mỗi bản sau khi làm nóng ở DPR 1, giảm chuyển động. Thời gian tới callback `requestAnimationFrame` gồm cả thời gian xử lý JS và chờ trình duyệt, không đo lúc người chơi thấy khung mới. Trên máy ảo, thời gian chờ vượt 100 ms và dao động nhiều. Chưa xác nhận mục tiêu phản hồi, 30/60 khung mỗi giây hay chất lượng bóng trên điện thoại và máy chiếu thật. Không suy ra mức tăng tốc từ SwiftShader.

**Theo dõi bộ nhớ** · Thử riêng 30 lượt Góc xanh → trang đầu sau khi làm nóng, 390 × 844, DPR 1, giảm chuyển động. Trên khung trang đầu ở lượt 0/5/10/30, số geometry, texture và bộ đệm WebGL giữ ở 75/6/326 trước và 73/7/320 sau. Cả hai giữ 12 chương trình GPU, 4 canvas trong DOM và 65 bộ lắng nghe. Heap JS sau thu gom ở bốn mốc lần lượt là 5.409.832 / 5.838.068 / 5.939.136 / 6.469.032 byte trước, 5.403.560 / 5.859.216 / 5.960.144 / 6.480.376 byte sau. Khi chạy vòng qua cả ba xưởng bằng `measure.py`, bậu có 75 geometry và 7 texture ở cả ba mốc 0/5/10.

**Kiểm tra phần tăng của heap** · Theo dõi thêm bằng `WeakRef` ở 320 × 568, DPR 1. Sau thu gom ở lượt 5/10/30 không còn cảnh, camera hoặc texture của 10/20/60 cảnh đã rời trong nhóm theo dõi. Heap vẫn tăng khoảng 1,08 MB qua 30 lượt ở bản mới, gần 1,06 MB ở bản cũ. Chưa xác định nguồn tăng còn lại, tiếp tục theo dõi ở V23.

**Git và cách thử** · Mã web và bài thử ở [924d8ae](https://github.com/NgVietKhang/Pottery/commit/924d8ae3ae28478162705e6a66943644d2312fb3), đã xác minh trên `origin/main`. Workflow phát hành thành công. [GitHub Pages](https://ngvietkhang.github.io/Pottery/) trả HTTP 200 và `sill.js` trùng từng byte với bản đã thử. Đã mở trang đầu, đổi góc, vào [Góc xanh](https://ngvietkhang.github.io/Pottery/#goc-xanh), mở ảnh 1080 × 1350 và đóng lại ở đúng góc nghiêng trên Pages. Thử nhanh bằng nút **Đổi góc nhìn**, chạm hoa, lá hoặc mặt bệ, rồi dùng **Lưu ảnh** trong Góc xanh. Phiên kế là [V02](PROMPTS-3D-V2.md#v02).

### Kết quả phiên lập kế hoạch và dựng ba mẫu tham khảo

- Mã web làm mốc là `49808f1` trên main. Phiên lập kế hoạch chỉ thêm tài liệu, mã xem mẫu và ảnh so sánh trong docs. Không thay web, build hoặc quy trình phát hành. Ba mẫu dùng Three.js cục bộ, không dùng tranh tham khảo làm giao diện. Hình mẫu cố định và độc lập với nháp.
- Từ gốc repo, chạy `python3 docs/mau-3d/dong-goi.py ../Xuong-Silicate-3D.html` để lấy bản duyệt một tệp. Có thể xem qua máy chủ cục bộ theo mục 1 của megaplan. Thử So sánh, 1/2/3, Lọ, Chậu, Bệ, Lưới, kéo và phím điều hướng. Khi thiếu WebGL2, bản duyệt chỉ hiện ảnh. Trong web hiện hành vẫn chơi được bằng 2D.
- Kiểm tra trên Chromium headless qua HTTP cục bộ, cả nguồn và bản một tệp. Đã xem ảnh, đổi mẫu, góc gần, lưới, kéo, phím và dự phòng khi chặn WebGL. Đã kiểm tra tràn ngang ở 320, 390, 844, 1024 và 1366 px. Trình duyệt quản lý ở Cloud chặn mở URL `file://`. Chưa kiểm tra mở trực tiếp từ ổ đĩa, điện thoại hay máy chiếu thật.
- Đã chạy `python3 build.py`, `python3 -u tests/final.py --chromium /usr/bin/chromium --photos ../scratch/now` và `python3 -u tests/final.py --chromium /usr/bin/chromium --flat` trên bản web hiện hành. ZIP 64 tệp trùng bản build. Đạt 11 mốc ở 8 cỡ mỗi chế độ, kiểm tra phục hồi sau lỗi vẽ ở lọ, lò và bậu trên đường 3D. Không đánh đồng với kiểm thử hiệu năng bản V2 hoặc diễn tập lại cả bài.

## Lộ trình 3D

**Đã hoàn tất Phase 10 · Diễn tập và bàn giao.** [Chơi trên GitHub Pages](https://ngvietkhang.github.io/Pottery/) · [Cách dùng ZIP khi mất Internet](../README.md#dùng-zip-trên-máy-chiếu-kể-cả-khi-mất-internet) · [Lời dẫn 6 và 3 phút](../README.md#lời-dẫn-diễn-tập). Đây là phase cuối của [lộ trình 3D](MEGAPLAN-3D.md).

### Phase 10 · Diễn tập và bàn giao

Đã chơi liên tục tới PNG qua cả ba xưởng 3D và trên đường dự phòng 2D, không gặp lỗi chặn bài. Mã trò chơi ở `bd18c07`. Bắt đầu từ `e947257` trên `origin/main` sau khi lấy Phase 9. Các số bên dưới là kết quả của phiên này. Để thử nhanh, vào **Trình chiếu → 3 phút**, dùng **Tiến** tới thổi lọ, đặt dấu sen, soi men, thêm sỏi rồi ôn ba câu và **Lưu ảnh**. Thoát bằng **Bản học sinh**. Muốn lưu ba món tự làm, chơi từ **Vào xưởng** và xác nhận sản phẩm trong từng xưởng.

#### 10A · Hình, chữ và kiến thức

- Đã xem hai tranh tham khảo và chụp trang đầu, khay phối liệu, lọ đã hoàn thiện, bàn xoay, vẽ, nung, soi mặt cắt, clinker, bàn trộn, vữa và góc xanh. Gói ảnh riêng `Phase-10.zip` có 22 bộ trước, sau và dự phòng ở 390 × 844 và 1366 × 768. Giải nén và mở `Phase-10/index.html` để xem 66 ảnh này cùng 10 ảnh đứng lớp và bưu thiếp. Trong 22 cặp 3D, chỉ hai ảnh clinker khác byte, ở cảnh đã gộp bu lông. Trên ảnh thấy chân lọ, chậu và bệ tiếp xúc mặt đỡ, nét vẽ theo thân, lửa bên dưới chậu, chữ tách khỏi vật chính. Giữ kính phóng đại, chú giải mặt cắt và nét cọ bằng Canvas/HTML trên thân 3D.
- `tests/final.py` mở đúng một canvas WebGL2 ở mỗi mốc. Với `--flat`, cả 11 mốc hiện **Chế độ 2D**. Mỗi chế độ kiểm tra 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768 và 1920 × 1080, chữ gốc 100/125/150/200%. Không tràn ngang, vừa chiều cao trang ở 100%, các nút đo được từ 48 × 48 CSS px. Loại tiêu đề 1 × 1 px ẩn bằng CSS cho trình đọc màn hình ở lò khỏi phép đo chữ nhìn thấy. Tương phản tính từ màu CSS của chữ chính, chữ phụ trên nền giấy và chữ trắng trên nút xanh lần lượt 13,49 / 6,88 / 8,30 trên 1. Chưa đánh giá mọi điểm ảnh hoặc dùng trình đọc màn hình thật.
- Đối chiếu [Bài 5](reference/Bai-5.txt) với các bước chơi, 10 trang sổ, câu chốt và ôn bài. 75% SiO₂ thuộc thành phần thủy tinh thường. 1.500–1.800 °C để nung phối liệu, 700–1.200 °C để đạt độ nhớt tạo hình. Thủy tinh vô định hình không có nhiệt độ nóng chảy xác định. Hai phản ứng của mẻ soda và đá vôi khớp nguồn, phản ứng kali chỉ mở riêng nếu có K₂CO₃. Vẽ trên thân khô trước lớp men thủy tinh. Không điền bảng nhiệt gốm, chỉ nêu khoảng 1.200 °C cho sứ Bát Tràng. Không tự đặt tên làng thổi hoặc xác định chất giữ mảnh kính. Tỉ lệ gần đúng 80/20 dành cho nguyên liệu thô. Lò quay khoảng 1.450 °C, làm nguội clinker bằng khí nén, nghiền với thạch cao. Phân biệt bột, vữa và bê tông thêm sỏi, ghi tua nhanh khi đóng rắn. Chưa có bản chụp SGK để so từng dòng.

#### 10B · Hiệu năng và phục hồi

- Trước đây, lỗi phát sinh khi vẽ lại lọ, lò hoặc bậu sau lúc tải xong có thể thoát khỏi phần xử lý lỗi nạp mô-đun. Nay chuyển sang đường 2D khi vẽ lỗi. Đã buộc `renderer.render` ném lỗi lúc đổi góc trên cả ba cảnh, kiểm tra lò vẫn đủ nhiệt, góc xanh vẫn tải được PNG. Đã thử riêng mất ngữ cảnh, chặn WebGL2 và chặn mô-đun.
- Gộp 64 bu lông lò quay thành hai nhóm dùng `InstancedMesh`. Bàn đất, nhà máy và bàn trộn hạ số điểm ảnh sau ba khoảng vẽ liên tiếp trên 40 ms trong chuyển động và khôi phục ở khung tĩnh. Bậu tránh đặt lại cùng kích thước. Màn vẽ bỏ qua lần vẽ lại khi kích thước, góc, độ phủ và nét đều giữ nguyên.

Trong phép thử bổ sung, đọc `renderer.info.render.frame` hai lần cách nhau 830 ms. Bậu, khay thủy tinh và bàn đất đứng yên không tăng bộ đếm. Khi mô phỏng tab ẩn giữa lúc có lửa, bọt, trống quay hoặc đang đúc, số khung cũng giữ nguyên và tăng trở lại khi hiện tab.

**Đo trên cùng máy.** Chromium headless, ANGLE Vulkan SwiftShader, hạn mức CPU tương đương 4 lõi. Dùng `python3 -u tests/measure.py --chromium /usr/bin/chromium`. Giữ riêng bản dựng trước sửa để đo lại thời gian mở và chuyển mốc theo cùng điều kiện chờ canvas. Số byte sau nén là ước tính gzip từng tệp, không phải lưu lượng trên mạng trường.

| Tải ở bản cuối | Tệp | Byte gốc | Byte gzip |
|---|---:|---:|---:|
| Mở bài 3D | 28 | 901.419 | 247.245 |
| Vào xưởng 01 lần đầu | 5 | 40.401 | 15.176 |
| Vào xưởng 02 sau xưởng 01 | 10 | 63.179 | 23.337 |
| Vào xưởng 03 sau xưởng 02 | 6 | 60.023 | 22.930 |
| Mở trực tiếp nháp vẽ 3D | 38 | 963.359 | 269.849 |
| Thêm khi đi từ nháp vẽ đến lò | 3 | 12.815 | 5.634 |
| Sang bàn trộn từ nhà máy | 4 | 26.085 | 10.428 |

Mở đầu ở 390 × 844, DPR 3, từ lúc điều hướng đến khi có canvas bậu và phông, lần đo trước và sau là 1.096,8 và 1.341,9 ms. Gzip mở đầu trước sửa 246.926 byte, cả hai dưới 1,5 MB. Các hàng vào xưởng tính phần tăng thêm theo thứ tự 01 → 02 → 03. Mở nháp vẽ là một lượt độc lập.

Mỗi ô ghi số lần `requestAnimationFrame` mỗi giây và khoảng khung p95 tính bằng ms. Khi vẽ dùng DPR 3. Các thao tác còn lại dùng DPR 1. Đây là nhịp gọi lại của trình duyệt, không đo trực tiếp số khung GPU trình ra màn hình.

| Thao tác | 390 × 844 trước | Sau | 1366 × 768 trước | Sau |
|---|---:|---:|---:|---:|
| Thổi | 44,9 / 33,5 | 39,5 / 33,4 | 41,3 / 33,4 | 40,0 / 42,5 |
| Vẽ | 45,5 / 33,4 | 43,6 / 33,4 | — | — |
| Kéo dáng | 12,3 / 124,1 | 21,6 / 66,7 | 14,9 / 83,4 | 19,9 / 66,7 |
| Chỉnh gió | 46,0 / 50,0 | 38,2 / 81,6 | 30,5 / 100,0 | 33,4 / 94,1 |
| Lò quay | 16,8 / 72,5 | 25,5 / 50,1 | 14,9 / 83,4 | 22,8 / 66,6 |
| Trộn và đúc | 20,3 / 66,7 | 27,7 / 50,1 | 17,4 / 100,0 | 29,2 / 50,1 |

Dòng lò quay dùng kết quả đo lại riêng trên bản cũ. Lần đầu đo cùng lúc chụp ảnh chỉ đạt 9,4 và 9,3 lượt/s. Tốc độ thay đổi theo tải máy, mỗi ô là một lượt thử.

Chuyển 40 mốc sau một vòng làm nóng, từ sự kiện đổi mốc đến nhịp sau khi đúng canvas đã có kích thước, ở 1366 × 768, DPR 3. Trung vị / p95 trước là 461,0 / 668,3 ms và sau là 507,4 / 725,3 ms. Trung vị theo đích ở bản cuối lần lượt là blow 433,9 ms, draw 546,8 ms, ratio 418,5 ms, goc-xanh 667,1 ms.
Xử lý sự kiện đồng bộ chậm nhất đo được 42,8 ms. Khoảng này không bao gồm chi phí chờ khung mới, chưa thể xác nhận phản hồi nhìn thấy dưới 100 ms. Chưa duy trì 30 khung/giây ở mọi thao tác hoặc 60 khi vẽ trên máy ảo.

| Điểm kiểm tra sau thu gom | Heap JS ở vòng 0 → 5 → 10, byte | Bộ lắng nghe |
|---|---|---:|
| Sau bậu → khay → đất → nhà máy | 6.714.340 → 7.442.204 → 7.796.420 | 164 |
| Sau bốn mốc trình chiếu | 6.753.956 → 7.253.168 → 7.520.420 | 170 |
| Bàn xoay → vẽ | 6.126.056 → 6.763.164 → 6.945.420 | 129 |
| Lò gốm → xem men | 6.546.844 → 6.820.264 → 7.030.152 | 129 |
| Nhà máy → bàn trộn | 6.771.832 → 7.478.592 → 7.840.720 | 87 |

Ở các điểm lấy mẫu sau đổi cảnh có 4 canvas trong DOM, một cảnh 3D hoạt động. Bộ đo đếm geometry và texture ở `material.map` khi vẽ mesh, trừ khi nhận sự kiện `dispose`. Khi trở về vẽ hoặc xem men, số đếm của bàn xoay và lò về 0, của màn vẽ tương ứng là 69/13 và 70/13. Ở vòng 10, từ nhà máy (362/14) sang bàn trộn (111/14), số đếm bên vừa rời về 0 theo cả hai chiều. Máy chủ đo ghi hai `BrokenPipeError` khi chuyển bài thử, các phép đo vẫn chạy hết.

Heap sau thu gom còn tăng ở vòng 10 nên đã thử thêm trên ZIP, Chromium 390 × 844, DPR 1, giảm chuyển động. Sau một lượt làm nóng, lặp 30 vòng thổi → vẽ → tỉ lệ → góc xanh. Dùng lại cùng renderer. Ở cuối mỗi vòng, Three.js báo 78 geometry, 6 texture, 12 chương trình shader và trang có 4 canvas. Mỗi 5 vòng đo được 168 bộ lắng nghe và 3.284 nút DOM. Heap từ 6.485.840 byte lên 7.838.492 ở vòng 25, giảm còn 7.427.484 ở vòng 30. Không thấy số đối tượng trên tăng theo vòng. Chưa đo toàn bộ bộ nhớ GPU hoặc loại trừ rò rỉ khi dùng lâu hơn.

#### 10C · Bản phát hành và cách kiểm tra

Từ gốc kho chạy `python3 build.py`, rồi `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`. Mở `http://127.0.0.1:4173/Pottery/`. Để dùng ZIP tại đường dẫn gốc, xem [cách đứng lớp](../README.md#dùng-zip-trên-máy-chiếu-kể-cả-khi-mất-internet). Dùng HTTP vì trình duyệt có thể chặn mô-đun khi mở tệp trực tiếp. Các lệnh Python dưới đây chạy bằng Playwright 1.62.0 trên Linux Cloud, thêm `--chromium /usr/bin/chromium` cho Chromium 156.0.8078.79 headless.

| Kiểm tra | Kết quả |
|---|---|
| `python3 -u tests/final.py --photos ../anh-3d` và thêm `--flat` với thư mục ảnh riêng | Đạt cả hai ma trận 10A trên ZIP tại `/Pottery/`, chặn mạng ngoài. Trên ZIP giải nén phục vụ ở `/`, thử thêm hai lượt học sinh liên tục, không tải lại, tới ba món **Bạn làm**, ba câu đúng và PNG 3D/2D có sen, sóng, nét san hô, chỗ tẩy và tên “Cửa sổ lớp 12 · Ánh nắng”. Mô phỏng CPU chậm 4 lần bằng CDP ở năm cảnh sau mở bài ngắn, có tạm dừng, tiếp tục và tải ảnh. |
| `python3 -u tests/release.py` | 64 tệp trùng từng byte, 1.153.663 byte trước nén, ZIP 365.354 byte. Lượt học sinh đạt từ trang đầu đến PNG, ẩn tab, mở sổ, âm thanh bị chặn, đáp án sai rồi đúng, thay riêng chậu, khôi phục, hết dung lượng và đặt lại. Không lỗi HTTP, JavaScript, console hoặc yêu cầu ra ngoài. |
| `python3 -u tests/release.py --minutes 6` | 1920 × 1080, đủ 16 mốc, 360,02 giây. Mốc soi lúc 195,00 giây, tới góc xanh lúc 311,38 giây. |
| `python3 -u tests/release.py --minutes 3` | 1366 × 768, đủ 6 mốc, 180,10 giây. Thổi lúc 15,10 giây, đặt dấu từ 50,13, soi từ 75,16, chọn sỏi ở mốc vữa 105,07, tới góc xanh 140,28. |
| `python3 -u tests/<tên>.py` với `kiln`, `sill`, `glass3d`, `clay3d`, `paint3d`, `cement3d`, `casting3d`, `garden3d` | Đạt cả tám bộ. Có chạm mô phỏng, DPR 3, xoay máy, hủy con trỏ, thả ngoài, hai ngón, chạm đúp, mất focus, nạp lại giữa bước, mất WebGL và thiếu mô-đun. Pillow giải mã PNG 1080 × 1350, vùng thay đổi do tẩy nằm trong hộp (692, 882, 726, 907). Đã thử tên trống, dài, ký tự đặc biệt, chuẩn hóa dấu, đổi dáng, giữ món khác và mở ảnh ở thẻ mới khi chặn tải. |
| Chromium 2D và WebKit 26.5 | Chạy riêng `play.run` trên ZIP với Chromium `--disable-webgl` và WebKit có WebGL2, đều đạt. WebKit dùng trình khởi chạy riêng để nạp các thư viện Linux bổ sung trong thư mục người dùng. Máy chủ tạm ghi một `BrokenPipeError` trong nhóm xi măng, không có lỗi HTTP hay ngoại lệ phía trang làm hỏng bộ thử. Đã thử lại bằng WebKit trên ZIP ở `/`, tải đủ 64 tài nguyên đúng kích thước và giải mã PNG, không có yêu cầu thất bại, lỗi HTTP, JavaScript hay console. |
| `python3 -u tests/play.py` | Chromium 3D đạt toàn bộ phần chuột, phím và cảm ứng mô phỏng. Ở 1366 × 768 và 1920 × 1080 đã đi 16 và 6 mốc, hiện câu chốt, dừng, mở sổ, nhảy bước và trở về. Phím mũi tên dùng được ở thanh trượt, bút và tên. So bốn chuỗi lưu trữ trước và sau lượt mẫu. Đã thử nháp trống, v1/v2, hỏng từng phần, bị chặn lưu, tải lại, hoàn tác, làm lại một món, giữ hai món khác, giảm chuyển động và chơi im lặng. |
| `python3 tests/qr.py` | Với `qrcode==8.2 pillow zxing-cpp` giải mã được QR ở cả hai cỡ trình chiếu trên miền giả lập. Kiểm tra mã mở bản học sinh, ẩn khi hiện câu chốt, rời mở bài, sai thư mục, localhost hoặc lỗi SVG. |

Hai lượt diễn tập tự động dùng đồng hồ thật và cùng ZIP, chạy lần lượt với trình bao giữ PNG do `journey.png` trả về. Có các bộ hồi quy khác chạy đồng thời. Không tăng dung sai 3 giây, không ghi mẫu vào dữ liệu học sinh. Thử mất Internet bằng cách chỉ cho trình duyệt yêu cầu tài nguyên từ máy chủ vòng lặp và chặn service worker. Không rút cáp mạng vật lý.

Đối chiếu các tệp SVG, đường dẫn tương đối và nguồn với gói tĩnh. Hai mô-đun Three.js 0.180.0 và giấy phép MIT, hai phần Nunito 900 của `@fontsource/nunito` 5.3.1 và giấy phép SIL OFL 1.1 trùng từng byte với các gói npm đã kiểm tra tính toàn vẹn. QR được tạo khi build Pages. ZIP lớp học không có `student.svg`, ảnh tham khảo, test, tài liệu hay thư viện Python. SHA-256 của ZIP đã thử là `fe43e09e83b887d697438a2ae143437820f81923798518972b63203348e8615e`.

**Giới hạn.** Số học sinh dùng thử trong phiên là 0. Chưa kiểm tra với điện thoại, GPU, máy chiếu, loa, camera quét QR, giao diện lưu ảnh hệ điều hành hoặc mạng lớp học thật. WebKit trên Linux không thay thế Safari trên iOS. Chưa thử Firefox. Giữ ZIP sẵn tại lớp và kiểm tra máy trước giờ học. Xem [cách đảo commit khi cần](../README.md#kiểm-tra-và-quay-lại-bản-ổn-định).

#### Phát hành Phase 10

[GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51746029801) đã phát hành thành công commit `bd18c07b9183109d2ac10a759371d0b3aa77bebe` từ `main`. Đã tải 65 tệp [trên Pages](https://ngvietkhang.github.io/Pottery/) qua HTTPS. 64 tệp khớp từng byte với bản dựng Pages tại chỗ. QR `student.svg` chỉ khác khoảng trắng trước dấu đóng thẻ, XML sau chuẩn hóa trùng nhau.

Trên Pages, Chromium 1366 × 768 mở cảnh 3D và trình chiếu. Giải mã QR bằng ZXing được `https://ngvietkhang.github.io/Pottery/`, mở ở 390 × 844 vào đúng màn học sinh. Đã thử thổi, đặt dấu, soi men, thêm sỏi, dừng, tới góc xanh, tải và giải mã PNG “Góc nắng · Lớp 12” 1080 × 1350. Thoát mẫu không ghi vào bài học sinh. Không có yêu cầu ngoài miền hoặc lỗi console. Hai lượt đủ thời gian thực hiện trên ZIP.

Nếu cần khôi phục bản trước, commit để đảo là `bd18c07`. Đã kiểm tra bản vá đảo áp dụng được, chưa thực hiện đảo. Cập nhật riêng tài liệu sau đó không kích hoạt Pages. Lộ trình 3D kết thúc tại đây.

### Phase 9 · Sổ tay và đứng lớp

Bắt đầu từ `f818fd0` trên `origin/main`. Đối chiếu hai tranh và [Bài 5](reference/Bai-5.txt), chụp bản cũ trước khi sửa. Chạy `python3 build.py`, rồi `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`. Tại `http://127.0.0.1:4173/Pottery/`, chọn **Trình chiếu → 0:50 · Nung phối liệu → + → CO₂ → Sổ tay**. Đóng sổ, nhấn **C**, **P**, **P** rồi chuyển mốc bằng **→**.

- **9A.** Giữ 10 trang. Dòng quan sát ứng với công đoạn đang làm chỉ xuất hiện trên trang liên quan. Ba sơ đồ tóm tắt vẽ dưới men, sản xuất xi măng và trộn bê tông. Sau khi chạm bọt, sổ mở sẵn hai phương trình với CaCO₃ và Na₂CO₃. Trường hợp có K₂CO₃ luôn cần mở riêng. Giữ khoảng 1.200 °C cho ví dụ sứ Bát Tràng.
- **9B.** Hai bài vẫn có 16 và 6 mốc. Khoảng nói lấy từ mốc hiện tại đến mốc kế hoặc cuối bài. Không tự chuyển theo đồng hồ. **Trình chiếu từ đây** lấy tên công đoạn để dựng mẫu mới, kể cả lúc đang ở lò gốm hoặc bàn trộn. Không chép nháp học sinh vào mẫu. Chọn từ danh sách vẫn đưa về đầu nhóm. Đổi thời lượng về mở bài và đặt lại đồng hồ. **P** dừng hoặc tiếp tục, **C** đổi trạng thái câu chốt. Công cụ nhận phím trước, Escape đóng khay bút hoặc hộp thoại trước khi thoát. Dừng lúc giữ để thổi hủy lượt giữ dở.
- **9C.** Bảng lời dẫn dùng chữ hệ thống, nút phẳng và màu xanh cùng xưởng. Tăng cỡ chữ hướng dẫn, phương trình và sổ trên máy chiếu. Chỉ yêu cầu `student.svg` khi mở bài ở đúng địa chỉ đã cấu hình. Ẩn khi hiện câu chốt, đổi mốc hoặc thoát. Không đổi cấu hình Pages.

#### Kiểm thử Phase 9

Chromium 156 headless trên Linux Cloud. Các lệnh dưới đây chạy từ gốc kho, thêm `--chromium /usr/bin/chromium`. Môi trường khác có thể thay đường dẫn.

- `python3 -u tests/play.py` đã đi 16 và 6 mốc bằng phím tại 1366 × 768 và 1920 × 1080, bật từng câu chốt, đối chiếu khoảng nói, thử thanh trượt, bút, khay và ô tên. Đối chiếu ba phương trình với nguồn. Hai lượt WebGL dừng ở ca mới kiểm tra dữ liệu. Đã sửa cách gieo nháp bằng `history.replaceState` trước tải lại để trình xử lý đổi hash không ghi đè câu ôn, rồi đợi nút thổi hiện trước khi đặt focus. Đã chạy lại riêng `lesson.isolation` và trọn `lesson.run` với WebGL, đều đạt. Dừng giữa lúc giữ phím cách, mở sổ, làm lọ, trả lời và xuất ảnh mẫu. Không gọi `setItem` trong bài mẫu. Bốn khóa `silicate.glass`, `silicate.pottery`, `silicate.cement`, `silicate.journey` khớp từng chuỗi sau thoát. Tải hai PNG 1080 × 1350, kiểm tra nhãn ba món, tên, số câu đúng và khay vữa sau khi trở về.
- Chạy trọn `play.run` với Chromium `--disable-webgl` qua máy chủ 4173. Đạt cả chuột và cảm ứng mô phỏng, DPR 3, xoay máy, hai ngón, hủy chạm, mất capture, chuyển tab, chạm đúp, nháp cũ và hỏng, chặn lưu, hết dung lượng, sửa riêng chậu và PNG. Trong phiên còn mở hết phần đọc thêm ở 10 trang sổ trên 8 cỡ mục 7, chữ 100, 125, 150 và 200%, kiểm tra chiều rộng và kích thước nút với DPR 3.
- `python3 tests/qr.py` với `qrcode==8.2 pillow zxing-cpp` giải mã ảnh trên hai cỡ máy chiếu. Kiểm tra vào trang học sinh, mở và ẩn câu chốt, đổi mốc, sai đường dẫn trên cùng tên miền, localhost và lỗi SVG. Thử thêm bản đóng gói tạm phục vụ qua Playwright tại URL Pages giả lập, giải mã được `https://ngvietkhang.github.io/Pottery/`.
- `python3 -u tests/release.py --minutes 6` từ ZIP ở 1920 × 1080 đạt 16 mốc sau 360,02 giây, không lỗi console hay yêu cầu bên ngoài. Lượt này chạy trước chỉnh tải QR theo nhu cầu, ưu tiên phím của khay bút và lấy ngữ cảnh sổ khi xưởng đang tải.
- `python3 -u tests/kiln.py` đạt lò 3D, vào đúng bước nung với lò mẫu nguội, trở về lò học sinh đủ nhiệt, mất ngữ cảnh, thiếu Three.js, ẩn tab và giảm chuyển động. Trong `lesson.run`, mở sổ giữa lúc giữ nhiệt, đợi 4,65 giây, đóng rồi chờ đến soi men. Dừng lúc đóng rắn, mở và đóng sổ rồi nhấn lùi vẫn giữ cảnh và đồng hồ.
- `python3 -u tests/release.py` đạt ZIP mặc định 64 tệp, 1.152.196 byte trước nén, chỉ tải nội bộ và không có lỗi console. Đã thử âm thanh bị chặn, ẩn tab khi đang đúc, trả lời sai rồi đúng, PNG, hết dung lượng và thay riêng chậu.
- `python3 -u tests/casting3d.py` đạt hai lộ trình, dừng lúc đổ, mở sổ, ẩn tab trong lúc đóng rắn, nhảy mốc, hai ngón, hủy con trỏ, thả ngoài, mất focus, khôi phục nháp và các nhánh mất WebGL, thiếu mô-đun và tắt WebGL.
- `python3 -u tests/release.py --minutes 3` qua trình bao giữ tệp từ `journey.png`, 1366 × 768, đạt 6 mốc sau 180,12 giây. Không có lỗi console hoặc tải ngoài. Đã xem PNG ghi rõ ba món mẫu, có dấu sen và tên “Góc nắng · Lớp 12”.

#### Ảnh, phát hành và giới hạn Phase 9

- Giao riêng `Phase-9.zip` ngoài Git và gói web. Mở `index.html` sau giải nén để xem 8 cặp ảnh trước và sau ở 1366 × 768, 1920 × 1080, 320 × 568 và 844 × 390. Có thêm màn mở bài giả lập và Pages, thử dáng lọ, tạm dừng ở bàn đúc và PNG tải thật.
- Mã `1ff3af3` đã lên main, [lượt phát hành](https://github.com/NgVietKhang/Pottery/actions/runs/51742760278) thành công. Trên [Pages](https://ngvietkhang.github.io/Pottery/) đã mở trang học sinh, đọc QR từ màn mở bài, kiểm tra URL đích, chuyển sang bản 3 phút, thử dáng lọ, hiện câu chốt, thêm sỏi, dừng và thoát. Bộ nhớ cục bộ vẫn trống.
- Chưa thử máy chiếu, điện thoại hay quét mã bằng camera thật. Không có học sinh tham gia. Chưa chạy WebKit. Tiếp theo là 10A–10C, gồm đo hiệu năng và diễn tập lại cả hai bài trên cùng ZIP cuối.

### Phase 8 · Góc xanh và bưu thiếp

Bắt đầu từ `d83adf4` trên `origin/main`. Đã dựng và chụp bản Phase 7, xem hai tranh tham khảo và đối chiếu [Bài 5](reference/Bai-5.txt). Mở **Chọn xưởng → Góc xanh**, chạm vào lọ, chậu hoặc bệ. Có thể thử ngay với ba mẫu. Để xem ảnh của mình, chốt sản phẩm trong xưởng rồi quay lại.

- **8A.** Trang đầu và góc xanh cùng gắn cảnh trong `sill.js`, dùng `bottle(air)`, `vessel(product)` và `slab(pattern)`. Chân lọ và chậu nằm ở y = 0,72 trên mặt bệ, đáy bệ ở y = 0. Bấm nút hình khối để nhìn từ bên kia, bấm lại để về góc chụp. Mỗi lần chỉ có một cảnh. Không ghi thêm trường nháp.
- **8B.** Chọn vật theo mặt 3D gần nhất hoặc dùng ba nút có nhãn **Mẫu** hay **Bạn làm**. Câu hỏi giữ đúng thứ tự lọ, chậu, bệ. Có gợi ý khi sai và giải thích khi đúng. Từ câu hỏi có thể tới đúng xưởng, kể cả khi chưa trả lời. Trong trình chiếu, nút đó được ẩn và mọi món đều ghi là mẫu.
- **8C.** Bấm **Lưu ảnh** để chụp cảnh ở góc ban đầu vào đích riêng 1080 × 1350. Trả đích sau khi đọc điểm ảnh, giữ khung hình trong lúc gõ, đợi phông Nunito cục bộ rồi ghép chữ. Tên tùy chọn chuẩn hóa NFC, tối đa 40 ký tự Unicode. Khi đổi tên hoặc đóng hộp thoại, thu hồi URL ảnh cũ. Có thể tải PNG, mở ảnh ở thẻ mới hoặc nhấn giữ. Khi thiếu WebGL2, mất ngữ cảnh hay thiếu mô-đun cảnh, dùng bản 2D từ cùng dữ liệu. Nếu không đọc được đích 3D, dựng lại bằng `artwork`.

#### Kiểm thử Phase 8

Từ gốc kho chạy `python3 build.py`, `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`. Mở `http://127.0.0.1:4173/Pottery/#goc-xanh`. Các lệnh kiểm thử bên dưới dùng thêm `--chromium /usr/bin/chromium` trên Linux Cloud, Chromium 156 headless.

- `python3 -u tests/garden3d.py --photos ../Phase-8` đạt 8 kích thước mục 7, chữ 100–200%, DPR 3, mở lại ba xưởng, ảnh mẫu, tên trống, tên dài có dấu và ký tự đặc biệt. Giải mã PNG tải thật bằng Pillow. Sau tẩy chỉ vùng x = 692–725, y = 882–906 trên nét san hô dưới sen thay đổi đáng kể. Đổi dáng chậu rồi thay lọ riêng, kiểm tra vùng thay đổi trong từng ảnh. Đã chặn thao tác tải bằng `preventDefault`, mở ảnh ở thẻ mới và đọc kích thước. Đã xuất ảnh sau khi mất WebGL và chặn `sill.js`.
- `python3 -u tests/sill.py` đạt chọn và trở về, giữ món cũ, nháp hỏng, phím, thiếu WebGL2 và thiếu Three.js. `python3 tests/qr.py` giải mã đúng đường dẫn học sinh giả lập.
- `python3 -u tests/release.py` đạt hành trình từ ZIP dưới `/Pottery/` khi chặn mạng ngoài, không lỗi console. Đã thử ẩn tab, âm thanh, ba câu sai rồi đúng, tên sau tải lại, làm chậu tròn thay chậu cũ, giữ lọ và bệ, hết dung lượng và chậu riêng cùng hai mẫu. Lượt này chạy trước khi khóa nút lưu trong lúc chuyển sang 2D và chỉnh cách nạp nền dự phòng.
- `python3 -u tests/play.py` với WebGL đã đi 16 và 6 mốc bằng phím ở cả hai cỡ máy chiếu, mở sổ, nhảy mốc, nhập tên mẫu, dùng phím mũi tên trong ô tên và trở về nháp. Chạy riêng `journey.touch` ở DPR 3 sau khi chỉnh tọa độ chạm theo chiều cao cảnh, đạt chạm ba vật, khóa lưu trữ và xoay máy trong lúc xem ảnh.
- Đã chạy riêng phần bài giảng của `tests/play.py` trên WebGL tới hết tạm dừng rồi ngắt lượt để chạy diễn tập riêng. Chạy lại trọn `play.run` với Chromium `--disable-webgl` đạt chuột, cảm ứng, phím, các xưởng, nháp cũ, nháp hỏng, vẽ, tẩy, hoàn tác, tải lại, ôn bài, PNG, mở sổ khi nung và dừng lúc đóng rắn. Thử thêm trên góc xanh 3D với hai ngón, hủy chạm, mất focus mô phỏng, thả ngoài và bấm đúp. Khi mô phỏng `readRenderTargetPixels` ném lỗi, vẫn mở được ảnh dự phòng 1080 × 1350 trong khi cảnh 3D còn hiển thị.
- `python3 -u tests/release.py --minutes 3` đạt 6 mốc ở 1366 × 768 sau 180,16 giây. Đã chạy lại riêng vì một số mốc vượt dung sai 3 giây khi chạy đồng thời nhiều bộ WebGL. Bản ZIP cuối gồm 64 tệp, 1.146.974 byte trước khi nén. Lần đầu chạy riêng bài dài, phép kiểm tra màu tại một điểm cố định trên vật thể không đạt. Đổi kiểm thử thành đếm điểm ảnh trong ba vùng để chấp nhận họa tiết nằm ngay vị trí lấy mẫu. Giữ nguyên mã xuất ảnh.
- Chạy lại `python3 -u tests/release.py --minutes 6` qua trình bao giữ tệp do `journey.png` trả về. Đạt 16 mốc ở 1920 × 1080 sau 360,01 giây. Đã xem PNG có sen, sóng và tên “Góc nắng · Lớp 12”. Điểm (360, 359) ở bản thu nhỏ 540 × 675 trùng nét sóng lam. Cả hai bài chạy riêng từ ZIP, chỉ tải nội bộ, không lỗi console và không ghi mẫu vào nháp học sinh.

#### Ảnh và giới hạn Phase 8

- Giao riêng `Phase-8.zip` ngoài Git và gói web. Đã giải nén và mở đủ 24 ảnh từ `index.html` qua máy chủ cục bộ. Có 4 cặp màn hình trước và sau ở 320 × 568, 390 × 844, 568 × 320 và 1366 × 768, một cặp PNG trước và sau, 8 tệp tải thử và 6 ảnh thao tác. Kiểm tra bằng mắt thấy chân bệ, hai dáng chậu, lọ thon, sen, nét và vết tẩy. Ảnh không lẫn nút hay hộp thoại.
- Dùng `watch_resources`, `resources` và `size` của `tests/measure.py` trong phiên. Mở đầu 28 tệp, 895.495 byte, khoảng 245.331 byte gzip từng tệp. Vào góc xanh và mở ảnh lần đầu nạp thêm 7 tệp, 59.962 byte, khoảng 37.289 byte gzip. Ở 390 × 844, sau một lượt khởi động rồi 10 lượt mở ảnh, đóng và về xưởng gốm, hình học và texture được theo dõi của bậu đều về 0. Ở xưởng gốm tại lượt 0, 5, 10 có 4 canvas, 53 hình học, 9 texture và 130 bộ lắng nghe. Heap sau thu gom lần lượt 6.183.892, 6.712.348 và 7.024.936 byte, cần theo dõi thêm khi chơi lâu.
- Với 20 lần bấm đổi góc liên tiếp trong lúc bộ thử khác cũng dựng 3D, xử lý đồng bộ tối đa 44,7 ms, p95 từ ngay trước khi bấm đến khung tiếp theo 1.130,2 ms. Máy ảo chưa đạt mục tiêu 30 khung/giây trong điều kiện này. Cảnh đứng yên không chạy vòng vẽ. Chưa đo trên GPU thật, chưa thử WebKit, điện thoại thật, menu lưu của hệ điều hành hoặc máy chiếu lớp học. Số học sinh dùng thử trong phiên là 0.

#### Phát hành Phase 8

Đã đẩy `91295ee06be7c42b2295d8957ab9724418f101d7` và đối chiếu SHA trên `origin/main`. GitHub Actions báo thành công. Đã kiểm tra [Góc xanh trên GitHub Pages](https://ngvietkhang.github.io/Pottery/#goc-xanh) bằng Chromium 390 × 844, đối chiếu nội dung `garden.js`, thấy cảnh 3D và ba nhãn Mẫu, mở câu hỏi của lọ, thấy nút về xưởng rồi tải và giải mã PNG “Góc xanh lớp mình” 1080 × 1350. Không ghi nhận lỗi HTTP hoặc ngoại lệ JavaScript trong lượt này.

### Phase 7 · Từ vữa đến bệ bê tông

Bắt đầu từ `5fb7575` trên `origin/main`. Đã dựng bản Phase 6, đối chiếu hai tranh tham khảo và [Bài 5](reference/Bai-5.txt). Thử bằng bài mẫu qua **Trình chiếu → 4:15 · Từ bột đến vữa → Chuyển vào silo → Đóng bao → Sử dụng xi măng**. Mốc **4:35** của bài dài và **1:45** của bài ngắn mở thẳng câu hỏi sau khi đã trộn vữa.

- **7A.** Bao trên bàn và ở cuối dây chuyền dùng chung mô hình trong `cement-models.js`. Chạm vật hoặc chọn tên để thêm và trả xi măng, nước, cát. Chỉ khuấy trong khay hoặc bấm **Trộn vữa** khi đủ cả ba. Khay có bột rời, nước, bay và mặt vữa sệt. Không đặt tỉ lệ cho mẻ.
- **7B.** Hai nút **Thêm nước** và **Thêm sỏi** cùng kiểu. Chạm xô nước thì thấy vệt nước trên vữa và gợi ý còn thiếu cốt liệu thô. Chạm xô sỏi thì thấy hạt xen trong bê tông. Được thử lại ngay.
- **7C.** Kéo khay về phía khuôn hoặc chọn **Đổ khuôn**. Quan sát bê tông dâng trong khung gỗ, sau đó chọn **Tua nhanh đóng rắn**. Nhãn “Tua nhanh quá trình đông kết và cứng dần” xuất hiện cả trước và trong hoạt cảnh. Nhịp 2,2 giây chỉ để minh họa. **Tháo khuôn** để xem bệ. Tới **Lưu cho góc xanh** mới ghi `{cast:true, pattern:1}`. Bàn đúc và bậu cùng gọi `slab(1)` từ `models.js`, đáy ở mặt bàn. Góc xanh và bưu thiếp 2D vẫn dùng mẫu cũ, chờ Phase 8.
- `casting-scene.js` chỉ tải khi đến bàn trộn, dùng lại bộ kết xuất Three.js sau khi trả tài nguyên nhà máy. Cảnh tĩnh ngừng vẽ. Nháp v1 có thêm mảng `mix` ở `use`. Khi đọc nháp cũ chưa có mảng này, bắt đầu từ khay trống. Loại phần tử lặp và vật liệu không hợp lệ. Lưu lúc chọn hoặc thả tay, không ghi từng khung. Nếu đã thả khay để đổ, tải lại sẽ thấy khuôn đầy. Tải lại khi đang đóng rắn bắt đầu lại nhịp tua nhanh. Khi dừng trình chiếu, mở sổ, mở danh sách xưởng hoặc ẩn tab, ứng dụng giữ thời gian còn lại. Thiếu WebGL2, mất ngữ cảnh hay thiếu mô-đun thì các nút hoạt động ở chế độ 2D.

#### Kiểm thử Phase 7

Dựng bằng `python3 build.py`, chạy `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`. Mở `http://127.0.0.1:4173/Pottery/#xi-mang`. Bản trước sửa chạy riêng ở cổng 4174. Các lệnh bên dưới dùng Playwright 1.62.0 trên Linux Cloud với Chromium 156 headless, thêm `--chromium /usr/bin/chromium` khi chạy từ gốc kho, trừ nơi ghi riêng.

| Lệnh | Kết quả |
|---|---|
| `python3 -u tests/cement3d.py` | Đạt từ định lượng, chỉnh lò và làm nguội tới đóng bao, sang bàn trộn rồi quay lại. Có thử phím, hai ngón, ngắt con trỏ, tải lại, nháp lỗi, mất WebGL và thiếu mô-đun. |
| `python3 -u tests/casting3d.py` | Đạt chọn, bỏ chọn, thiếu nguyên liệu, khuấy, thêm nước, thử lại với sỏi, nghiêng khay và dùng nút. Đã thử hai ngón, mất focus, hủy, thả ngoài, xoay ở DPR 3, chạm đúp, chuột và phím. Tám kích thước ở mục 7, chữ 100–200%, không tràn ngang, nút từ 48 × 48 CSS px. Đã so ảnh bệ ở cùng góc trước khi lưu, sau khi lưu và khi tải lại. Đạt dừng lúc đổ, mở sổ, ẩn tab khi đóng rắn, thoát cả hai bài mẫu, nháp cũ, hỏng từng phần, hết dung lượng và ba đường dự phòng. |
| `python3 -u tests/release.py`, `python3 tests/qr.py` | 64 tệp từ ZIP trùng bản dựng, 1.144.254 byte chưa nén. Khi chặn mạng ngoài, đã qua cả hành trình, ẩn tab, ôn ba câu, làm lại chậu, tải PNG và bắt đầu lại. Không lỗi HTTP, JavaScript hay console. QR trên miền giả lập giải mã đúng đường dẫn học sinh, ẩn khi chạy cục bộ. |
| `python3 -u tests/release.py --minutes 6` | 16 mốc ở 1920 × 1080, xong sau 360,00 giây. Vào mốc bột ở giây 255,53, nhận bao, chọn đủ vật liệu, tới vữa ở 275,54 và đúc ở 290,03. Kiểm tra trước khi sửa đồng hồ lúc mở lại nháp và chỉnh hình dòng đổ. |
| `python3 -u tests/release.py --minutes 3` | 6 mốc ở 1366 × 768, xong sau 180,14 giây. Thử cả nước và sỏi ở mốc vữa. Cả hai bài mẫu chạy từ ZIP, chỉ tải tài nguyên cục bộ, không lỗi console và không ghi vào nháp học sinh. Bài ngắn chạy trước khi chỉnh hình dòng đổ, đi từ thêm sỏi tới góc xanh. |
| `python3 -u tests/play.py` | Đạt toàn bộ trên Chromium với `--disable-webgl` qua `play.run`. Trên Chromium có WebGL đã đi 16 và 6 mốc bằng phím ở cả hai cỡ máy chiếu, thử sổ, nhảy giữa xưởng và trở về nháp. Chạy riêng `lesson.pause`, `cement.mouse` và `cement.touch` đều đạt. Đối chiếu chính xác dữ liệu lọ, chậu trong `tests/phase3.json` qua lần đúc đầu, tải lại, trở về xưởng cũ và làm lại bệ. Nháp hỏng, khóa lưu trữ và chơi bằng phím đều đạt. |
| WebKit 26.5 | Chạy phần WebKit của `tests/play.py --webkit` qua `play.run` với thư viện bổ sung của phiên, đặt `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1`. Đạt sổ tay, hai lộ trình, dừng và tiếp tục khi đóng rắn, hành trình, ôn bài, PNG và xưởng lọ. Khi chạy đồng thời với các bộ khác, bước tạo dáng chậu vượt thời gian chờ 4 giây. Chạy lại riêng nhóm xưởng gốm và xưởng xi măng đều đạt, gồm đúc lại bệ, giữ lọ và chậu, chơi bằng phím khi khóa lưu trữ. |

Lần đầu mở lại nháp đóng rắn, khâu dựng cảnh có thể lâu hơn 2,2 giây. Đã chuyển thời điểm bắt đầu đếm khi mở lại nháp tới sau khung 3D đầu tiên. Khi nhiều lượt WebGL chạy đồng thời có lần tải cảnh vượt 4 giây và mốc nung gốm bài ngắn trễ 3,57 giây. Chạy riêng bài ngắn đạt giây 75,18 ở mốc này. Giữ nguyên dung sai dưới 3 giây của hai bài.

#### Ảnh đối chiếu Phase 7

Giao riêng 103 ảnh trong `Phase-7.zip`. Giải nén rồi mở `index.html`. Có 36 cặp ảnh trước và sau ở 320 × 568, 390 × 844, 568 × 320 và 1366 × 768. Trong **Xem thêm** có 3 ảnh chọn vật liệu, 7 ảnh khi trộn và đúc, 4 ảnh góc nghiêng, 1 ảnh tải lại, 9 ảnh trình chiếu và 7 ảnh dự phòng 2D. Ba khung đổ cho thấy dòng bê tông và mực trong khuôn ở khoảng 0,6, 0,9 và 1,2 giây. Dùng đồng hồ mô phỏng của Playwright để lấy đúng khung từ canvas 3D. Đã kiểm tra ZIP và mở đủ 103 ảnh qua máy chủ cục bộ. Ảnh nằm ngoài Git và gói web.

#### Đo và giới hạn Phase 7

- `python3 -u tests/measure.py --cement --chromium /usr/bin/chromium`. Mở bài tải 28 tệp, 892.929 byte, khoảng 244.401 byte khi nén gzip theo tệp. Đo riêng bằng hàm `resources` và `size` trong cùng bộ thử. Từ mốc nhận bao ở nhà máy sang bàn đúc lần đầu nạp thêm 4 tệp, tổng 26.024 byte, khoảng 10.401 byte nếu gzip từng tệp. Chưa tải `casting-scene.js` khi nhận bao.
- Trước khi chỉnh hình dòng đổ, sau một vòng làm nóng và 10 vòng qua lại, mỗi lần rời nhà máy hoặc bàn đúc, số hình học và texture được theo dõi của cảnh vừa rời đều về 0. Tại bàn trộn ở vòng 0, 5 và 10 có 111 hình học, 14 texture, 4 canvas trên trang, 85 bộ lắng nghe. Heap JavaScript sau thu gom lần lượt là 6.619.744, 7.484.568 và 7.765.392 byte. Chưa đủ dữ liệu để kết luận về bộ nhớ khi chơi lâu.
- Đo riêng trên bản cuối bằng `measure_casting` khi trộn, thêm sỏi, đổ và đóng rắn. Ở 390 × 844 và 1366 × 768, nhịp `requestAnimationFrame` lần lượt là 6,6 và 6,7 lượt/giây. Khoảng khung p95 là 233,4 và 233,3 ms. Xử lý đồng bộ khi bấm tối đa 18,2 và 8,8 ms, chưa gồm thời gian chờ hiện ảnh. Khi chạy đồng thời với WebKit, nhịp giảm còn 3,5 và 4,1 lượt/giây. Máy ảo dùng ANGLE Vulkan SwiftShader, dưới mục tiêu 30 khung/giây. Cần đo lại trên GPU của máy chiếu và điện thoại thực.
- Tất cả màn hình, ngắt con trỏ và cảm ứng trong phiên đều mô phỏng. Chưa kiểm tra thiết bị thật hay trình đọc màn hình. Số học sinh dùng thử trong phiên là 0.

#### Phát hành Phase 7

Đã đẩy [`8fe4be3`](https://github.com/NgVietKhang/Pottery/commit/8fe4be39f4c5125fc834baeee780b99903e4f0c0) lên `main`, xác nhận cùng SHA ở `HEAD`, `origin/main` và nhánh trên GitHub. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51689939522) phát hành thành công. So với bản dựng có QR của lớp, 64 tệp trên Pages trùng từng byte và `student.svg` trùng sau khi chuẩn hóa XML. Lần đối chiếu đầu nhận HTTP 503 cho `fonts/LICENSE`. Tải lại và kiểm tra lại toàn bộ đã đạt.

Đã chơi trực tiếp ở [03 Xi măng](https://ngvietkhang.github.io/Pottery/#xi-mang) bằng Chromium headless 390 × 844 có giảm chuyển động. Đi từ mốc 80/20 qua chỉnh lò, làm nguội, nghiền với thạch cao, silo, đóng bao, mở bàn trộn, chọn đủ ba vật liệu, thử thêm nước rồi chọn sỏi. Đổ khuôn, tua nhanh, tháo khuôn, lưu và tải lại vẫn ở `saved` với `{cast:true, pattern:1}`. Đổi sang 1366 × 768, mở đầu bài trình chiếu, giải mã QR được đúng `https://ngvietkhang.github.io/Pottery/`. Lượt chơi không có lỗi HTTP, JavaScript hay console.

### Phase 6 · Dây chuyền sản xuất xi măng

Bắt đầu từ `8612e7a` trên `origin/main`. Đã dựng bản Phase 5, xem hai tranh tham khảo và đối chiếu [phần xi măng của Bài 5](reference/Bai-5.txt). Để thử mà không đổi nháp, chọn **Trình chiếu → 3:40 · Phối nguyên liệu**. Mốc **3:55 · Tạo clinker** cho người trình bày mở ngay câu hỏi về hạt nóng trên bài mẫu.

- **6A.** Chạm hai phễu hoặc kéo lên xuống trên cảnh 3D. Có thể dùng nút tên nguyên liệu, thanh trượt, phím mũi tên và **Mốc 80/20**. Đá vôi và đất sét luôn cộng lại thành 100%. Khoảng 77–83% đá vôi là dung sai thao tác cũ quanh tỉ lệ gần đúng trong bài. Hai trục nghiền quay ngược chiều, bột xuống hai khay riêng rồi mới trộn.
- **6B.** Sau **Khởi động lò quay**, tăng công suất một nấc. Chỉ mức khoảng 1.450 °C mở nút **Nung tạo clinker**. Tăng quá thì phải giảm lại. Qua mặt cắt có thể thấy phối liệu đi dọc trống, hạt nóng rơi xuống băng chuyền. Lượt học sinh dừng ở **Đóng bao được chưa?**
- **6C.** Bật khí nén để làm nguội, thêm thạch cao, nghiền mịn, chuyển vào silo và đóng bao theo đúng thứ tự. Clinker đổi từ đỏ cam sang xám sẫm, thạch cao là hạt sáng, bột xi măng nằm trong khay. **Sử dụng xi măng** chuyển sang bàn trộn 2D hiện có. Vẫn thử thêm nước hoặc sỏi, đổ khuôn, tua nhanh, tháo khuôn và lưu bệ như trước.
- `app/factory-scene.js` dùng lại bộ kết xuất Three.js cục bộ. Cụm máy được dựng khi đến bước tương ứng. Vòng vẽ dừng khi hoạt cảnh kết thúc, mở sổ, ẩn tab hoặc dừng trình chiếu. Hỗ trợ giảm chuyển động. Khi rời nhà máy, kể cả sang bàn trộn, cảnh trả tài nguyên. Thiếu mô-đun, thiếu WebGL2 hoặc mất ngữ cảnh thì dùng SVG với cùng điều kiện qua bước.
- Giữ `silicate.cement` v1. Chỉ bước `rotary` lưu thêm `power` (0, 1 hoặc 2). Lỗi mức công suất đưa lò về mức thấp, lỗi tỉ lệ đưa về hai phễu. Giữ bệ hợp lệ của mẻ trước. Không lưu góc nhìn hay tiến độ hoạt cảnh. Tải lại vẫn ở công đoạn đã chọn. Bài mẫu tách khỏi nháp học sinh.
- Giao riêng `Phase-6.zip`, giải nén rồi mở `index.html`. Có 44 cặp ảnh trước và sau ở 320 × 568, 390 × 844, 568 × 320 và 1366 × 768. Thêm 12 ảnh chỉnh lò, 10 ảnh góc nghiêng, 5 ảnh trình chiếu và 5 ảnh dự phòng 2D. Đã xem ảnh trước, sau và kiểm tra trực tiếp ở 320 px. Ảnh nằm ngoài Git và gói phát hành.

#### Kiểm thử Phase 6

Chạy `python3 build.py`, `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`, mở `http://127.0.0.1:4173/Pottery/#xi-mang`. Kiểm tra bằng Playwright 1.62.0 trên Linux Cloud, Chromium 156 headless. Lệnh bên dưới chạy từ gốc repo với `--chromium /usr/bin/chromium` trừ khi có ghi riêng.

| Lệnh | Kết quả |
|---|---|
| `python3 -u tests/cement3d.py` | Đạt kiểm tra 76/77/83/84%, ba mức công suất, tải lại từng bước, thứ tự từ clinker đến nhận bao, đổi góc, sổ tay ở mục Sản xuất xi măng, dừng và thoát mẫu. Thử phễu bằng hai ngón, hủy con trỏ, mất focus, thả ngoài và xoay ở DPR 3. 8 kích thước theo mục 7, tăng chữ 125–200%. Thử nháp v1 hỏng từng phần, giữ bệ đã có, hết dung lượng và dự phòng. |
| `python3 -u tests/kiln.py`, `tests/sill.py`, `tests/glass3d.py`, `tests/clay3d.py`, `tests/paint3d.py` | Đạt các bộ riêng cho lò gốm, bậu, thổi lọ, bàn xoay, vẽ, men và soi. |
| `python3 -u tests/release.py`, `python3 tests/qr.py` | 62 tệp trong ZIP trùng bản dựng, 1.120.555 byte chưa nén. Đạt hành trình khi chặn mạng ngoài, mở lại nháp, thay riêng chậu, ôn và xuất PNG. QR trên miền giả lập giải mã đúng đường dẫn học sinh, ẩn ở bản cục bộ. |
| `python3 -u tests/release.py --minutes 6` và `--minutes 3` | Đủ 16 mốc ở 1920 × 1080 sau 360,01 giây và 6 mốc ở 1366 × 768 sau 180,23 giây. Bài dài vào 03 ở giây 220,11, mở lò ở 236,29, chỉnh công suất rồi nung, bật khí, thêm thạch cao, đến bột ở 255,44. Bài ngắn đi thẳng đến chọn vật liệu cho vữa. Cả hai thoát không ghi bài mẫu. |
| `python3 -u tests/play.py` | Chromium 3D theo từng nhóm. Đã kiểm tra chuột, phím, cảm ứng, kéo tỉ lệ, chạm đúp, nháp hỏng và khóa lưu trữ. Đối chiếu nguyên từng chuỗi lưu lọ và chậu từ `tests/phase3.json` khi làm, tải lại và đúc lại bệ. Kiểm tra cả nhánh thêm nước, chọn sỏi, dừng, tua nhanh và lưu. |
| WebKit và dự phòng | Đạt toàn bộ `tests/play.py` trên Chromium khởi chạy với `--disable-webgl`. Đạt phần WebKit của `tests/play.py --webkit` khi chạy riêng `play.run` với WebKit 26.5 và thư viện bổ sung của phiên, đặt `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1`. |

Lượt đầu còn phép thử tìm nhãn 2D đang ẩn, phân biệt chữ hoa ở “Khí nén” và chụp sau khi hạt đã dừng rơi. Đã chờ đúng cảnh và so hai khung WebGL ngay khi bấm nung. Khi chạy nhiều bộ cùng lúc có lượt tải lại lò quá 4 giây. Chạy lại bộ riêng ở kích thước điện thoại đã đạt với cùng ngưỡng. Máy chủ tạm của lượt ZIP ghi nhận kết nối bị ngắt. Lượt chơi vẫn hoàn tất, không có lỗi HTTP hay console phía trình duyệt.

#### Đo Phase 6

Chạy `python3 -u tests/measure.py --chromium /usr/bin/chromium`. Tải mở đầu gồm 28 tệp, 891.234 byte, khoảng 243.871 byte nếu gzip từng tệp. Vào 03 sau 02 nạp thêm 5 tệp, 55.560 byte, khoảng 21.145 byte gzip. Mô-đun nhà máy chưa được tải ở 01 hay 02.

Một vòng làm nóng rồi 10 vòng từ phễu qua đóng bao đến bàn trộn. Bộ đếm theo dõi hình học và texture thật sự được vẽ. Sau mỗi lần chuyển sang bàn trộn, số tài nguyên 3D theo dõi còn lại của nhà máy đều về 0. Trên trang còn 3 canvas và 83 bộ lắng nghe ở các mốc 0, 5 và 10. Heap JavaScript sau thu gom lần lượt là 5.147.096, 5.469.788 và 5.568.724 byte. Mẫu đo ngắn chưa đủ kết luận về bộ nhớ khi chơi lâu.

Khi chạy chung với các bộ thử khác, trung vị chuyển mốc là 126,4 ms, p95 là 1.405,1 ms. Ở 390 × 844 và 1366 × 768, nhịp `requestAnimationFrame` lúc chỉnh lò quay lần lượt là 11,2 và 6,1 lượt/giây trên ANGLE Vulkan SwiftShader.

Đo lại riêng phần chỉnh lò của `measure_factory`, không chạy đồng thời các bộ khác. Đổi công suất 8 lần, cách nhau khoảng 400 ms, DPR 1. Đây là nhịp gọi lại của trình duyệt khi lò chạy. Kết xuất phần mềm chưa đạt mục tiêu 30 khung/giây.

| Màn hình | Lượt rAF/giây | p95 giữa hai khung | Xử lý nút đồng bộ tối đa |
|---|---:|---:|---:|
| 390 × 844 | 16,5 | 83,3 ms | 0,5 ms |
| 1366 × 768 | 15,1 | 83,4 ms | 0,3 ms |

Chưa đo độ trễ từ chạm đến điểm ảnh trên máy thật. Chưa thử điện thoại, GPU hay máy chiếu của lớp. Số học sinh dùng thử là 0. Bàn trộn, góc xanh và ảnh PNG vẫn là bản 2D.

#### Phát hành Phase 6

Đã đẩy [`9db3676`](https://github.com/NgVietKhang/Pottery/commit/9db36768450261c1d8b2a5370bad08738db74080) lên `main` và đối chiếu SHA với `origin/main` cùng nhánh từ xa. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51683741934) phát hành thành công. So với bản dựng có QR, GitHub Pages trả về 62 tệp trùng từng byte và `student.svg` trùng sau khi chuẩn hóa XML.

Đã chơi trực tiếp tại [03 Xi măng](https://ngvietkhang.github.io/Pottery/#xi-mang) bằng Chromium headless 390 × 844 với giảm chuyển động. Chọn 80/20, nghiền, phối trộn, kiểm tra nút nung bị khóa, tăng công suất, tải lại và xác nhận mốc khoảng 1.450 °C. Từ câu hỏi về clinker nóng, đã làm nguội, thêm thạch cao, nghiền, vào silo, đóng bao và chuyển sang bàn trộn. Thử thêm nước rồi chọn sỏi, đổ khuôn, tháo, lưu và tải lại được bệ. Không ghi nhận lỗi JavaScript hay HTTP. Ở 1366 × 768 đã giải mã QR trên màn trình chiếu đúng `https://ngvietkhang.github.io/Pottery/`.

### Phase 5 · Vẽ, phủ và soi men

Bắt đầu từ `0d67f7d` sau khi cập nhật `origin/main`. Đã dựng bản Phase 4, đọc [Bài 5](reference/Bai-5.txt) và xem hai tranh Góc xanh, Xi măng. Để thử nhanh trên bài mẫu, mở **Trình chiếu → 2:30 · Đóng dấu hoa sen**.

- **5A** · `paint-scene.js` dùng bàn xoay và phòng của `clay-scene.js`, cùng hình học và UV của `vessel.js` trong lò. Khi **Vẽ**, tia đi từ đầu bút đến tam giác gần nhất. Chỉ nhận phần mặt trước nằm trong đường biên tranh. Khi di chuyển bằng phím, chiếu điểm tranh ngược lên lưới để đặt con trỏ. **Xoay xem** có kéo ngang và nút, quay trong khoảng ±1,35 radian. Trở về **Vẽ** khóa lại góc chính diện.
- **5B** · Giữ bốn màu, hai cỡ cọ, sen, lá, sóng, tẩy và hoàn tác theo cử chỉ. `drawing.js` vẽ trên lớp màu trong suốt 800 × 800 ở cả DPR 1 và 3. Đổi dáng dùng lại `scaleAt` và `replay`. Không viết lại tọa độ 0–4000. Khi khay công cụ mở, ẩn tiêu đề ngay dưới khay. Dùng phím chuyển sang **Xoay xem** cũng đóng khay. Chỉ tải lại texture sau khi lớp màu thay đổi. Cảnh đứng yên dừng vẽ, giữ phòng trong bộ đệm khi cập nhật thân chậu.
- **5C** · Vuốt hoặc **Phủ tự động** để thấy ranh giới men và phản chiếu trên phần đã phủ. Có thể sửa trước khi qua lò Phase 1. Sau khi nguội, chạm hoặc kéo kính để soi điểm đã chọn, hoặc **Soi tự động** tìm nét gần tâm. Hình mẫu chỉ xuất hiện trong kính nếu cả chậu trơn. Ở chỗ đã tẩy, dải giữa ghi **Không có nét** và bỏ màu vừa soi. Câu chốt theo bài học là “Men gốm là lớp thủy tinh mỏng phủ trên thân gốm.”
- Trong nháp `silicate.pottery` v2 chỉ thêm `spot` tùy chọn khi soi thủ công ở `inspect`. Giữ được nháp v1. Không lưu góc xoay, tiến độ giữa lần vuốt, ảnh hay dữ liệu trình chiếu. **Lưu cho góc xanh** mới thay thành phẩm. Khi thiếu mô-đun, thiếu WebGL2 hay mất ngữ cảnh, dùng **Chế độ 2D** ở đúng bước, ẩn chức năng xoay 3D. Bưu thiếp tiếp tục dùng bản 2D, giữ đúng dữ liệu sản phẩm.
- Bàn giao riêng `Phase-5.zip`, mở `index.html` sau khi giải nén. Có 24 cặp ảnh trước/sau ở 320 × 568, 390 × 844, 568 × 320 và 1366 × 768. Thêm 18 ảnh theo lượt chơi gồm khay, xoay, đổi dáng, phủ dở, nung, soi hai màu và khoảng tẩy, lưu, sang 03, mẫu trình chiếu, dự phòng và PNG thực tế 1080 × 1350. Ảnh nằm ngoài Git và ngoài gói web.

#### Kiểm thử Phase 5

Dựng bằng `python3 build.py`. Chạy `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`, mở `http://127.0.0.1:4173/Pottery/#gom`. Kiểm tra bản cũ riêng ở cổng 4174. Bản mặc định có 61 tệp, 1.092.374 byte trước nén và 342.613 byte ZIP. Dựng lại trùng từng byte.

Playwright 1.62.0 trên Linux Cloud. Các lệnh từ gốc kho dùng `--chromium /usr/bin/chromium` với Chromium 156 headless, trừ trường hợp ghi riêng.

| Lệnh | Kết quả |
|---|---|
| `python3 -u tests/paint3d.py` | Đạt kiểm tra tọa độ của cọ, dấu, hai đầu nét cách nhau qua miệng, rời biên rồi trở vào, đổi dáng, hai chế độ, ngắt vuốt và sửa. Đọc trực tiếp điểm ảnh WebGL trước và sau khi tẩy. Kiểm tra 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768 và 1920 × 1080, nút tối thiểu 48 × 48 px và cỡ chữ 100–200%. Trên DPR 3, cả hai dáng cho đúng màu ở hai điểm chạm. Soi bằng phím, tải lại và mất WebGL vẫn giữ nét. Chặn riêng WebGL2 và mô-đun vẽ, cả hai lần chậu trơn vẫn trơn sau lưu. |
| `python3 -u tests/clay3d.py`, `tests/glass3d.py`, `tests/sill.py` | Đạt hồi quy bàn đất, đổi dáng, ảnh sau khô, hai dáng lọ, chạm chọn xưởng, dữ liệu cũ, lỗi lưu và dự phòng. |
| `python3 -u tests/release.py`, `python3 tests/qr.py` | ZIP giải nén dưới `/Pottery/` khớp build. Đi hết ba xưởng, khôi phục, làm lại riêng chậu, ôn và tải PNG khi chặn mạng ngoài. Không có lỗi console. Giải mã QR đúng đường dẫn con trên tên miền giả lập, mã ẩn khi chạy cục bộ. |
| `python3 -u tests/kiln.py` | Đạt lò 3D và 2D, chạm củi, mức gió, góc nhìn, giữ nhiệt, mất WebGL, mở sổ, ẩn tab và tải lại. |
| `python3 -u tests/play.py` | Đã thử trên Chromium 3D theo từng nhóm với phím, chuột và cảm ứng mô phỏng. Đạt các thử nghiệm nháp v1 ở vẽ và xem thử, hình từ Loe sang Tròn và ngược lại, mất capture, đổi tab, hai ngón, vuốt bị hủy và chạm đúp. Trình chiếu đủ 16 và 6 mốc bằng phím ở cả hai cỡ máy chiếu, giữ được nháp học sinh. |
| `python3 -u tests/play.py --webkit` | Đạt toàn bộ trên Chromium khởi chạy với `--disable-webgl` để thử dự phòng rồi WebKit 26.5 headless với các thư viện bổ sung của phiên. Có đặt `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1`. QR dùng qrcode 8.2, Pillow và zxing-cpp. Đủ ba xưởng, sổ tay, phím, tải lại và PNG. |
| `python3 -u tests/release.py --minutes 6` và `--minutes 3` | Đủ 16 mốc ở 1920 × 1080 sau 360,03 giây và 6 mốc ở 1366 × 768 sau 180,29 giây. Bài dài đến vẽ ở giây 150,71, tráng men ở 171,06 và sau nung ở 195,09. Bài ngắn nhảy từ vẽ đến soi. Cả hai lượt tải được PNG, thoát mẫu giữ trống dữ liệu học sinh và không báo lỗi console. |

Ở lượt đầu, phép thử cũ lấy tọa độ màn hình làm tọa độ tranh và kiểm tra ánh men bằng lớp 2D. Đã chuyển sang đọc điểm trên lớp màu sau phép chiếu, chờ đúng cảnh hoặc đường dự phòng trước khi thử.

Khi chạy nhiều trình duyệt cùng lúc, có lượt quá hạn khi tải lại lọ. Có lượt trượt kiểm tra trạng thái tăng nhiệt lò và mốc 0:50 của bài dài (tới ở giây 53,44–54,29). Lượt 6 phút sau đó đạt với ngưỡng 3 giây ban đầu. Khi chạy cùng thử ZIP, hai bề rộng lọ đo được 165 và 237 px nên không đạt tỉ số 1,45. Chạy lại riêng từ nhóm thủy tinh, giữ nguyên phép thử, được 135 và 237 px. Lượt 6 phút dùng bản trước khi ẩn tiêu đề dưới khay và đóng khay lúc chuyển chế độ bằng phím. Đã thử lại hai thay đổi này trong `tests/paint3d.py`.

#### Dung lượng và giới hạn Phase 5

Chạy `python3 tests/measure.py --chromium /usr/bin/chromium` với ANGLE Vulkan SwiftShader. Đã tính lại dung lượng sau chỉnh khay. Gzip tính riêng từng tệp, chưa tính tiêu đề HTTP. Hai dòng cuối là lượt vào trực tiếp từ nháp, độc lập với ba dòng đầu.

| Lượt tải | Tệp | Byte thô | Byte gzip |
|---|---:|---:|---:|
| Mở bài 3D | 28 | 888.561 | 243.009 |
| Thêm khi vào 01 | 5 | 40.352 | 15.151 |
| Thêm khi vào 02 từ 01 | 10 | 63.074 | 23.306 |
| Mở thẳng nháp vẽ 3D ở `#gom` | 38 | 951.712 | 266.125 |
| Thêm khi từ nháp vẽ sang lò | 3 | 12.815 | 5.634 |

Theo dõi 10 vòng bậu → 01 → bàn đất → 03, 10 vòng vẽ → bàn xoay → vẽ và 10 vòng xem men → lò → xem men. Các hình học và texture được đếm theo từng cảnh trên cùng bộ kết xuất. Khi rời màn vẽ, cả 69 hình học và 13 texture đã vẽ đều nhận `dispose`. Khi trở về, còn 4 canvas và 126 bộ lắng nghe ở cả ba lần đo. Heap JS sau thu gom ở vòng 0, 5, 10 lần lượt là 6.102.976, 6.663.396 và 6.920.660 byte. Ở lượt xem men sau khi rời lò là 6.490.412, 6.804.032 và 7.010.196 byte. Heap còn tăng nhẹ dù số tài nguyên theo dõi ổn định. Chưa đo toàn bộ bộ nhớ GPU.

Khi chạy đồng thời với các bài hồi quy, kéo cọ ở 390 × 844, DPR 3 đạt 16,3 lượt rAF/giây, p95 giữa hai khung là 200,0 ms. Thời gian xử lý đồng bộ dài nhất của bút là 38,1 ms. Chuyển mốc có trung vị 130,0 ms và p95 2.146,1 ms.

Đo riêng khi không chạy bộ thử khác, mở nháp `tests/phase2.json` ở bước vẽ, DPR 1. Nhấn chuột rồi phát một mẫu kéo theo đường elip mỗi khung trong 4,2 giây. Lượt rAF là nhịp gọi lại của trình duyệt. Kết xuất phần mềm chưa đạt mục tiêu 30 khung/giây.

| Cỡ màn hình | Lượt rAF/giây | p95 giữa hai khung | Xử lý đồng bộ tối đa |
|---|---:|---:|---:|
| 390 × 844 | 20,0 | 83,4 ms | 6,8 ms |
| 1366 × 768 | 9,2 | 203,3 ms | 6,6 ms |

Chưa đo độ trễ từ ngón tay tới điểm ảnh. Chưa thử trên điện thoại, bút cảm ứng, GPU hay máy chiếu thật của lớp. Số học sinh dùng thử là 0. Chỉ vẽ chính diện. Nét cũ sát biên có thể hơi răng cưa khi nghiêng chậu. Góc xanh và ảnh PNG vẫn dùng cách dựng 2D.

#### Phát hành Phase 5

Đã đẩy [`de48970`](https://github.com/NgVietKhang/Pottery/commit/de4897041593685df16442bf2ce219abb877e2d9) lên `main` và xác minh SHA trên `origin/main`. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51630559561) phát hành thành công. Đối chiếu với bản dựng có QR, GitHub Pages trả về 61 tệp trùng từng byte và `student.svg` trùng sau khi chuẩn hóa XML.

Thử trên [02 Gốm](https://ngvietkhang.github.io/Pottery/#gom) bằng Chromium headless ở 390 × 844. Chuẩn bị đất, chọn Tròn, đóng sen bằng Enter, chạm cọ lớn và tẩy tại cùng điểm `[1475,2525]`, chuyển **Xoay xem → Vẽ**, vuốt men rồi nung qua lò 3D. Khi nguội, chạm vào chỗ tẩy thấy **Không có nét**. Soi tự động tìm thấy hình vẽ. Lưu, tải lại và sang 03 vẫn giữ đúng dáng và cả ba thao tác. Không thấy lỗi JavaScript hay HTTP trong lượt chơi này.

Ở 1366 × 768, giải mã QR trên trang trình chiếu được `https://ngvietkhang.github.io/Pottery/`. Nhảy đến mốc vẽ, đặt dấu bằng phím rồi thoát mẫu. Bộ nhớ cục bộ vẫn trống.

### Phase 4 · Xưởng đất và bàn xoay

Bắt đầu từ `e8acc59` trên `origin/main`. Đã mở bản dựng cũ, xem trực tiếp hai tranh tham khảo và đọc phần gốm trong Bài 5. [Thử nhanh bàn xoay](../README.md#thử-nhanh-bàn-xoay) từ [02 Gốm](https://ngvietkhang.github.io/Pottery/#gom) hoặc chọn **Trình chiếu → 1:50 · Chuẩn bị đất**.

- **4A** · Kéo nghiêng ca, chạm ca hoặc bấm **Thêm nước**. Khối đất ướt lõm dưới tay và mịn dần sau ba lần nhào. Chạm từng viên sạn hoặc bấm **Nhặt sạn**. Tính vị trí chạm từ tâm hạt đang thấy khi xoay máy. Sau khi thử vuốt ở mép, đã nới vùng nhận thao tác trên đất để giữ được lần ấn sát rìa.
- **4B** · Bàn xoay, chân, thành, vành và lòng chậu chung trục. Kéo ngang để xem biên dạng thay đổi liên tục. Khi thả, chỉ lưu Tròn (`round`) hoặc Loe (`tapered`). Có nút chọn từng dáng và đổi góc nhìn. Hủy kéo trả về dáng đã lưu.
- **4C** · **Làm khô · Tua nhanh** làm sáng thân mộc và giảm độ bóng trước khi vào màn vẽ dưới men. Có thể đến bước vẽ ngay. Quay lại bàn xoay từ màn vẽ sẽ thấy lớp màu cũ trên thân. `vessel.js` dùng chung hình học với lò, vẽ lại từ `actions` theo dáng đã chốt và giữ nguyên cả tọa độ lẫn thứ tự cọ, dấu, tẩy. Các màn vẽ, phủ men, soi và ghép ảnh vẫn dùng bản 2D hiện có.
- `clay.js` điều khiển cử chỉ, dừng hoạt cảnh khi mở sổ, chọn xưởng, ẩn tab hoặc tạm dừng mẫu. Tải lại trong lúc khô sẽ chạy lại nhịp khô. `clay-scene.js` chỉ tải từ bước nước đến hết làm khô, dùng chung bộ kết xuất và cửa sổ. Cảnh đứng yên ngừng vẽ. Nếu mất WebGL2 hay thiếu mô-đun, chuyển sang 2D ở đúng bước. Nháp `silicate.pottery` vẫn là v2, đọc được v1. Xử lý riêng lỗi số lần nhào, danh sách sạn và thành phẩm.
- Bàn giao riêng 109 ảnh PNG trong `Phase-4.zip`. Mở `index.html` sau khi giải nén để đối chiếu 48 cặp ở 320 × 568, 390 × 844, 568 × 320 và 1366 × 768. Có thêm ảnh rót nước, ấn đất, kéo, làm khô, đổi góc, vẽ lại, nung, soi, lưu, sang xi măng, dự phòng và trình chiếu. Dùng đồng hồ Playwright để dừng ở giữa nhịp rót và làm khô khi chụp hai ảnh. Ảnh nằm ngoài Git và gói web.

#### Kiểm thử Phase 4

Chạy `python3 build.py`, `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`, mở `http://127.0.0.1:4173/Pottery/#gom`. Từ gốc repo, thêm `--chromium /usr/bin/chromium` vào các lệnh Python trong bảng. Playwright 1.62.0, Chromium 156 và WebKit 26.5 headless trên Linux Cloud. Đã nạp thêm thư viện WebKit cho phiên này, kiểm tra khởi động rồi đặt `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1`. QR dùng qrcode 8.2, Pillow và zxing-cpp.

| Lệnh | Kết quả |
|---|---|
| `python3 -u tests/clay3d.py` | Đạt trên 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768 và 1920 × 1080. DPR 3, chữ 100–200%, nút ≥ 48 px. Kiểm tra đúng hạt khi chạm, hình trung gian, hai góc, mất con trỏ, xoay máy, tải lại, dừng khi đang khô, giảm chuyển động, phục hồi nháp hỏng phần sạn, hết dung lượng và mất ngữ cảnh. Cả khi chặn WebGL2 và khi chặn riêng mô-đun đất đều lưu được chậu rồi sang 03. |
| `python3 -u tests/play.py --webkit` | Đạt trên Chromium và WebKit. Mở nháp v1 ở vẽ và xem thử, đổi Loe → Tròn → Loe, kiểm tra điểm sát biên và đối chiếu nguyên dãy nét sau tải lại. Đi từ đất ướt qua lò, soi, lưu, làm lại, sang xi măng và xuất PNG. Đủ 16 và 6 mốc bằng phím ở hai cỡ máy chiếu. Chromium còn thử hai ngón, nhả ngoài, hủy chạm, đổi tab, chạm đúp và khóa lưu trữ. |
| `python3 -u tests/kiln.py`, `python3 -u tests/sill.py`, `python3 -u tests/glass3d.py` | Đạt hồi quy lò, bậu, chọn xưởng, hai dáng lọ, mất WebGL và giữ sản phẩm. |
| `python3 tests/qr.py` | Giải mã đúng URL học sinh trên tên miền giả lập, ẩn mã khi chạy cục bộ. |
| `python3 -u tests/release.py --minutes 6` và `--minutes 3` | Trình chiếu 1920 × 1080 đủ 16 mốc trong 360,03 giây và 1366 × 768 đủ 6 mốc trong 180,10 giây. Lượt dài tới đất ở 110,32 giây, tạo dáng ở 130,90, vẽ ở 150,00 và chậu sau nung ở 195,00. Cả hai tải PNG, thoát mẫu giữ dữ liệu học sinh trống, chỉ dùng tài nguyên cục bộ. |
| `python3 -u tests/release.py` | 59 tệp, 1.075.410 byte. Gói ZIP 336.149 byte, dựng lại trùng từng byte. Đạt thử qua HTTP ở `/Pottery/` từ ZIP giải nén, chặn mạng ngoài, đổi xưởng, âm thanh, làm lại, lỗi bộ nhớ và PNG. Không lỗi console. |

Ở lượt đầu, bài thử ZIP nhìn thấy đường dẫn mới trước khi mô-đun nạp xong nên chờ bấm nút của xưởng vừa ẩn. `tests/release.py` nay chờ đúng màn hoạt động trước khi đo chữ và đi tiếp. Khi chạy nhiều bộ đồng thời, một lượt 6 phút tới mốc 0:50 ở giây 53,02 và có lượt chờ quá hạn ở bước lưu lọ và giữ nhiệt lò. Đã chạy lại, giữ nguyên ngưỡng 3 giây của trình chiếu.

#### Dung lượng và giới hạn Phase 4

Chạy `python3 tests/measure.py --chromium /usr/bin/chromium` trên ANGLE Vulkan SwiftShader. Dung lượng gzip tính từng tệp, chưa tính tiêu đề HTTP.

| Lượt tải | Tệp | Byte thô | Byte gzip |
|---|---:|---:|---:|
| Trang đầu 3D | 28 | 884.935 | 241.914 |
| Thêm khi mở 01 từ bậu | 5 | 40.352 | 15.151 |
| Thêm khi mở 02 từ 01 | 9 | 56.328 | 21.078 |
| Phần 3D riêng khi vào lò từ nháp vẽ ở `#gom` | 5 | 740.676 | 188.083 |

Sau một vòng làm nóng và 10 vòng bậu → khay 01 → bàn đất → 03, các hình học và texture theo dõi đều nhận lệnh giải phóng sau mỗi lượt, gồm 53 hình học và 9 texture ở bàn đất. Thử riêng 10 vòng từ nháp vẽ về bàn xoay, đổi dáng rồi làm khô, cả 68 hình học và 10 texture của cảnh đều được giải phóng. Ở vòng 0, 5 và 10 sau khi trở lại vẽ còn 3 canvas và 123 bộ lắng nghe. Heap JS sau thu gom lần lượt là 4.797.608, 5.217.732 và 5.294.916 byte. Phép đếm dựa trên đối tượng Three.js đã vẽ và sự kiện `dispose`, chưa đo toàn bộ bộ nhớ GPU.

Khi chạy cùng bộ hồi quy, kéo dáng ở 390 × 844 và 1366 × 768 đạt 3,4 và 3,5 lượt rAF/giây, p95 tương ứng 536,6 và 490,0 ms. Vẽ 2D đạt 59,2 lượt rAF/giây, p95 16,7 ms. Chuyển mốc có trung vị 76,4 ms và p95 1.382,2 ms.

Đo lại riêng bằng `measure_clay` trong `tests/measure.py` trên cùng máy, cùng bản dựng và cùng đường dẫn. Dùng chuột nhấn vào chậu rồi phát mẫu kéo theo mỗi khung trong 4,2 giây.

| Kéo trên bàn xoay | Lượt rAF/giây | p95 khoảng giữa hai khung | Xử lý đồng bộ tối đa |
|---|---:|---:|---:|
| 390 × 844 | 10,3 | 150,0 ms | 2,9 ms |
| 1366 × 768 | 11,1 | 150,0 ms | 3,0 ms |

Kết xuất bằng phần mềm chưa đạt mục tiêu 30 khung/giây. Thời gian xử lý đồng bộ chỉ tính khi nhận thao tác. Chưa đo độ trễ từ ngón tay tới hình hiện trên điện thoại. Số học sinh dùng thử là 0. Chưa thử trên điện thoại, máy chiếu hay GPU thật của lớp. Khi kiểm tra tại lớp, ưu tiên kéo đổi dáng trên chậu đã có họa tiết.

#### Phát hành Phase 4

Đã đẩy [`02a23ef`](https://github.com/NgVietKhang/Pottery/commit/02a23ef2e6823999959864af9b4756d7c18355d8) lên `main` và xác minh SHA trên `origin/main`. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51623618160) phát hành thành công. So với bản dựng có QR, GitHub Pages trả về 59 tệp trùng từng byte và `student.svg` trùng sau khi chuẩn hóa XML.

Thử trên [trang đã phát hành](https://ngvietkhang.github.io/Pottery/#gom) bằng Chromium headless ở 390 × 844. Từ đất ướt, làm dáng Loe, đóng sen, lùi về bàn xoay, đổi Tròn, tải lại, đổi góc, làm khô rồi nung, soi, lưu chậu và sang xi măng. Thành phẩm vẫn giữ đúng dáng Tròn và tọa độ dấu. Ở 1366 × 768, giải mã QR ra `https://ngvietkhang.github.io/Pottery/`, nhảy đến hai mốc đất và tạo dáng, thoát trình chiếu với bộ nhớ cục bộ vẫn trống. Cả hai lượt không gặp lỗi JavaScript hay yêu cầu HTTP lỗi.

### Phase 3 · Thủy tinh

Bắt đầu từ `0fe3576` trên `origin/main`. Đã mở bản dựng trước khi sửa, đối chiếu hai tranh tham khảo và phần thủy tinh của Bài 5. Bàn giao riêng ảnh trước/sau ở 320 × 568, 390 × 844, 1366 × 768 cùng ảnh ngang, hai góc nhìn, hai nhịp thổi sau tải lại, dự phòng và trình chiếu. Ảnh không vào Git hay gói web.

- **3A** · Trên bàn 3D, chạm khay hoặc nút tên và công thức để lấy hay trả cát trắng, soda và đá vôi. **Nghiền riêng** cho ba chày hoạt động ở ba cối khác nhau. Kéo xuống hoặc **Phối trộn** để nghiêng cối, đổ bột vào bát chung. Không dùng tỉ lệ SiO₂ trong thành phẩm để chấm phối liệu.
- **3B** · **Đưa vào lò → +** để nung phối liệu ở 1.500–1.800 °C. Chạm bọt hoặc bấm **Xem phản ứng**. Chỉ hai phản ứng với CaCO₃ và Na₂CO₃ của mẻ này. Trong sổ tay, phương trình kali nằm riêng dưới mục có điều kiện K₂CO₃. **Hạ nhiệt → −** để ủ xuống khoảng 700–1.200 °C. Chỉ đi tiếp khi có độ nhớt thích hợp. Đổi công suất ngược lại khóa bước tiếp ngay. Mức công suất và nhịp tua nhanh là quy ước trò chơi. Thủy tinh vô định hình không có nhiệt độ nóng chảy xác định.
- **3C** · Giữ rồi thả hoặc tự thổi Thon / Tròn. Cổ gắn với đầu ống, thân nở theo `air`. Xoay xem, thổi lại, **Hoàn thiện lọ** rồi sang Gốm. Chỉ thay `{air, finished:true}` khi xác nhận. `models.js` dùng chung biên dạng lọ với bậu, `studio.js` tách hoa và cửa sổ từ `sill.js`. `glass-scene.js` dùng bộ kết xuất, ánh sáng và dọn tài nguyên của `scene.js`. Không đổi mô hình chậu, bệ, ảnh PNG hay tọa độ nét.
- `glass.js` giữ tên các bước cũ, điều khiển HTML, đồng hồ và đường SVG. Nháp `silicate.glass` v1 có thể thêm `thermal` ở `heat` hoặc `cool`. Thiếu hoặc sai thì bắt đầu ở mức cần chỉnh, `changing` chạy lại nhịp dở, `ready` mở tiếp ngay. Không tính thời gian ẩn tab. Hỏng riêng phần đang làm vẫn giữ lọ hợp lệ. Mẫu không ghi vào dữ liệu học sinh.
- Đã sửa khung WebGL bị cao quá vùng cảnh sau khi chuyển dụng cụ trên màn rộng. Đã đổi phép đo nhịp thổi sang mốc sự kiện nhấn và nhả. Bộ thử đợi khung đầu sau tải lại rồi đo hơi ngay trước khi thả ngoài nút. Giữ ngưỡng so bề rộng hai dáng sau tải lại. Trên máy kết xuất chậm, giảm độ phân giải trong chuyển động và khôi phục khi xem thành phẩm.

#### Kiểm thử Phase 3

Từ gốc repo, chạy `python3 build.py` và `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`, mở `http://127.0.0.1:4173/Pottery/#thuy-tinh`. Các lệnh dưới dùng `--chromium /usr/bin/chromium` trên Linux Cloud. Chromium 156 và WebKit 26.5 headless, Playwright 1.62.0. Trên máy Cloud đã bổ sung thư viện WebKit riêng cho phiên và đặt `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` khi chạy `play.py` sau khi kiểm tra WebKit khởi động được.

| Lệnh | Kết quả |
|---|---|
| `python3 -u tests/glass3d.py` | Chạm khay trực tiếp ở DPR 3, trả nguyên liệu, kéo ngắn và kéo trộn, tăng giảm công suất, dừng bằng sổ và ẩn tab, tải lại giữa nhịp, mất focus, nháp hỏng riêng từng phần, bài mẫu và giữ cả ba sản phẩm. Khi mất WebGL2 giữa mẻ, chặn WebGL2 hoặc thiếu mô-đun cảnh, hoàn tất bằng SVG. Có thử hết dung lượng. |
| `python3 -u tests/play.py --webkit` | Bàn phím qua 16 và 6 mốc ở cả hai cỡ máy chiếu, đủ 10 mục sổ, hai phương trình đối chiếu Bài 5. Kiểm tra vùng bấm 48 px, khung cảnh và hồi quy ba xưởng tới PNG. Thả chuột ngoài nút, lưu và tải lại, bề rộng hai lọ trên Chromium 133 / 231 px, WebKit 115 / 231 px. Chromium còn thử hai ngón, hủy chạm, mất capture, xoay máy và chuyển tab thật trong trình duyệt headless. |
| `python3 tests/sill.py` và `python3 tests/kiln.py` | Đạt chọn xưởng và trở lại bậu, hai góc nhìn, hai dáng lọ, phóng chữ 125–200%, hồi quy lò gốm, dừng, khôi phục và thiếu WebGL2. |
| `python3 tests/qr.py` | Đạt giải mã đường dẫn con trên tên miền mô phỏng, ẩn QR ở bản chạy cục bộ. Dùng qrcode 8.2, Pillow và zxing-cpp. |
| `python3 -u tests/release.py` | 58 tệp, 1.053.843 byte, ZIP 327.778 byte. Dựng lại trùng từng byte. Giải nén qua HTTP dưới `/Pottery/`, chặn mạng ngoài, thử âm thanh, bộ nhớ, đổi xưởng, làm lại và tải PNG. |
| Lệnh trên thêm `--minutes 6` và `--minutes 3` | Cả hai đạt đủ mốc theo thời gian thực, tải PNG, không ghi mẫu vào dữ liệu học sinh. Bản 1920 × 1080 chạy 16 mốc trong 360,01 giây, bản 1366 × 768 chạy 6 mốc trong 180,13 giây. Không lỗi HTTP, console hoặc yêu cầu mạng ngoài. |

Sau chỉnh sửa cuối về dừng bọt, chạy lại bộ riêng xưởng 01 và các lượt ZIP. Các màn đã kiểm tra gồm 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768, 1920 × 1080. Ảnh chụp riêng hai lần giữ ngắn và dài ở 390 × 844 cho `air` 22 và 87 sau tải lại. Lượt kiểm thử tự động có thể cho số hơi khác do thời gian truyền thao tác thực tế. Hai lượt đầu đã tính cả thời gian máy thử đợi dựng cảnh và đọc thước trước khi phát lệnh nhả. Đã sửa thứ tự đo, không hạ ngưỡng. Hai lượt chạy nhiều bộ đồng thời trễ 3,15 và 3,11 giây ở mốc 1:10, quá giới hạn 3 giây. Đã dừng vòng vẽ bọt khi mở phương trình. Sau đó một lượt đủ 16 mốc báo 356,92 giây vì bắt đầu bấm giờ khi đồng hồ trên trang đã là 0:03. Bài thử chờ cảnh đầu và lấy mốc bắt đầu từ sự kiện bấm trong trình duyệt để không bỏ sót thời gian Playwright chờ hình đầu. Giữ nguyên dung sai 3 giây.

#### Dung lượng và giới hạn Phase 3

`python3 tests/measure.py --chromium /usr/bin/chromium` trên ANGLE Vulkan SwiftShader, kết xuất bằng phần mềm. Nén gzip riêng từng tài nguyên được yêu cầu, chưa tính tiêu đề HTTP.

| Lượt tải | Tệp | Byte thô | Byte gzip |
|---|---:|---:|---:|
| Trang đầu 3D | 28 | 881.138 | 240.579 |
| Thêm khi mở 01 từ bậu | 5 | 40.347 | 15.151 |
| Riêng phần 3D khi mở lò từ `#gom` | 5 | 737.774 | 187.083 |

Sau một vòng làm nóng và 10 lần vào ra bậu → 01 → 02, cả 75 hình học và 6 texture đã vẽ trên bậu, 69 hình học và 5 texture ở bàn nguyên liệu đều nhận lệnh giải phóng. Ở các vòng 0, 5 và 10 còn 3 canvas, 146 bộ lắng nghe. Heap JS sau thu gom lần lượt là 5.226.036, 5.560.248 và 5.646.852 byte. Lò gốm giải phóng 13 hình học và 6 texture sau mỗi lượt. Chưa đo toàn bộ bộ nhớ GPU.

Trong lúc các bộ khác chạy, thổi ở 390 × 844 và 1366 × 768 lần lượt đạt 9,5 và 11,9 lượt rAF/giây, p95 165,8 và 160,0 ms. Chuyển mốc có trung vị 89,1 ms, p95 1.496,3 ms. Không dùng các số đo khi máy bận này để kết luận tốc độ trên thiết bị lớp học.

Khi chỉ chạy lại `measure_glass` trong `tests/measure.py` trên cùng bản dựng và cùng máy, kết quả như sau.

- 390 × 844 đạt 31,6 lượt rAF/s, p95 50,0 ms, xử lý đồng bộ tối đa 6,0 ms.
- 1366 × 768 đạt 31,5 lượt rAF/s, p95 50,0 ms, xử lý đồng bộ tối đa 13,4 ms.

Thời gian xử lý đồng bộ chỉ đo lúc nhận phím, chưa đo từ chạm tới khi ảnh xuất hiện. Trung bình trên 30 lượt rAF mỗi giây khi đo riêng. Với p95 50 ms, vẫn có những khung chậm trên SwiftShader.

Số học sinh dùng thử là 0. Chưa thử trên điện thoại hoặc máy chiếu thật. Cần kiểm tra độ mượt trên thiết bị của lớp.

#### Phát hành Phase 3

Đã đẩy [`9fd33e7`](https://github.com/NgVietKhang/Pottery/commit/9fd33e7d395bddff4c57c1780e6be24167bdcac3) lên `main` và xác minh SHA trên `origin/main`. [GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51616995386) phát hành thành công. Đối chiếu [GitHub Pages](https://ngvietkhang.github.io/Pottery/) với bản dựng có QR, 58 tệp trùng từng byte và `student.svg` tương đương về phần tử và thuộc tính XML.

Đã mở trang thật bằng Chromium headless. Ở 390 × 844, làm một mẻ từ khay nguyên liệu, tự thổi dáng thon, xoay, chốt, tải lại còn `air = 22` rồi sang Gốm. Ở 1366 × 768, giải mã QR ra đúng `https://ngvietkhang.github.io/Pottery/`, tăng công suất và chạm bọt trong bài mẫu, thoát về học sinh với bộ nhớ cục bộ vẫn trống. Không gặp lỗi JavaScript hay phản hồi HTTP lỗi trong hai lượt.

### Phase 2 · Trang đầu và chọn xưởng

Bắt đầu từ `f3c4f78` trên `origin/main`. Đã dựng bản cũ, mở nháp gốm v2, thêm củi, chỉnh gió, giữ nhiệt và đến bước soi. Đã đối chiếu hai tranh tham khảo, Bài 5 và ảnh trước/sau ở 320 × 568, 390 × 844, 1366 × 768. Bàn giao ảnh riêng, gồm cả nháp, danh sách, góc nhìn thứ hai, dự phòng và trình chiếu.

- **2A** · `app/shell.css` thống nhất thanh trên, tên xưởng, nút sổ, khay và thao tác chính theo lò Phase 1. Đã sửa tràn ở màn ngang 568 × 320, cho cuộn dọc khi phóng chữ và giữ cả nút thay cử chỉ ở cảnh cũ. Giữ thứ tự 01 Thủy tinh → 02 Gốm → 03 Xi măng → Góc xanh.
- **2B** · `app/sill.js` dựng bậu cửa sổ 3D với hai góc nhìn. Dùng chậu và nét vẽ từ `vessel.js`, ánh sáng, bóng tiếp xúc và bộ kết xuất dùng chung với lò từ `scene.js`. `models.js` chỉ thêm lọ theo `air` và bệ theo `pattern`. Cảnh vẽ lại khi đổi góc hoặc kích thước. Khi mất WebGL2 hay thiếu mô-đun, vẫn chọn được ba món trên hình 2D. Giữ nguyên các bước chế tác, ôn bài và xuất PNG.
- **2C** · Chạm vật hoặc dùng **Chọn xưởng** bằng phím. **Vào xưởng** đi thẳng tới 01. **Chơi tiếp** theo lần ghé gần nhất, ưu tiên nháp khi dữ liệu cũ chưa có hành trình. Mẫu không tính là thành phẩm. Khi làm lại, danh sách ghi **Đang làm · Giữ món cũ** và bậu giữ đúng món đã lưu tới lần chốt mới. Xóa cả hành trình cần xác nhận riêng.
- `workshops.js` đọc bốn khóa cũ cùng `entry.js`, giữ bài mẫu riêng và chỉ nạp mã từng xưởng khi vào. Giữ `#thuy-tinh`, `#gom`, `#xi-mang`, `#goc-xanh`. Đã thử giữ yêu cầu tải `glass.js` tới sau khi chuyển sang Gốm, kiểm tra màn đang mở và khóa hành trình vẫn ở Gốm rồi quay lại Thủy tinh.

#### Kiểm thử Phase 2

Dựng bằng `python3 build.py`, chạy `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist` và mở `/Pottery/`. Các lệnh dưới dùng thêm `--chromium /usr/bin/chromium` trên Linux Cloud, Chromium 156 headless.

| Lệnh | Kết quả |
|---|---|
| `python3 tests/sill.py` | Đạt chạm ba món, đổi góc, bàn phím, lùi, bốn hash, mở nháp cũ, dữ liệu hỏng, đổi lọ tròn sang thon và so ảnh trước/sau khi lưu. Thử mất ngữ cảnh, chặn WebGL2 và chặn Three.js. Tăng chữ 125–200% ở năm kích thước. |
| `python3 -u tests/play.py` | Đạt tám cỡ dọc, ngang và màn chiếu, chuột, phím, cảm ứng mô phỏng, hai ngón, ngắt chạm, đổi hướng, nháp v1/v2, bộ nhớ bị khóa, làm lại chậu, sổ tay, bài mẫu và xuất PNG. Cũng chạy đạt phần WebKit Linux của bộ này trước lần chỉnh cuối về chữ và điều hướng. |
| `python3 tests/kiln.py` | Đạt WebGL2, hai góc, khóa giữ nhiệt, khôi phục, tạm dừng, thiếu mô-đun và đường 2D. Một lượt chạy đồng thời nhiều bộ bị quá hạn khi kiểm tra giữ nhiệt sau khi mở danh sách xưởng. Chạy riêng lại đạt cả ba trường hợp, giữ nguyên bài thử. |
| `python3 -u tests/release.py` | ZIP dựng lại trùng từng byte, 320.470 byte, 56 tệp giải nén tổng 1.035.732 byte. Chặn mạng ngoài, chạy trọn bài dưới thư mục con, thử hết dung lượng, ẩn tab và bắt đầu lại. |
| Cùng lệnh với `--minutes 3` và `--minutes 6` | Đã diễn tập thời gian thực trong 179,92 và 359,90 giây. Bản dài qua nung và tới soi ở giây 195. Chỉ dùng tài nguyên cục bộ, không lỗi console. |
| `python3 tests/qr.py` | Giải mã QR đúng đường dẫn con trên tên miền mô phỏng. Bản cục bộ mặc định ẩn QR. |

#### Dung lượng và giới hạn Phase 2

`python3 tests/measure.py --chromium /usr/bin/chromium` đo các tệp được yêu cầu trong trình duyệt mới. Cột gzip là tổng ước tính nén từng tệp cục bộ, không tính tiêu đề HTTP hoặc thời gian mạng.

| Lượt tải | Tệp | Byte thô | Byte gzip |
|---|---:|---:|---:|
| Trang đầu trước khi sửa | 34 | 237.982 | 104.210 |
| Trang đầu 3D | 27 | 880.818 | 240.072 |
| Phần tải thêm khi vào 01 lần đầu từ bậu | 7 | 29.347 | 11.196 |
| Phần 3D tải thêm khi đi thẳng từ `#gom` tới lò | 5 | 737.725 | 187.069 |

Trang đầu dưới mức 1,5 MB sau nén. Chưa tải `glass.js`, `main.js`, `cement.js`, `kiln-scene.js` hoặc `art.js` ở bậu 3D. Sau vòng làm nóng và 10 lượt rời bậu, cả 75 hình học và 6 texture đã vẽ đều nhận lệnh giải phóng. Còn 3 canvas và 83 bộ lắng nghe. Lò cũng giải phóng 13 hình học và 6 texture. Chưa đo toàn bộ bộ nhớ GPU.

Kéo cọ đạt 58,8 lượt rAF/giây, p95 16,8 ms. Đổi mốc trình chiếu có trung vị 33,7 ms, p95 154,0 ms. Đo riêng lò bằng ANGLE Vulkan SwiftShader khi không chạy bộ khác, đổi gió đạt 26,9 lượt rAF/giây ở 390 × 844 và 17,7 ở 1366 × 768. Khoảng khung p95 tương ứng 116,7 và 166,6 ms. Xử lý đồng bộ tối đa 11,8 ms. Khi cùng chạy diễn tập, nhịp giảm còn 6,2 và 10,9 lượt/giây. Máy dựng bằng phần mềm chưa đạt mục tiêu 30 khung/giây ở lò. Số đo rAF không phải thời gian từ chạm đến hiển thị. Chưa thử trên điện thoại hay máy chiếu thật. Số học sinh dùng thử là 0.

#### Phát hành Phase 2

[GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51608422188) đã phát hành [bản `3ddaa9e`](https://github.com/NgVietKhang/Pottery/commit/3ddaa9e6896e71187df0b2bbba094ad2583c3da2) lên [trang học sinh](https://ngvietkhang.github.io/Pottery/). Đối chiếu 57 tệp với bản dựng có QR. 56 tệp trùng từng byte, `student.svg` trùng phần tử và thuộc tính. Trên Pages, Chromium đã mở bậu 3D, thấy QR trong trình chiếu, nung chậu mẫu tới bước soi và thoát mà không ghi vào bộ nhớ học sinh. Ở 390 × 844, DPR 2, đã chạm chậu vào `#gom`, lùi về bậu và nhấn Enter trên **Chơi tiếp** để trở về Gốm. Không gặp lỗi trang hoặc HTTP.

### Phase 1 · Lò gốm

Bắt đầu từ `1141b7c` trên `origin/main`. Đã dựng và chụp màn nung 2D trước khi sửa. Đối chiếu cùng nháp có nét sát biên, dấu sen, sóng, vệt tẩy và thành phẩm cũ. Xem ba ảnh tham khảo và đọc phần gốm trong Bài 5. Ảnh chụp trước/sau được bàn giao riêng, không đưa vào gói web.

- Chỉ thay bước `firing` giữa xem men và soi chậu. Chạm đống củi hoặc chọn **Thêm củi** một lần. Mở gió đến **Vừa**, đợi **Đủ nhiệt** và bấm **Giữ nhiệt**. Rời mức vừa khóa chốt ngay. Cảnh tua nhanh nung và nguội rồi trở lại kính lúp. Làm khô đất vẫn dùng hẹn giờ cũ. Không suy ra °C cho chậu chung.
- `app/kiln.js` giữ quy tắc độc lập với hình ảnh. `app/firing.js` nối điều khiển, đồng hồ, vòng vẽ và dự phòng. `silicate.pottery` v2 có thêm `kiln` chỉ khi nung, gồm `phase` và `air`. Mỗi mốc được kiểm tra khi đọc, tải lại bắt đầu từ đầu nhịp hợp lệ. Nháp cũ hay phần lò sai chỉ khởi tạo lại lò. Sổ tay, chọn xưởng, ẩn tab và tạm dừng giữ thời gian còn lại. Mẫu của giáo viên không ghi vào nháp. Chỉ thay thành phẩm khi lưu.
- `app/kiln-scene.js` dựng vòm gạch, buồng đốt, bệ kê, củi, tay gạt, lửa và ánh sáng bằng Three.js 0.180.0 cục bộ. `app/vessel.js` xoay biên dạng, dùng `scaleAt` và `replay` để chiếu màu vào mặt trước của hai dáng chậu. Không đổi dữ liệu 0–4000. Thiếu WebGL2, lỗi tải mô-đun hay mất ngữ cảnh chuyển sang SVG và Canvas với cùng mốc, nút và quy tắc.
- Đã sửa vòm che miệng chậu, canvas chặn nút đổi góc và hiện tượng tăng canvas rời sau mỗi lượt. Chỉ cập nhật vùng buồng đốt khi lửa ổn định, giảm độ phân giải khi vẽ chậm và dừng vẽ liên tục khi chưa nhóm lửa. Giữa các lượt dùng lại một bộ kết xuất với bộ đệm 1 × 1. Giải phóng tài nguyên từng cảnh khi rời.

#### Kiểm tra Phase 1

Dựng bằng `python3 build.py`, chạy `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`, mở `http://127.0.0.1:4173/Pottery/`. ZIP thường gồm 49 tệp, 1.006.997 byte trước nén, 308.763 byte ZIP. Dựng lại trùng từng byte. Chỉ gói có cờ URL học sinh mới có QR.

| Lệnh với `--chromium /usr/bin/chromium` | Kết quả |
|---|---|
| `python3 -u tests/play.py --webkit` | Hồi quy ba xưởng, sổ tay, trình chiếu, góc xanh và PNG 1080 × 1350 trên Chromium 156 và WebKit 26.5 headless. Có thử dữ liệu Phase 1–3 cũ, bộ nhớ bị chặn, chậu trơn, hai dáng, bàn phím, chuột, cảm ứng mô phỏng trên Chromium và tám kích thước. WebKit dùng thêm thư viện cục bộ trên Linux Cloud. |
| `python3 -u tests/kiln.py` | Xác nhận WebGL2, hai góc, chạm củi hai lần, gió trước củi, tăng quá rồi giảm, để yên quá hai giây, quay lại, khôi phục, mẫu riêng, mất ngữ cảnh, thiếu WebGL2 và chặn tệp Three.js. Thử tăng chữ 125–200% ở đường 2D. |
| `python3 -u tests/release.py` | Đối chiếu và giải nén ZIP dưới `/Pottery/`, chặn mạng ngoài, đi hết lượt học sinh. Đã sửa điều kiện chờ khóa hành trình để không đọc `.path` quá sớm. Kiểm tra đúng hai đường dẫn giấy phép. |
| Cùng lệnh với `--minutes 6` và `--minutes 3` | Diễn tập thời gian thực trong phiên, lần lượt 359,74 và 180,15 giây. Bản dài vào lò ở giây 178 và tới mốc soi ở giây 195. Bản ngắn chuyển từ đóng dấu tới soi trên mẫu. Không lỗi console, không tải ngoài. Sau diễn tập đã tối ưu bộ đệm và kiểm tra lại luồng trình chiếu bằng phím. |
| `python3 tests/qr.py` | Giải mã QR bằng phần mềm trên tên miền mô phỏng, giữ đường dẫn con và ẩn đúng lúc. |

Đã xem ảnh 320 × 568, 390 × 844 và 1366 × 768 khi chờ củi, chỉnh gió, đủ nhiệt và soi men. Ở góc chính diện thấy rõ nét sát biên. Màn rộng chia cảnh bên trái và thao tác bên phải. Chế độ trình chiếu vẫn có lời dẫn riêng.

#### Số đo và giới hạn

`python3 tests/measure.py --chromium /usr/bin/chromium` trên Linux Cloud, Chromium 156 headless, ANGLE Vulkan SwiftShader. Mở bài tải 34 tệp, 237.982 byte thô, ước tính gzip riêng từng tệp 104.210 byte. Bốn mô-đun 3D tải thêm 737.276 byte thô, gzip 186.511 byte. Chưa vào xem men thì chưa tải Three.js. Khi kéo cọ đạt 55,8 lượt gọi lại khung hình mỗi giây, p95 16,8 ms.

| Đổi gió 8 lần, DPR 1 | Số lượt rAF/giây | Khoảng khung p95 | Xử lý đồng bộ lâu nhất |
|---|---:|---:|---:|
| 390 × 844 | 28,0 | 118,4 ms | 5,0 ms |
| 1366 × 768 | 22,6 | 133,2 ms | 4,3 ms |

Sau khởi động và sau 5, 10 lượt, mỗi lần ra khỏi lò còn 3 canvas trong trang, 4.146 nút DOM và 139 bộ lắng nghe. Cả 13 đối tượng hình học và 6 texture đã vẽ đều nhận lệnh giải phóng. JS heap sau thu gom lần lượt là 5.112.400, 5.246.708 và 5.321.656 byte. Chưa đo toàn bộ bộ nhớ GPU.

Máy dựng hình bằng phần mềm chưa đạt mục tiêu 30 khung/giây khi đổi gió. Số đo rAF và thời gian xử lý sự kiện không đo trực tiếp thời gian đến lúc điểm ảnh hiện trên màn hình. Chưa thử điện thoại hoặc máy chiếu thật, chưa thử với học sinh mới (0 người). Cần xác nhận tốc độ, khả năng tự tìm nút và nhận ra chậu trên thiết bị lớp học trước khi nhân rộng. Phase 2 chỉ làm trang đầu, chọn xưởng và khung điều hướng theo mục 2A–2C.

#### Phát hành Phase 1

[GitHub Actions](https://github.com/NgVietKhang/Pottery/actions/runs/51578086906) đã phát hành [bản `0580f75`](https://github.com/NgVietKhang/Pottery/commit/0580f75fc2b1af47b9bafd6f3dcea3beca9eb18a) lên [trang học sinh](https://ngvietkhang.github.io/Pottery/). Đã tải được cả 50 tệp. So với bản có QR dựng cục bộ, 49 tệp trùng từng byte, `student.svg` có cùng phần tử và thuộc tính. Chromium 1366 × 768 mở trình chiếu trên trang công khai, thấy QR, vào lò 3D từ mốc 2:50, thêm củi, tăng gió, giữ nhiệt và soi men. Lượt mẫu không ghi vào localStorage. Không gặp lỗi trang hoặc lỗi HTTP.

### Ghi nhận trước khi triển khai 3D

- Chuẩn đối chiếu tại `baaad16` trên main. Đã chạy `python3 build.py` và mở bản dựng qua HTTP dưới `/Pottery/` bằng Chromium headless. Đã xem trang đầu, nguyên liệu, vẽ, xem men, nung, soi và phối liệu xi măng ở 390 × 844, thêm lò ở 1366 × 768. Đã thử từ nháp có nét và dấu qua tráng men, nung và soi. Chưa có thử nghiệm thiết bị thật cho lộ trình mới.
- Hiện trạng của bản 2D là nút “Bỏ qua” và bộ hẹn giờ 2 giây. Các bài thử và lịch diễn tập còn phụ thuộc vào bước tự động này. Phase 1 sẽ thay bằng lò 3D có thêm củi, cửa gió, giữ nhiệt, tua nhanh nung và nguội. Chưa thay mã chạy, bài kiểm thử hay cấu hình phát hành trong phiên lập kế hoạch.
- Đã thử đường tắt **Trình chiếu → 2:50 · Tráng men và nung → Phủ tự động → Nung chậu** ở 1366 × 768. Sau khi tự chuyển sang soi, localStorage của phiên trình duyệt sạch vẫn trống.
- Kiểm tra nền bằng `python3 -u tests/release.py --chromium /usr/bin/chromium` trên Chromium 156 headless. 41 tệp ZIP trùng build. Hai lượt nguyên bản dừng ở `conditions()` dòng 159 vì `JSON.parse` nhận `undefined` trước khi khóa hành trình xuất hiện. Chạy chẩn đoán bằng cách chỉ thay điều kiện chờ trong bộ nhớ thành `JSON.parse(localStorage.getItem('silicate.journey'))?.path===s` thì lượt học sinh, khôi phục và PNG đi hết, không có lỗi console. Chưa sửa test trong Git. Đưa việc này vào Phase 1.

## Bản 2D đã phát hành

**Đã hoàn tất 7 phase.** [Hướng dẫn chạy và đứng lớp](../README.md) · [Kết quả cuối](#phase-7). [Bản học sinh trên GitHub Pages](https://ngvietkhang.github.io/Pottery/) đã hoạt động. Màn mở bài trình chiếu có QR. Giữ ZIP để chạy cục bộ khi mất mạng.

| Phase | Phạm vi | Trạng thái |
|---|---|---|
| 0 | Kế hoạch, hướng dẫn, nguồn, prompt | Đã soạn |
| 1 | Chậu vẽ được trên điện thoại | Đã xong, thử cảm ứng mô phỏng |
| 2 | Hoàn thiện quy trình gốm | Đã xong, thử cảm ứng mô phỏng |
| 3 | Nấu và thổi lọ thủy tinh | Đã xong, thử cảm ứng mô phỏng |
| 4 | Sản xuất xi măng và đúc bệ | Đã xong, thử cảm ứng mô phỏng |
| 5 | Hành trình chung, góc xanh, ôn bài và xuất ảnh | Đã xong, thử cảm ứng mô phỏng |
| 6 | Sổ tay và chế độ thuyết trình | Đã xong, thử máy chiếu mô phỏng |
| 7 | Kiểm thử, tối ưu, bàn giao | Đã xong, gói tĩnh đã thử |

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

### Phase 7

Bắt đầu từ `fca2077` trên `origin/main`. Đã đọc lại [Bài 5](reference/Bai-5.txt) và xem hai tranh gốc ở 1536 × 1024. Đối chiếu sáu cảnh thật ở 390 × 844 trước và sau sửa, xem thêm bản nhỏ và màn chiếu. Toàn bộ cảnh và điều khiển vẫn dựng bằng code.

- **Thủy tinh, gốm và góc xanh** — Tăng tương phản số đo hơi trên khăn, bổ sung phản sáng theo dáng lọ, mặt nước, hoa, gân lá và bóng gốc cây. Giữ mặt nạ, tọa độ nét, dấu và tẩy dùng chung. Chậu bắt đầu trơn, họa tiết do người chơi đặt. Khay có công cụ sửa và nút thay cho giữ.
- **Xi măng** — Đất sét thành khối đỏ có nếp, tách khỏi đá vôi góc cạnh. Viên clinker có mặt sần, kích thước và hướng khác nhau. Thêm vệt sáng cạnh xô sỏi. Giữ câu hỏi và cả hai lựa chọn để học sinh thử sai.
- **Lỗi đã sửa** — Khi tăng chữ, nút sổ tay và nhãn khay có thể tràn ở 320 px. Bố cục hẹp cho xuống dòng và cuộn dọc. Dừng hoạt cảnh và đồng hồ khi trang báo ẩn, giữ trạng thái tạm dừng thủ công. Xử lý trình duyệt từ chối Web Audio. Giảm lần đặt lại Canvas trùng kích thước, bỏ tham chiếu đến lọ cũ và chỉ ghi đồng hồ khi chuyển giây.
- **Nội dung** — Ba phản ứng trùng nguồn, phản ứng K₂CO₃ chỉ ở mục có nguyên liệu đó. Tách 75% SiO₂ trong thủy tinh thường khỏi phối liệu. Nung phối liệu 1.500–1.800 °C, hạ còn khoảng 700–1.200 °C. Thủy tinh không có nhiệt độ nóng chảy xác định. Mức khoảng 1.200 °C chỉ dùng cho ví dụ sứ Bát Tràng. Men nằm trên hình vẽ ở chậu này. Tỉ lệ 80/20 gần đúng dành cho nguyên liệu thô, lò quay khoảng 1.450 °C tạo clinker. Làm nguội, nghiền với thạch cao rồi mới đóng bao. Phân biệt vữa và bê tông, ghi rõ tua nhanh đóng rắn.

#### Kiểm thử bản phát hành

Dùng Linux Cloud, Playwright 1.62.0, Chromium 156.0.8078.79 và WebKit 26.5 headless. Đã bổ sung thư viện WebKit cục bộ cho phiên Cloud. Chạy `python3 build.py` và `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 python3 -u tests/play.py --chromium /usr/bin/chromium --webkit`. Bộ hồi quy đạt trên cả hai trình duyệt.

| Phạm vi | Kết quả |
|---|---|
| Bố cục | Đạt kiểm tra tràn trang và vùng bấm ở 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 844 × 390, 1366 × 768, 1920 × 1080. Thử thêm chữ 125%, 150%, 200% trên Chromium 320 × 568 tại trang đầu, đầu ba xưởng và góc xanh. |
| Thao tác | Chuột, bàn phím, giảm chuyển động, giữ và thả ngoài nút, hai dáng chậu, hai mức hơi, nét sát biên, nhấn đúp, sổ tay và dừng giữa hoạt cảnh đạt. Chromium thử thêm chạm hai ngón, hủy chạm, mất capture, đổi tab mất tiêu điểm, xoay dọc/ngang ở DPR 3. |
| Phiên | Thử dữ liệu trống, nháp Phase 1–3, dữ liệu hỏng, khóa ghi và hết dung lượng. Dùng các bản `45deb91`, `238a518`, `fca2077` tạo phiên Phase 4–6 từ cùng cặp lọ, chậu. Mở lại cùng nguồn trên bản mới giữ nguyên từng khóa cũ. PNG với cùng tên trùng từng byte ở cả ba lần phục hồi. Thử làm lại từng món và thoát bài mẫu về đúng nháp. |
| PNG | Tải và giải mã PNG 1080 × 1350, so điểm đục với Canvas. Mở ảnh kiểm tra trực tiếp dấu tiếng Việt, tên dài, ký tự đặc biệt, vị trí nét, tẩy và dáng lọ. Thử cả tên trống và xem ảnh khi chặn lưu trữ. |
| Âm thanh và tab | Chromium xác nhận AudioContext chạy sau bật, đóng khi tắt hoặc mở sổ. Giả lập lỗi khởi tạo vẫn thao tác được. Mất tiêu điểm thật trong trình duyệt headless không luôn đặt `document.hidden`, nên thử riêng bằng sự kiện ẩn mô phỏng khi đóng rắn và khi đã tạm dừng. |

#### Diễn tập và dự phòng

- Chạy `python3 -u tests/release.py --chromium /usr/bin/chromium` cho học sinh, rồi thử với `--minutes 6` và `--minutes 3` trên bản ZIP. Giải nén trong thư mục tạm, phục vụ dưới `/Pottery/`, chặn yêu cầu ngoài máy chủ thử. Hành trình học sinh từ trang trống qua cả ba xưởng, tải lại và xuất ảnh đạt. Không ghi nhận yêu cầu ngoài, lỗi HTTP, lỗi trang hoặc lỗi console trong các lượt đạt.
- Diễn tập Playwright theo thời gian thực, có khoảng chờ nói. Bản 1920 × 1080 đi 16 mốc trong 360,36 giây. Bản 1366 × 768 đi 6 mốc trong 180,15 giây. Đã thổi lọ, in sen, soi lớp men, thử thêm nước rồi sỏi, trả lời ba câu, tải PNG và trở về bài học sinh. Một lượt ngắn lỡ thời điểm kiểm tra đúng giây 3:00. Đã sửa phép thử để theo dõi đồng hồ ngay sau khi tải ảnh, chạy lại đạt. Cả hai lộ trình cũng đã thử bằng phím trên cả hai kích thước.
- Thử riêng thư mục giải nén bằng `python3 -m http.server 4173 --bind 127.0.0.1 --directory Pottery` tại thư mục cha. Mở `http://127.0.0.1:4173/` trong Chromium chặn DNS ngoài, thử tải lại, trình chiếu, lưu ảnh và khôi phục nháp. Đây là mô phỏng mất Internet từ trình duyệt. Không thêm cache ngoại tuyến.
- Gói `dist/Pottery.zip` có 41 tệp, 253.732 byte thô, 114.557 byte ZIP, SHA-256 `8bbd5fdec668e8a9ae701b7902fa0dc842981f22093136110a9ca5e366ca1356`. Dựng lại trùng từng byte. Chỉ gồm mã chạy, SVG tự dựng, hai phần Nunito 900 và giấy phép OFL. Gói không kèm PNG, tài liệu dự án, bộ thử hoặc thư viện cài đặt. ZIP nằm ngoài Git.
- `python3 tests/qr.py --chromium /usr/bin/chromium` đạt với tên miền giả lập và giải mã bằng phần mềm. Không có nơi công khai đã được phép và xác minh. Gói mặc định không chứa QR. Không bật hosting hoặc thay đổi quyền repo.

#### Hiệu năng và giới hạn

Chạy `python3 tests/measure.py --chromium /usr/bin/chromium` lần lượt trên bản dựng lại từ `fca2077` và bản giao, cùng máy Cloud Linux. Đo 180 lần di chuột trên nháp Phase 2 ở 390 × 844, DPR 3, Canvas 780 × 780. Sau đó đổi sang 1366 × 768, giữ DPR 3, khởi động một vòng rồi đo 40 lần chuyển qua thổi lọ, vẽ, phối nguyên liệu và góc xanh. Tính từ lúc chọn mốc đến khung kế sau khi cảnh có thể dùng, có chờ nút xuất ảnh. Đọc heap JavaScript sau thu gom rác bằng CDP.

| Chỉ số | Trước | Bản giao |
|---|---:|---:|
| Mở bài, 31 tệp, byte thô | 217.158 | 222.553 |
| Ước tính nén gzip riêng từng tệp, byte | 96.713 | 98.499 |
| Nhịp requestAnimationFrame khi vẽ, lượt/giây | 58,8 | 60,0 |
| Khoảng khung p95, ms | 16,8 | 16,8 |
| Đổi cảnh, trung vị / p95, ms | 47,9 / 186,1 | 38,8 / 137,4 |
| JS heap sau 0 / 5 / 10 vòng, byte | 2.618.992 / 2.700.868 / 2.735.412 | 2.619.620 / 2.704.180 / 2.739.764 |

Bản giao tăng khoảng 120 KB heap sau 10 vòng. Có 5.340–5.341 nút DOM và 139 bộ lắng nghe sự kiện ở ba lần lấy mẫu. Gói vẫn dưới ngân sách 1,5 MB. Đây là một cặp lượt đo, có dao động theo tải máy. Nhịp gọi lại không đo trực tiếp số khung hiển thị trên điện thoại. Heap không bao gồm toàn bộ RAM hay GPU. Chưa kết luận về phiên kéo dài nhiều giờ.

Chưa thử điện thoại, bút, loa, máy chiếu, camera quét QR, menu nhấn giữ của hệ điều hành hoặc buổi nói với lớp thật. Chưa có ảnh SGK để đối chiếu từng dòng. Nếu trình duyệt từ chối lưu, thay đổi mới chỉ còn trong tab. [README](../README.md) có hướng dẫn chạy, lộ trình nói và kiểm thử lại. Đây là phase cuối.


## Phát hành trên GitHub Pages

Theo yêu cầu công khai web, đã thêm [quy trình phát hành](../.github/workflows/pages.yml) và kiểm tra đường dẫn học sinh trong Chromium trước khi bật QR. [Lần phát hành có QR](https://github.com/NgVietKhang/Pottery/actions/runs/51560409315) dùng bản 88af6b0.

- Đã chạy `python3 build.py`, `python3 tests/release.py --chromium /usr/bin/chromium` và `python3 tests/qr.py --chromium /usr/bin/chromium`. Gói mặc định qua kiểm thử hành trình và xuất ảnh. Ca QR giả lập đạt.
- Chạy `python3 build.py --verified-student-url https://ngvietkhang.github.io/Pottery/` và đối chiếu bản công khai. Cả 42 tệp tải được, 41 tệp trùng từng byte. SVG của mã QR khác khoảng trắng khi ghi XML, cùng hình và thuộc tính.
- Trên trang công khai, Chromium mô phỏng 390 × 844 vào được xưởng thủy tinh và chọn được nguyên liệu. Ở 1366 × 768, mã QR đọc từ ảnh chụp màn trình chiếu dẫn đúng về trang học sinh.
- Từ một máy, gửi đồng thời 40 yêu cầu GET đến trang chủ. Cả 40 trả HTTP 200 và đúng HTML. Chưa thử 40 thiết bị tải toàn bộ tài nguyên cùng lúc trên Wi-Fi lớp học.
