# MMH Report Hub — quy tắc làm việc cho Claude

Ứng dụng một file: `index.html` (GitHub Pages từ nhánh `main` → https://manimedicalhanoi.github.io/MMH-Report/).
Người dùng là nhân sự MANI Medical Hanoi — **trả lời và viết nội dung bằng tiếng Việt**.

## Quyền đã được chủ repo cho phép
- Khi người dùng bảo sửa / gộp: **chủ động** commit → tạo PR → **squash merge vào `main`**, không cần hỏi lại.
- Repo để public là chấp nhận được (chủ repo đã xác nhận).

## BẮT BUỘC sau MỖI lần thay đổi tính năng / sửa lỗi (người dùng nhìn thấy được)
Làm trong cùng PR với thay đổi code:

1. **Tăng số phiên bản** trên badge cạnh chữ "MMH Report" trong `index.html`
   (tìm `id="ver-badge"`, ví dụ `v15.2` → `v15.3`) và tham số cache `updates/notes.js?v=15.3`.
2. **Thêm thông báo** vào ĐẦU mảng `window.MMH_UPDATES` trong `updates/notes.js`:
   - `id` duy nhất dạng `YYYY-MM-DD-vX.Y` (không đổi sau khi phát hành), `version`, `date` = ngày phát hành,
   - `title`, `summary` ngắn gọn, dễ hiểu cho người không rành kỹ thuật,
   - `items`: mỗi thay đổi 1 mục `{type:"new"|"imp"|"fix", icon, title, text, img}` — viết theo kiểu
     *bấm vào đâu → làm gì → kết quả*, tối đa 2–3 câu.
   - App tự hiện thông báo khi đăng nhập trong **7 ngày** kể từ `date`; người dùng tick "Không hiển thị lại" để ẩn;
     bấm badge phiên bản để xem lại toàn bộ lịch sử.
3. **Ảnh minh hoạ thật** (chụp từ chính app, dữ liệu giả lập) lưu ở `updates/vX.Y/*.jpg`:
   - Thêm cảnh mới vào `tools/guide/cap.js` (đối tượng `S`), mock backend trong `tools/guide/mock.js`.
   - Chạy: `NODE_PATH=$(npm root -g) node tools/guide/cap.js <tên cảnh>` → ảnh ở `tools/guide/shots/`.
   - Đánh số chú thích màu cam: khai báo `marks:[[selector, số, 'tl'|'tr', khung?]]` trong `shot()`.
   - Xuất ảnh cho thông báo: dựng slide/khung trong `tools/guide/build.js` rồi
     `node tools/guide/noteimg.js updates/vX.Y` (sửa danh sách `PICK`), hoặc cắt thẳng từ ảnh chụp:
     `node tools/guide/shot2jpg.js <tên cảnh> updates/vX.Y/<tên>.jpg [x y w h] [rộng]`.
   - JPEG chất lượng ~82, rộng ≤ 1300px; mỗi ảnh nên < 200 KB.
4. **Tính năng lớn** (nhiều bước thao tác): làm thêm file PDF hướng dẫn ngang 16:9 ở `docs/HDSD_<tên>_vX.Y.pdf`
   (theo mẫu `tools/guide/build.js` + `deck.css`: ảnh thật, số chú thích, hyperlink tới các file nguồn) và đặt
   `guide:"docs/…pdf"` trong thông báo. Quy trình: `cap.js` (mọi cảnh) → `tojpg.js` → `build.js` → `PDF=1 node render.js`
   → copy `tools/guide/out.pdf` vào `docs/`. Gửi file PDF cho người dùng để họ lưu thêm vào thư mục HDSD trên Drive:
   https://drive.google.com/drive/folders/1qrY9IGdSRSOUZnIkJSvjLaEXYJceBfY6
5. **Bài hướng dẫn (tour)**: chức năng mới / đổi giao diện ⇒ sửa hoặc thêm bài trong `tour/tours.js` (tăng `v`, đặt `d` = ngày sửa) và chạy
   `NODE_PATH=$(npm root -g) node tools/tour_check.js` — phải ra "Tất cả bài hướng dẫn đều khớp" (CRM: chạy thêm `--thai`).
6. Kiểm thử bằng Playwright (Chromium có sẵn, `page.route(/script\.google\.com/)` để giả lập backend) trước khi push;
   kiểm tra cú pháp các khối `<script>` bằng `node --check`.

Sửa nhỏ không ảnh hưởng người dùng (refactor, comment) thì không cần thông báo.

## Phong cách giao diện (người dùng yêu cầu: đơn giản, nhã nhặn)
- Font **Aptos** cho mọi chữ, kể cả thông báo / hộp thoại.
- Bảng màu brand MMH dịu: navy `#003047` (tiêu đề), blue `#3A5CAA` (nút chính), xanh nhạt `#CFE2F3` / `#F0F7FF`,
  xám viền `#E6EAEF`. Màu theo loại lịch (`KIND` trong MMH Calendar): vạch đậm + nền tô nhẹ ~13% — không quá nhạt
  (người dùng đã phản hồi v15.3 quá nhạt, khó nhìn) và không tô đặc.
- Tránh nền đậm, gradient, viền sọc, bóng đổ nặng, emoji màu dày đặc. Thông báo = thẻ trắng, viền mảnh.
- Lớp CSS chung ở `<style id="calm-css">` + `<style id="calm2-css">` cuối `index.html` — giao diện mới nên tuân theo các token ở đó.
- **Chủ đề màu (v15.7)**: `<style id="theme-css">` trong `<head>` định nghĩa 10 tông qua `html[data-theme=…]` (mặc định `mmh`, lưu
  `localStorage.mmh_theme`, nút `#th-btn` → `THEME.open()`). CSS mới **không viết cứng màu brand** mà dùng biến:
  `--t-pri` (nút chính), `--t-pri2` (hover), `--t-ink` (tiêu đề), `--t-soft` / `--t-line` (nền / viền xanh nhạt), `--t-bg`,
  `--mmh-blue`, `--mmh-navy`, `--lb1..3`, `--pale`, `--gray`. Màu `KIND` của lịch và màu trạng thái giữ cố định.
- **Thanh trên cùng (v16.6)**: 1 dòng thấp (logo · MMH Calendar · Tìm nhanh · nhóm `#tb-tools`: Thông báo cập nhật, Việc đã giao,
  Màu giao diện `#th-btn`, VN/EN `#lang-switch` · chip người dùng). Menu người dùng `UM` (`#um-pop`) chỉ còn tài khoản, Phân quyền người dùng,
  Đăng xuất (người dùng yêu cầu đưa các nút ra ngoài, trừ Phân quyền). Nút mới cho thanh trên cùng: thêm vào `#tb-tools`, giữ gọn. Nút "Đồng bộ Sales tasks" đã bỏ (backend tự đồng bộ 10 phút/lần; `#vs-btn` cất trong `#um-hidden`).
  Phần tử nằm ngoài màn hình khi đóng (ngăn kéo, bảng tin) chỉ đổ bóng khi mở (`.show` / không `.collapsed`).
- Thứ tự popup khi đăng nhập: Thông báo cập nhật (`UPD`) → Nhắc hạn chứng từ (`DL`) → Việc mới được giao (`ASG`) → Thư nhắc việc (`NT`);
  popup mới phải xếp hàng tương tự (cờ `pending` + bọc `NT.open`).

## Ghi chú kỹ thuật
- Các bản vá xếp lớp bằng `window.fn = …` trong các khối `<script>` thêm ở cuối file — giữ phong cách này.
- Backend: Google Apps Script (JSONP cho đọc, POST `URLSearchParams{action,payload}` cho ghi).
  Training Hub (`TRAINING_HUB_API`), Business Trip (backend Report Hub `GAS_URLS`), MMH Calendar Feed trong 2 file MKT.
- **Code `.gs` của cả 7 backend** nằm ở kho riêng tư **`ManiMedicalHanoi/mmh-backend`** (từ 06/10/2026): gắn vào phiên bằng
  `add_repo` (push), sửa `backends/<key>/*.gs` → PR → gộp ⇒ GitHub Actions tự deploy đúng deployment cũ (URL không đổi, gọi thử,
  lỗi tự quay lại). **Không** gửi file `.gs` cho người dùng dán / Deploy tay. Gộp backend trước, đợi Deploy xanh, rồi mới gộp
  app. Đọc `CLAUDE.md` + `TODO.md` của kho đó trước khi sửa (còn điểm chờ người dùng quyết định trước lần deploy đầu);
  quy trình đầy đủ: `skills/gh-webapp-upgrader/references/backend-deploy.md`.
  Training Hub dùng chung với repo `Training-Hub` (`rhAssign*`, sheet `RH_Assign` trong file Training Master) ⇒ giữ tương thích.
- MMH Calendar Feed (v3.2) có ghi dữ liệu: `mmhOptions` (đọc Data validation) và `mmhWrite` (update/add/delete) — không ghi cột
  có công thức, xác nhận đúng dòng bằng `check`. Web app giới hạn trong domain ⇒ gọi bằng JSONP (GET), giữ URL < ~7500 ký tự.
- Bộ dựng PDF: hàm chung ở `tools/guide/deckkit.js`; mỗi bản hướng dẫn 1 file nội dung (`build.js` = v15.2, `build155.js` = v15.5).
  Mock đăng nhập người khác: `newPage(b,{pic:'Minh Trang'})`; giả lập ngày: `{time:'2026-10-15T09:00:00+07:00'}`.
- **Thao tác lạc quan (v15.7)**: thêm / xoá Key task, Sub-task hiện ngay; `RT_LEDGER` ghi nhớ thao tác 3 phút để dữ liệu cũ từ
  backend (đang đồng bộ) không làm thẻ hiện lại / biến mất. Sửa dữ liệu MKT (`MK`) làm ngay trong khung chi tiết `#mc-dr`
  (không modal, không loading): cập nhật cục bộ trước, lỗi thì trả lại dữ liệu cũ. Mock có `lag`, `staleMs`, `failWrite` để test.
- **Hàng đợi ghi `OUTBOX` (v15.8)**: `apiPost` của mọi lệnh ghi (danh sách `POL`) đi qua hàng đợi lưu ở `localStorage.mmh_outbox_v1`:
  gắn URL backend lúc bấm, chạy tuần tự từng backend, đổi số tạm `tmp-…` sang số thật (`__tmp` trong body), thử lại khi lỗi mạng/bận
  (cùng `rid`), phản hồi không chắc ⇒ đọc lại `weekly` để xác minh trước khi gửi lại, lỗi thật ⇒ chip đỏ + bảng Thử lại / Bỏ.
  Thao tác ghi mới: cập nhật giao diện trước, gọi `apiPost`, KHÔNG chờ `_noWait` / không hiện màn hình chờ. Mock: `flaky:{action:['drop'|'lost'|'busy']}`.
- **Sổ tay tính năng** `skills/gh-webapp-upgrader/references/feature-catalog.md`: toàn bộ tính năng / cơ chế của Report Hub, CRM, Product Data,
  Sổ theo dõi học sinh + bảng tra "muốn X chép từ đâu" + checklist app mới. Phát hành tính năng mới đáng dùng lại ⇒ bổ sung vào đây.
- **Skill dùng chung** `skills/gh-webapp-upgrader/` (đóng gói: `skills/dist/gh-webapp-upgrader.skill`): quy trình + mẫu (outbox, theme, thông báo,
  mock, PDF, backend qua kho trung tâm `references/backend-deploy.md` + `assets/backend-repo/`) rút ra từ repo này cho mọi webapp
  GitHub khác. Sửa skill ⇒ chạy `scripts/selftest_outbox.js` + `assets/backend-repo/tools/selftest.mjs`, đóng gói lại, nhắc người
  dùng tải lại file `.skill` lên phần Skills của Claude. Bộ công cụ trong `assets/backend-repo/` phải giữ giống `mmh-backend`.
- **Đăng nhập email + mã 6 số (v16.0, `AUTH`)**: Training Hub `rhAuthStart` / `rhAuthVerify` / `rhAuthMe` (file `RH_Auth.gs` ở
  mmh-backend), danh sách người dùng sheet **`RH_Users`** (Training Master; Admin: Giang), khoá ký phiên sheet ẩn `RH_Secret`.
  Phiên lưu `localStorage.mmh_tk`; app tự gắn `tk=` vào URL của MỌI lệnh gọi `script.google.com` (bắt ở `<script>.src` và `fetch`)
  ⇒ tính năng mới không cần gắn tay. Có phiên ⇒ danh tính (`mmh_pic`) lấy từ phiên. Giai đoạn 1: vẫn có link "chọn tên như trước"
  đến `AUTH.GRACE`; giai đoạn 2 (TODO mmh-backend) backend bắt buộc `tk`. Không đưa email nhân sự vào repo công khai này.
  Mock: mã đúng `123456`, `newPage(b,{nopic:true,gate:true})` dừng ở màn đăng nhập, `{tk:'mmh.product'}` có sẵn phiên,
  `{revoked:true}` phiên bị thu hồi; `M.TKS` ghi tham số `tk` của mọi lệnh gọi. HDSD: `build160.js`.
- **Tìm nhanh `QS` (v16.1, Ctrl/⌘ + K, nút `#qs-btn`)**: tìm việc 3 phòng ban (`S._allKeys` + `SRC_CACHE` / `LS_BOOT`) và `MC.ev`
  (sự kiện, bài đăng, công tác, đào tạo), bỏ dấu, PIC chỉ thấy việc của mình. Thêm lệnh nhanh mới: đẩy vào `window.QS_EXTRA_CMDS`
  (`{ic,title,hay,run}` hoặc hàm trả về đối tượng đó / null).
- **Phân quyền `ADM` / `PERM` (v16.2)**: trang quản trị (menu tên ▸ Phân quyền người dùng) đọc / ghi `RH_Users` qua Training Hub
  `rhAdminList` / `rhAdminSave` / `rhAdminKick`. `PERM.def(u)` = quyền mặc định theo vai trò (giữ logic cũ); `Perms` chỉ lưu phần khác mặc định;
  `PERM.ov(k,m)` áp cho người đăng nhập email qua các hàm bọc `canAssign`, `trnCanCreate`, `MK.can`, `buildTabs`/`switchTab` (báo cáo),
  `tripProposeOpen`, `buildSourceTabs`/`switchSource` (Management). Chức năng mới cần phân quyền: thêm vào `PERM.FEAT` + `def` + hàm bọc,
  và thêm khoá vào `RH_PERM_KEYS` (Training Hub). Mock: `{tk:'mmh.product'}` = Admin; `M.ADMU()` danh sách giả lập.
- **Việc được giao (Training Hub v3.14 `RH_Assign.gs`, sheet `RH_Assign`)**: `rhAssignList` (items/mine/byMe) / `Add` (`via` own|system, chống trùng
  `rid`) / `Seen` / `Done` (email người giao 1 lần) / `Reply`; `rhDirectory` (email theo PIC, cần phiên email). App v16.3 (`AT`): khung Soạn email có
  hàng **Gửi từ** (Outlook deeplink cho @mani.inc, Gmail `view=cm` cho @manimedicalhanoi.com, mailto, hoặc hệ thống `rhxCall mailSend`);
  tiêu đề kèm mã `[#A…]`; danh sách theo dõi + trao đổi (bấm nhãn `.asg-flag`). Đọc email trả lời thật CHƯA làm (cần quyền Gmail đọc ⇒ chủ
  script cấp quyền lại, web app gián đoạn) — hỏi người dùng trước. HDSD v16.1–16.3: `build163.js`.
- `script.google.com` bị chặn trong môi trường Claude: không gọi thật được, luôn dùng mock để test.
- **Đọc Apps Script không kèm cookie (v16.7)**: trong module `AUTH`, bọc `<script>.src` ⇒ URL `script.google.com/macros/s/…` có `callback=`
  được đọc bằng `fetch(credentials:"omit")` rồi chạy đúng callback; hỏng 2 lần liền (web app chỉ cho domain, link `/a/macros/`) ⇒ dùng thẻ `<script>`
  như cũ. Sửa lỗi Chrome đăng nhập Gmail khác / nhiều tài khoản ⇒ không gửi được mã đăng nhập. Test: mock trả 404 cho `resourceType()==='script'`.
- **Nhắc hạn KPI (`#kpn`, khối KPI)**: từ v19.1 theo MMHSOP_009 — **ngày 05** (KPI tháng trước) và ngày 05 tháng đầu quý (KPI quý trước), xem mục v19.1 (`KPI_NOTICE`).
  (Cũ: 16:00 ngày 02 / 17:00 ngày 09.) CRM dùng cùng luật (+ popup hạn chứng từ `DL` chép từ đây). Cảnh chụp: `cap.js v168kpn`.
- **KPI (v16.9, dùng chung CRM)**: màu % theo mã màu file KPI (sheet 6): `tone()` < 90% `low` (xám) · 90–<100% `mid` (xanh) · 100–120% `ok` (vàng) · > 120% `top` (xanh lá).
  Hàng `.kp-who` chọn người + người đang xem nổi bật trên biểu đồ so sánh. Actual trống ⇒ `pendTag` ("Chưa chốt", tháng đã chốt lấy từ `sync[]` của rhKpi).
  `window.kpiShort` / `window.KPI_GROUPS` = tên KPI tiếng Việt — giao diện KPI mới phải dùng, không hiện tên tiếng Anh dài.
- **Total KPI (`KT`, v16.9)**: backend kpi `rhKpiTotal` (RH_KpiView v1.3: sheet 1 Objective & Strategy, 3 Detail KPI, 4 Rule, 6 Member Summarize), chỉ
  Admin / Director / HOD (`rhKpi` trả `total:true`). Màn gọn 3 tab (Tổng quan · KPI công ty · Thành viên) + Cách tính KPI; tên mục tiêu VN ở `OBJ`, tên KPI thiếu ở `NM`.
  Người dùng yêu cầu: gọn, không diễn giải dài. Ảnh phát hành phải dùng số giả (không đưa số KPI / ngân sách thật vào repo công khai).
- **Quyền xem lịch (`VIS`, v16.9, dùng chung CRM)**: dữ liệu `rhSessions` lọc ngay khi về (bọc callback trong setter `<script>.src`) ⇒ buổi đào tạo chỉ trainer +
  người được mời (`people`) thấy; MMH Calendar lọc ở `MC.ev` (getter), Lịch làm việc ở `c10Items`. Chuyến công tác người khác luôn ẩn, quản lý bật bằng
  `VIS.chip()` (localStorage `mmh_trip_all`).
- **Email thông báo cập nhật `UPM` (v17.0, dùng chung CRM v30.3)**: Thông báo cập nhật ▸ "Gửi email cập nhật" (chỉ Admin).
  Email tiếng Anh dạng thư thường kiểu Outlook (KHÔNG làm bản tin HTML cầu kỳ — người dùng yêu cầu): Dear All · lời mở đầu · Link · Version ·
  WHAT'S NEW đánh số, ảnh nhúng `cid:` · USER GUIDE · chữ ký · dòng "automated email, do not reply". Nội dung lấy từ trường **`en`** của
  mỗi mục `MMH_UPDATES` (`en:{title, items:[{title,text}]}` — **số mục phải bằng `items` tiếng Việt**, ảnh lấy theo thứ tự) ⇒ mục mới
  luôn kèm `en`. Gửi qua Training Hub `rhUpdMail` (`RH_UpdMail.gs`; người nhận: mọi `RH_Users` đang hoạt động). Cấu hình `window.UPM_CFG`
  (pdf = HDSD đầy đủ `docs/HDSD_Report_Hub_vX.Y.pdf`). HDSD đầy đủ = deck mới nhất (`build170.js`) ghép với các HDSD cũ bằng pypdf.
  Khung xem trước là iframe sandbox ⇒ test ảnh qua HTTP (`python3 -m http.server`), `file://` không hiện ảnh.
- **Email cập nhật v2 (v17.1)**: mỗi email chỉ 1 bản cập nhật (chọn radio); Report Hub `UPM_CFG.lang:"vi"` ⇒ email, HDSD và HD cập nhật bằng **tiếng Việt**
  (dùng title / summary / items tiếng Việt); đính kèm `guide` của mục + HDSD toàn hệ thống `UPM_CFG.pdf` (bỏ trùng). CRM dùng cùng module với `lang:"en"`.
  Bộ dựng HDSD CRM: `buildcrm_en.js` (toàn hệ thống, tiếng Anh) + `na_slides.js` / `build_na.js` (HD Mở mới VN / EN).
- **MMH Product Data (v17.2)**: repo `ManiMedicalHanoi/Product-Data` (v2.0) đăng nhập bằng cùng phiên `mmh_tk`; quyền sửa / upload = khoá `pd` trong `PERM.FEAT`
  (mặc định chỉ Admin, Training Hub v3.19 `RH_PERM_KEYS.pd`), xoá tài liệu chỉ Admin. Cảnh chụp: `cap.js v172pd`.
- **Ô nhập luôn có viền rõ (v17.3, `<style id="v173-fld">`, cũng ở CRM v30.7)**: mọi input / select / textarea dùng `--fld-line` (#C3CDD8), đang nhập = viền `--t-pri`
  + vòng sáng; ô sửa nhanh `.rc-editable` luôn viền nét đứt. Người dùng phản hồi: viền quá nhạt / chỉ hiện khi bấm ⇒ điền sót. Giao diện mới không làm ô nhập không viền.
- **Duyệt công tác `TFA` (v17.4, dùng chung CRM)**: khối `tfa-css` + script cuối file, cấu hình `window.TFA_CFG` (`url` = backend Management, `mount` nút vào
  `#tb-tools`, `busy` = popup khác đang mở). Backend `MMH_TripFlow.gs` (mmh-backend): `tfPending` / `tfDecide` (chỉ phiên email Director; Admin xem chỉ đọc) /
  `tfLog` (nhật ký tab "Business Trip Log" riêng từng backend). Mỗi chuyến 1 email phê duyệt riêng tới người đề xuất, đúng mẫu Business Trip.
  Email đề xuất mọi nơi: mẫu "Business Trip Approval Request", To Giám đốc. Mock: `{pic:'Nguyen Ha',tk:'nt.ha'}` = Director; cảnh `cap.js v174tf`.
- **Hướng dẫn từng bước `TOUR` (v17.5, dùng chung CRM v31.0)**: bộ máy `tour/tour.js` (GIỐNG HỆT ở MMH-CRM — sửa 1 nơi chép sang nơi kia) + bài `tour/tours.js`
  (`TOUR.add([{id,v,d,g,t,x,ic,when,steps:[{el,t,x,do,wait,zoom,when}]}])`, chữ là chuỗi hoặc `{vi,en}`). Thẻ `<dialog>` lớp trên cùng + phóng to bằng
  `transform` trên `<body>` (phần tử trong khung cố định thì chỉ chiếu sáng, không phóng). Nút `#tb-tools` ▸ Hướng dẫn (`TOUR_CFG.mount`), Ctrl+K ▸ Hướng dẫn sử dụng.
  Đang chạy tour (`window.__tourOn`) ⇒ popup tự động `NT` / `UPD` / `ASG` / `DL` xếp hàng, hiện sau khi tour xong (`__tourQ`). `__tourClean()` đóng mọi hộp thoại.
  Kiểm tra: `tools/tour_check.js` (chạy mọi bài với mock, báo bước không tìm thấy). Nhãn "Mới" / "Cập nhật" theo `d` ≤ 14 ngày, "Đã xem" lưu `localStorage.mmh_tour_seen`.
- **Tour v1.1 (v17.6)**: không biến đổi `<body>` nữa (giật, điện thoại bị co trang / lộ bảng tin) — cuộn mượt tới phần tử, vùng sáng trượt theo, phóng to riêng
  phần tử (scale ≤ 1,3, không vượt mép), `html.tr-on` khoá tràn ngang. Kiểm tra cả khung điện thoại: `tools/tour_check.js --mobile`.
- **Chế độ TEST của Admin (v17.7, `testflow/testflow.js` GIỐNG HỆT MMH-CRM — sửa 1 nơi chép sang nơi kia; backend `MMH_TestMode.gs` ở mmh-backend)**: menu tên ▸
  "Chế độ TEST · luồng dữ liệu" (Ctrl+K "test") ⇒ chọn phòng (marketing / backoffice) + vai (Nhân viên · Quản lý · Giám đốc) ⇒ `localStorage.mmh_test_rh`, khối đăng nhập
  đặt `mmh_pic=TEST` + thêm TEST vào `FALLBACK_ROSTER` (`window.__RH_TF`, bỏ qua `enterAs`). Mọi lệnh gắn `tm=1&tmAs` + `tk` ⇒ ghi thật dưới tên TEST, email chỉ về Admin,
  `forceTest` đổi người nhận việc (addKey / addSub / rhAssignAdd) thành TEST. Bảng Luồng dữ liệu `#tf-fab` / `TESTFLOW.open()`; vai Giám đốc ⇒ TFA chỉ duyệt đề xuất TEST.
  "Xoá dữ liệu test" = `tmClean` (3 backend phòng ban + Training Hub). Lệnh ghi mới ⇒ thêm nhãn vào `TESTFLOW_CFG.labels`. Mock (`tools/guide/mock.js`): `tm=1` ⇒ `_tm.mails`, `tmInfo`, `tmClean`.
- **v17.8 — Sự kiện MKT ⇒ Key task, key họp chung, bằng chứng tham dự, Coaching (khối `v178-js` + `v178b-js`)**: backend marketing `Event_Sync.gs` ghi mỗi sự kiện
  (REPORT_EVENT, bổ sung PLAN_EVENT) thành Key task `Marketing-Event` (cột U `EK:…`), bài đăng EVENT REPORT (file Digital) thành sub-task chỉ đọc (`E:…`, tên
  Type of content_Format_Pillar, kết quả = Status + Note). App: `vIsSync` trả false cho key `EK:` (sửa kết quả / trạng thái / hạn, thêm sub tay; không đổi tên / không xoá
  — backend chặn), chip 📅 SỰ KIỆN, `rtCat` = "event" (mặc định hiện). MMH Calendar ghi xong ⇒ `evSyncSoon()` gọi `eventSync`. `MMH_MonthlyKeys.gs` (marketing / backoffice /
  management) tự tạo "Internal Meeting MMYYYY · Nhóm" + "· MMH (toàn công ty)"; `doAddKey` bọc `RHK.match` ⇒ key trùng tên trong tháng / tên có họp-meeting ⇒ gợi ý thêm sub-task.
  Sự kiện offline: bảng "Bằng chứng tham dự" (`V178.proofPaint`, backend marketing `evProof` list/upload vào folder sự kiện). Buổi Coaching: khối "PDF Review" (`rhCoachReview`,
  upload `rhUploadInit` path `["Review"]`). Mock: key 4 = sự kiện (`EK:`), key 5–6 = Internal Meeting; `evProof` / `rhCoachReview` / `eventSync`. Cảnh `cap.js v178`, `v178proof`.
- **v17.9 (13/10/2026, khối `v179-css` + `v179-js`)**: ① gợi ý Key task trùng NGAY KHI GÕ (`SD`): ô `#ak-name`, `#c10a-name` (dạng Key task mới), `#v10-qname` ⇒ bảng
  `#sd-pan-<id>` (≥ 3 ký tự, so theo từ không dấu, ưu tiên key họp chung) ⇒ bấm 1 key = thêm thành sub-task (`doAddSub`); `RHK` lúc bấm Thêm vẫn là lớp cuối.
  ② key sự kiện `EK:` có nút `📁 Folder` (`vMeta.f`, backend Event_Sync v1.1 đọc link thật của ô Detail event folder link; Task Result chỉ còn thông tin sự kiện,
  KHÔNG dòng "🔄 Đồng bộ từ…"). ③ Key họp chung (`MMH_MonthlyKeys.gs` v2.0): chỉ `Internal Meeting MMYYYY · Dental Sales / Surgical Sales / Marketing` (backend marketing)
  + `MMH Monthly Meeting FYxx` (management, 1 key cả kỳ, sub-task = `yyyyMM`). ④ **Đã bỏ Duyệt công tác (`TFA_CFG={off:true}`)** ở Report Hub + CRM — chỉ còn Đề xuất
  (người dùng yêu cầu 13/10/2026); backend `tfDecide` giữ nguyên nhưng app không gọi. Cảnh chụp `cap.js v179`.
- **v18.0 — giao diện gọn (khối `v180-css` + `v180-js`, người dùng: icon / bảng lòe loẹt)**: `#tabnav` trong thanh bên chia 4 nhóm `GROUPS` (Tổng quan: overview · gantt · kpi /
  Cập nhật: calendar · detail · meet / Báo cáo: report · month / Liên kết: MMH Calendar + link `.qlinks`) — bọc `buildTabs` ⇒ `regroup()`; tab mới phải thêm vào 1 nhóm.
  Bấm chức năng ở thanh bên ⇒ `body.v18-fv` (toàn màn hình, thanh `#v18-fv` chuyển nhanh trong nhóm), **Esc** / `‹ Chức năng` ⇒ `V18.exit()` (bỏ qua khi có hộp thoại / tour).
  Emoji màu trong nút / nhãn / tiêu đề bị bỏ bởi bộ quét `V18.clean` (giống CRM v30, danh sách `SEL`), ô 1 emoji ⇒ SVG `V18_ICON`; `DICT_EN` tự thêm khoá đã bỏ emoji.
  Giao diện mới: không thêm emoji, dùng `V18_ICON(k)`; tiêu đề bảng nền `--t-soft` chữ `--t-ink`. Cảnh chụp `cap.js v180`.
- **v18.2 (15/10/2026, khối `v182-css` + `v182-js`)**: ① Cập nhật công việc — `detailKeyPanels` được bọc lớp cuối (`relayout`): `.kt-namecell.v182` = hàng `.kt-l1` (loại + nhãn
  SỰ KIỆN / QUÁ HẠN / đang lưu + PIC) + tên 1 dòng cùng cỡ (`.kt-title`, mở key thì xuống dòng), Kết quả ≤ 2 dòng ⇒ mọi dòng cao bằng nhau. Nhãn mới trên dòng key phải nằm
  trong `.kt-title` / namecell để được đưa lên `.kt-l1` (danh sách `LIFT`). ② Sự kiện MKT: backend Event_Sync v2.0 KHÔNG tự tạo key; `EVL` (`evList`, `localStorage.mmh_evlist`,
  10 phút) gợi ý tên sự kiện ở `#ak-name` / `#c10a-name` / `#v10-qname` (bảng `#evl-pan-<id>`, nguồn marketing), chọn ⇒ đúng tên + loại Marketing-Event + ngày; key đã có ⇒ thêm sub (`SD.pick`).
  `doAddKey` loại Marketing-Event mà tên không khớp ⇒ hỏi lại; thêm xong ⇒ `evSyncSoon()` (bài đăng EVENT REPORT thành sub `E:`). Key đúng tên sự kiện ⇒ nhãn SỰ KIỆN + Folder.
  ③ `ADS` (Liên kết ▸ Quảng cáo · MIR, Ctrl+K "MIR"; Marketing / Admin / Director / HOD): tải file Ads Manager ⇒ backend `adsReport op=upload` (MKT_AdsImport.gs) ⇒ ADS REPORT + KPI MIR report.
  Mock: `evList`, `adsReport`; cảnh `cap.js v182` (`ADS_FILE=<file xlsx giả>`). Không đưa số Ads thật vào repo.
- **v18.3 (15/10/2026, khối `v183-css` + `v183-js`)**: `salesChartsHTML` (Tổng quan ▸ Customer Visiting Rate / Customer Type Breakdown) đọc thẳng CRM Dental / Surgical / Eyeless
  (`V183_CRM`: `visitFeed` from/to = `S.dateFrom/dateTo` ⇒ lượt gặp khách theo `accType`; `weekly&at=1` ALL TASK ⇒ Công việc khác), đệm 5 phút; bộ lọc nhóm `.v183-f`
  (`localStorage.mmh_dash_team`). Lý do: từ 10/10 Sales không chép lịch đi địa bàn vào file MKT nữa. Mock: deployment CRM trong `mock.js`; cảnh `cap.js v183`.
- **v18.4 (23/10/2026, khối `v184-js`)**: Gửi báo cáo tuần ⇒ `apiPost` bọc lệnh `weeklyReport`: tải `rhSessions` (tuần báo cáo + tuần sau, ≤ 15 giây), lọc buổi người gửi là trainer / trong `people`,
  gửi kèm `trn` (JSON gọn) + `trnPic` ⇒ backend `MMH_WeeklyExtra.gs` (mmh-backend, 3 phòng ban) thêm khối "Đào tạo (Training Hub)" vào email + PDF. Công tác đã có sẵn (key "Lịch công tác MMYYYY").
  Test: `NODE_PATH=$(npm root -g) node tools/guide/t184.js`.
- **v18.5 (23/10/2026)**: báo cáo tuần (email + PDF, backend `MMH_WeeklyExtra.gs` v1.1) — việc quá hạn chỉ nằm ở mục riêng **② Overdue tasks**, không lặp ở This week / Plan for next week.
  Hộp Gửi báo cáo tuần đổi chữ giải thích theo đó.
- **v18.6 (23/10/2026) — Thống kê gửi báo cáo + email tự đánh giá quý (`rpstat/rpstat.js` GIỐNG HỆT MMH-CRM, khối `v186-js` = `RPSTAT_CFG`)**: nút `#rps-btn` trong `#tb-tools` / Ctrl+K "thống kê"
  (Admin / Director / HOD hoặc quyền `rps` — `PERM.FEAT` + `def`, Training Hub `RH_PERM_KEYS.rps`) ⇒ đọc `rpLog` ở 8 backend (sheet ẩn `_MMH_REPORT_LOG`, backend `MMH_ReportLog.gs` ở mmh-backend) +
  `rhAdminList` (danh sách người) ⇒ Excel (SheetJS cdnjs): theo tháng · theo quý · chi tiết tuần / KPI tháng / quý · lịch làm việc · cách tính. Mỗi PIC · loại · kỳ lấy LẦN GỬI GẦN NHẤT so với hạn:
  tuần = trước 24:00 (≤ 23:59) ngày làm việc cuối T2–T7 theo lịch MMH VN / TH (`RPL_CAL` backend — năm mới phải thêm), KPI tháng = trước 16:00 ngày 02, quý = 17:00 ngày 09 tháng đầu quý sau; kỳ trước mốc bắt đầu ghi ⇒ "Chưa ghi nhận".
  Form Setting Expectation có nút **Gửi email** (`#se-mail`): `seDownload` nhận `SE_NODL` / `SE_ONBUILT` (không tải, trả `SE_LAST`) ⇒ kpi `rhSeSend` (file Word đính kèm, người nhận lấy từ `rhKpiMail`) ⇒ được tính là đã nộp.
  Mock: `rpLog` / `rhSeSend` / `rhKpiMail` trong `tools/guide/mock.js`; test `tools/guide/t186.js` (cần SheetJS cục bộ, cdnjs bị chặn khi test); ảnh `tools/guide/cap186.js`.
- **v18.7 (29/10/2026, khối `v187-js`, backend marketing / backoffice / management 29/10)**: sửa thẳng trên Google Sheet không hiện / báo cáo tuần thiếu dòng ⇒ vân tay backend thêm dấu nội dung
  (`liveSig_`, ≤ 60 giây) + tự cài trigger onChange / onEdit; gửi báo cáo đọc thẳng sheet. App: mở trang Báo cáo tuần / hộp Gửi báo cáo ⇒ `RH_FRESH()` = `apiGet("weekly",{fresh:1})` + `applyWeekly` (≤ 1 lần / 15 giây).
- **v18.8 (29/10/2026, khối `v188-css` + `v188-js`) — Thêm video từ MMH Library vào buổi đào tạo**: Lịch ▸ buổi đào tạo (người tạo / trainer, nút hiện dưới `#mc-drop`) ▸ `#v188-lib`
  ⇒ `V188.open(e)` (khung `#v188-ov`: lọc Sản phẩm · Kiến thức chuyên môn · Kỹ năng, tìm không dấu) ⇒ Training Hub v3.35 `rhLibList` / `rhLibAttach` (kho riêng tư `mmh-library` ▸ `Videos/catalog.json`,
  chép video sang GitHub Pages của Training Hub + HUB_Videos) ⇒ `MC.open(id)` vẽ lại danh sách tài liệu. Buổi đang mở: bọc `MC.open` (`V188.cur()`); `mcPost` / `MATS` là biến nội bộ ⇒ khối có `rhPost` riêng.
  Mock: `rhLibList` / `rhLibAttach` + `tools/guide/lib_catalog.json` (ảnh thu nhỏ, video mẫu); cảnh `cap.js v188`; tour `trnvideo`. Video mới cho thư viện: skill mmh-video-maker ▸ `mmh-library/tools/lib_video.py`.
- **v19.0 (02/11/2026, khối `v190-js` + `rhnotify/rhnotify.js` GIỐNG HỆT MMH-CRM — sửa 1 nơi chép sang nơi kia) — nút "Nhắc tôi" `#rhn-btn` trong `#tb-tools`**: hộp thông báo chung
  Training Hub v3.38 (sheet `RH_Notify`, `rhNotifyList` / `rhNotifySeen`, danh tính như RH_Assign). App **Sự kiện MKT** (`ManiMedicalHanoi/MMH-Event-MKTOnline`, backend marketing ▸ `MKT_EventHubPlus.gs`
  `ehFeed_`) ghi khi PIC được @nhắc tên (bình luận, biên bản họp), được giao việc, có việc chờ duyệt / bị trả lại ⇒ số đỏ + thẻ báo 1 lần / phiên (`RHN_CFG.busy` chờ popup khác) ⇒ bấm mở đúng
  việc / biên bản / thảo luận ở app Sự kiện (tab mới) + đánh dấu đã xem. Làm mới 5 phút / lần. Mock: `RHN` trong `tools/guide/mock.js`; test + ảnh `tools/guide/t190.js`; tour `nhactoi`.
- **v19.1 (02/11/2026) — Báo cáo KPI theo Quy trình quản lý KPI MMHSOP_009 (hiệu lực 01/10/2026; `kpisop/kpisop.js` GIỐNG HỆT MMH-CRM, khối `v191-js` = `KPISOP_CFG`)**:
  thay `KR` / `SE` / popup `#kpn` của khối v16.5 (khối đó chỉ thêm `window.KPI_H` = hàm dùng chung + `notice()` gọi `window.KPI_NOTICE`). **Báo cáo KPI tháng = biểu mẫu FM01** (`#kr2`):
  lý do đạt / chưa đạt TỪNG chỉ tiêu (bắt buộc khi có số thực tế), hành động tháng tới (bắt buộc), điểm nổi bật · khó khăn · hỗ trợ cần thiết ⇒ backend kpi `rhKpiMailSend` (email theo FM01, `reasons` / `names` / `next` /
  `high` / `chal` / `supp`) + file Word FM01 đính kèm (`attB64`). **Báo cáo KPI quý = FM02** (`#kq`, thay Setting Expectation): A. KPI quý (tối đa 130% trừ KPI doanh số `^F\d` / nhóm Turnover), B. năng lực 1–5,
  C. tự đánh giá EE/AE/PA/NA ⇒ Tải Word / gửi `rhSeSend`. Người nhận (`rhKpiMail`, KpiSyncCenter `kscRecipients_`): **To Trưởng bộ phận (HOD; không có ⇒ Team Leader) + Tổng Giám đốc, CC Kế toán** (ô C2 KPI EMAIL DIRECTORY).
  **Hạn: ngày 05** (KPI tháng) · **ngày 05 tháng đầu quý kế tiếp** (KPI quý) — `MMH_ReportLog.gs` v1.1 + `rpstat.js` v1.1; popup nhắc đúng ngày 05 (T7/CN ⇒ thứ Sáu trước), bỏ nếu máy đã ghi nhận gửi.
  Mẫu Word `templates/kpi_fm01|fm02_vi|en.docx` dựng bằng `tools/kpi_tpl/mk_tpl.py` từ file mẫu của quy trình (ô `{…}`, dòng KPI lặp theo ô `{R_CODE}` / `{K_NO}`). Nhóm Thái (team / dept có "thai") ⇒ mẫu EN.
  Mock: `rhKpi` / `rhKpiMail` / `rhKpiMailPreview` (dùng `kscMailHtml_` thật nếu có kho mmh-backend cạnh repo) / `rhKpiMailSend` (`M.KPIMAIL`); test + ảnh `tools/guide/t191.js [--shots]` (cần `npm i -g jszip`, trang chạy qua http).
- **v19.2 (02/11/2026, `kpisop.js` v1.1, backend kpi `KSC_MAIL.HONOR`)**: gửi CHÍNH THỨC báo cáo KPI không dùng `confirm()` nữa (trình duyệt đã chặn hộp hỏi / app cài ⇒ bấm Gửi không có gì xảy ra; Gửi thử không hỏi nên chạy) —
  `askInline` = thanh xác nhận trong `.kx-ft` (`#kr2-ft` / `#kq-ft`), gửi xong lưu `mmh_kpi_sentinfo:<pic>:<tháng>` (backend trả `sent`) và hiện "Đã gửi lúc … tới …". Lời chào = `dearOf(d)` từ `rhKpiMail ▸ toHonor / toHonorEn`
  (chị Tuyên · chị Hòa · sếp Hà; Director "sếp <tên>"; nhóm Thái "<tên> san"); nháp còn lời chào mặc định cũ ⇒ tự thay. Mã mới: không dùng `confirm` / `prompt` / `alert` cho thao tác quan trọng.
- **v19.3 (09/11/2026, `rpstat.js` v1.2)**: Thống kê gửi báo cáo đọc thêm CRM Thailand Dental (9 nguồn: + `crm-thai-dental`). Mock `rpLog` có key `crm-thai-dental` (Yong, lịch TH); `t186.js` kiểm Yong + đủ 9/9 nguồn.
- **v19.4 (09/11/2026, `kpisop.js` v1.2 GIỐNG HỆT MMH-CRM, backend kpi `RH_KpiView` v1.5) — người dùng yêu cầu**: hạn mặc định **ngày 05** (KPI tháng) · ngày 05 tháng đầu quý kế tiếp (KPI quý). Hệ thống KHÔNG gửi báo cáo KPI cho người khác — người dùng TỰ GỬI email từ hộp thư của mình: nút chính `#kr2-mail` / `#kq-mail` **Soạn email để gửi** (`mCompose` / `qCompose`: sao chép nội dung HTML + thanh `.ksp-compose` mở Outlook / Gmail / mailto với To · CC · Tiêu đề điền sẵn · Tải Word · **Đã gửi** ⇒ `rhKpiSent` ghi `_MMH_REPORT_LOG` opt=user); `#kr2-send` / `#kq-send` = Gửi bản sao về email của tôi (máy chủ chỉ gửi về người đăng nhập, không ghi nhật ký). `KPI_NOTICE`: nhắc ngày 01–05 mỗi ngày (còn n ngày / hôm nay), 06–10 quá hạn, dừng khi bấm Đã gửi (`mmh_kpi_sent` / `mmh_kq_sent`) hoặc "Đã gửi, không nhắc nữa" (`mmh_kpn_m:<tháng>`). Test: `tools/guide/t194.js [--shots]`.
- **v19.5 (16/11/2026, khối `v195-css` + `v195-js`) — Báo cáo tuần thấy rõ phòng ban**: người dùng báo Tuyen lùi về các tuần trước đều trống — dữ liệu vẫn đủ (sheet Marketing 178 việc của Tuyen)
  nhưng trang chỉ đọc PHÒNG ĐANG CHỌN (`S.source`, app nhớ `localStorage.mmh_src`) + tự lọc "Nhân sự = mình"; chế độ toàn màn hình v18 ẩn thanh bên ⇒ không biết đang ở Management.
  Nay: hàng `#v195-src` (Phòng ban, bấm = `switchSource`) cạnh ô chọn tuần; `reportSection` bọc ⇒ phần trống đếm việc cùng tuần + cùng bộ lọc ở 2 phòng kia (`SRC_CACHE` / `LS_BOOT`, thiếu thì `prefetchSources`)
  ⇒ nút "Có n việc ở … · Xem" + "Xem cả nhóm"; `applyDefaultPicFilter` bọc: quản lý (`canViewOthers`, trừ Giám đốc) không có việc ở phòng đang xem ⇒ `S.reportPics=[]`. Cảnh chụp `cap.js v195`.
  Kiểm dữ liệu thật của 1 người: workflow Kiểm tra (mmh-backend) ▸ ping `marketing?action=weekly&grep=<PIC>` (đếm + liệt kê, `grep` chỉ ở công cụ).
- **v19.8 (17/11/2026, khối `v198-js` + mmh-backend 17/11) — sửa / xoá mượt hơn**: đo thật `version` Marketing 7,0 s, đọc cả sheet 0,9–1,7 s ⇒ nghẽn do lượt gọi chồng nhau.
  App: sau lệnh ghi, `lrAfterWrite(ms, action, r)` (2 chỗ gọi: `apiPost` + `done` của OUTBOX) — lệnh SỬA (`update*`, `setPriorityFlag`) thành công có `v` ⇒ `lightRefreshSoon(8000)` (gộp nhiều lần sửa), thêm / xoá / chuyển giữ 0,9 giây.
  Backend: vân tay đổi 1 lần / lần ghi, `version` đệm 15 giây, `readWeekly` chống dồn đọc, ghi xong dựng sẵn bản đệm (xem CLAUDE.md mmh-backend). Test: `NODE_PATH=$(npm root -g) node tools/guide/t198.js`.
- **v19.9 (18/11/2026, khối `v199-js`) — Key task sự kiện không lặp**: Marketing ▸ thêm Key task có tên trùng / chứa tên một sự kiện (EVL, nay gồm cả sự kiện tạo trên app Sự kiện MKT: `e.eh` / `e.u`)
  mà sự kiện đó ĐÃ có Key task (mọi tháng) ⇒ hộp "Sự kiện này đã có Key task": Thêm thành sub-task (khuyến nghị) · **Vẫn tạo Key task mới** (người dùng chốt: vẫn cho tạo khi cần). Key task sự kiện có nút **App** (mở `#ev-<id>` app Sự kiện).
  Lớp ngoài cùng của `doAddKey` (chạy trước RHK / EVL). Backend marketing Event Hub v2.2 (`MKT_EventHubRH.gs`): evList + sự kiện app; app Sự kiện thấy Key task Report Hub (`rhk`). Không chép việc sang WEEKLY.
- **v20.0 (18/11/2026, khối `v200-css` + `v200-js`) — nút "Gửi email khảo sát" trên task (người dùng yêu cầu)**: hệ thống khảo sát MMH (mmh-backend ▸ survey ▸ `MMH_SurveyNotify.gs`) tự tạo task
  "Khảo sát bác sĩ · …" (sub-task dưới Key task sự kiện) có kết quả chứa link `Training-Hub/khao-sat/gui.html?s=<mã>` ⇒ `linkify` / `resultCellEditable` được bọc: link đó thành nút `.svm-btn` (+ chữ Chưa gửi / Đã gửi)
  ⇒ `SVM.open(mã)`: hộp `#svm-ov` (máy chủ survey `nsInfo`: tóm tắt, link, bản xem trước email) ⇒ "Xác nhận hoàn thành & gửi email" ⇒ xác nhận trong hộp ⇒ `nsMailSend` (email To Thương, Trang · CC Tuyên, Nguyễn Hà + QR; task ⇒ Completed) ⇒ `lightRefreshSoon`.
  `SVM.find` / `SVM.show` cho tour `svmail`. Mock: sub 4.5 + `tools/guide/sv_info.json` (route `AKfycbx8l7u4` nsInfo / nsMailSend); test + ảnh `tools/guide/t200.js [--shots]` (đồng hồ 08/10/2026).

- **19/11/2026 — giới hạn 130% (cùng CRM v37.8)**: `kpisop.js` v1.3 (`isSales` chỉ theo mã F khi dòng có mã — hỗ trợ bán C5–C7 là KPI Quá trình, tối đa 130%) + Total KPI `ta()` kỳ FY: % của mã không phải F tối đa 130%.
  Rule: mã F (doanh số NPP, sản phẩm mới) không giới hạn, mọi mã khác tối đa 130%. Kiểm số thật: mmh-backend ▸ ping `kpi?action=capDiag&key=<8 ký tự cuối ID file KPI>&full=1`.
- **v20.1 (21/11/2026) — sub-task / Key task "đang lưu" bị nhân bản**: `applyWeekly` giữ bản tạm (`tmp-…`) rồi `setKeyTasks` ⇒ `overlay()` của OUTBOX cũng thêm 1 bản ⇒ mỗi lần tải lại
  danh sách trong lúc lệnh còn chờ (máy chủ bận, `RH_FRESH`, lệnh lỗi) thêm 1 dòng trùng, lưu xong vẫn còn dòng "đang lưu" ma (sheet chỉ có 1 dòng). Nay cùng số tạm ⇒ thay đúng chỗ bằng bản cũ, số tạm đã có số thật ⇒ bỏ.
  Test: `NODE_PATH=$(npm root -g) node tools/guide/t201.js` (mock `flaky` busy + tải lại 5 lần).
- **v21.0 (01/12/2026, khối `v210-css` + `v210-js`; backend `MMH_TaskFlow.gs` ở marketing / backoffice / management + training `RH_TaskKick.gs` HUB v3.58)**: theo 13 yêu cầu của người dùng —
  ① Cập nhật công việc: mặc định **tuần này** (`v10DefaultTime`), chỉ sub-task của mình; `#v189-team` "Xem cả key task" mặc định BẬT ở Management (`mmh_dteam21_<src>`); bỏ dạng Bảng (`setDetailView` luôn list), bỏ khung "Cập nhật kết quả" dưới dòng (`toggleSubComment`), ẩn chọn MKT / Sale;
  kéo ⋮⋮ (`.v210-grip`) đổi thứ tự sub-task (`byStatusThenDue`, `localStorage.mmh_subord_<src>_<pic>`). ② Lỗi sub-task mới hiện Completed: dòng chèn cuối sheet kế thừa định dạng NGÀY ở cột O ⇒ `pct100` cũ đọc 100 — backend sửa + vá dữ liệu (`tkfHeal`).
  ③ `isOverdue`: Key task chỉ báo Owner; sub-task chỉ báo PIC của sub (quản lý xem cả nhóm thì thấy hết); bản gốc = `isOverdueRaw`. ④ **Xin gia hạn** (`DLX`): `apiPost` updateSub / updateKey dời hạn MUỘN hơn ⇒ bỏ trường hạn, mở hộp ⇒ `tkfDlReq` (người duyệt: HOD; HOD / việc Giám đốc giao ⇒ Giám đốc; Giám đốc tự đổi).
  **Xin duyệt nội dung** (`APV`, task Thiết kế / Content Marketing) ⇒ `tkfApvReq` (Giang). Nút **Chờ duyệt** `#v210-btn` + bảng `#v210-ov` (`V210.load` 5 phút / lần đọc `tkfBoard` 3 phòng), link email `#dlr=` / `#apv=`.
  ⑤ Tổng quan: bỏ thống kê Sales (`salesChartsHTML` = ""), `.v210-ovl` danh sách Quá hạn / Đang thực hiện, `.v210-miss` deadline bị miss theo PIC (`tkfMiss`). ⑥ KPI: bỏ thẻ "Từng người", `teamCmp(per)` bảng `.kp-cmp` (tháng ⇒ quý lũy kế + FY; quý ⇒ từng tháng; FY ⇒ Q1–Q4).
  ⑦ Lịch: ô chọn người `.v210-pp` (tìm nhân sự, có việc xếp trước). Email quá hạn 7:00 + tổng hợp tuần HOD: Training Hub `tkKick` — **mặc định TẮT** (`TKK_ON`), xem CLAUDE.md mmh-backend.
  Test + ảnh: `NODE_PATH=$(npm root -g) node tools/guide/t210.js [--shots]` (mock `tkf*`, `o.mgmt`).
- **v21.1 (02/12/2026, khối `v211-css` + `v211-js`)**: nút đỏ **Quá hạn n** `#v211-od` trong `#tb-tools` (việc quá hạn của tôi: phòng ban đang xem + `S.crossTasks` phòng khác) ⇒ `V211.open(src)` = bảng Việc quá hạn có sẵn (`c10OverdueOpen`), phòng ban khác có nút chuyển đầu bảng.
  Link email 7:00 `#quahan=<marketing|backoffice|management>` mở thẳng bảng (đổi phòng ban nếu cần). **Xin gia hạn tạm tắt**: `DLX.check` / nút / hộp chỉ chạy khi `tkfBoard` trả `dueOn` (`html.dlx-on`; bật lại = Script Property `TKF_DUE_ON` = 1 ở 3 backend).
  Ảnh nhúng email `docs/mail/quahan.jpg` (+ `updates/v21.1/quahan.jpg`) dựng bằng `NODE_PATH=$(npm root -g) node tools/guide/t211.js --shots` — đổi giao diện bảng Việc quá hạn ⇒ chụp lại.
- **v21.2 (02/12/2026, khối `v212-css` + `v212-js`) — cài được như ứng dụng (PWA, cùng cách CRM v34.4)**: `manifest.webmanifest` + biểu tượng `media/app/` (logo MANI + chữ REPORT) + `sw.js` ở gốc repo
  (mạng trước cho trang / js / json, ảnh trả bản lưu rồi tải mới; Apps Script / tên miền khác / PDF không đụng; đổi quy tắc ⇒ tăng `V`; gỡ khẩn cấp: dòng ghi đầu file). Nút **Cài app** `#v212-pwa` trong `#tb-tools`
  (điện thoại chỉ biểu tượng) + menu tài khoản; `window.MMHApp.install()` (Chrome / Edge / Android ⇒ hộp cài, iPhone / Safari Mac ⇒ hướng dẫn). Test: `NODE_PATH=$(npm root -g) node tools/guide/t212.js [--shots]` (CDP getInstallabilityErrors).
- **v21.3 (02/12/2026, khối `v213-js`)**: link email `#task=<marketing|backoffice|management>:<số>` ⇒ `V213.open(src, no)`: đổi phòng ban nếu cần, Cập nhật công việc, bỏ lọc người + thời gian (KHÔNG lưu `mmh_dtm`), `gotoSub` tô sáng. Dùng trong email xin gia hạn / duyệt nội dung (mmh-backend `MMH_TaskFlow.gs` ▸ `tkfTaskUrl_`) và việc được giao (`RH_Assign.gs`). Test `tools/guide/t213.js`.
- **v21.4 (02/12/2026, khối `v214-js` + sửa thẳng `renderDetailList` / `detailKeyPanels`) — lỗi Giám đốc báo "điền sub-task xong Key task bay mất"**: lọc Nhân sự (`S.detailPics=[mình]`) chạy TRƯỚC `isJustAdded` ⇒ Key task mình tạo giao người khác bị lọc ngay.
  Nay `isJustAdded` trước; `window.keyRelated(k)` (mình tạo key / thêm sub: ActivityLog "add" + bộ nhớ máy `mmh_mine_<src>_<pic>` ghi ở apiPost addKey / addSub; hoặc mình là người giao sub — `ASG.map`) ⇒ bỏ lọc người (key + mọi sub), còn mở thì không ẩn theo tuần / tháng. Test `tools/guide/t214.js`.

- **v21.5 (02/12/2026, khối `v215-css` + `v215-js`) — điện thoại gọn hơn (người dùng: tab / nút chiếm quá nhiều chỗ, không thấy nút Cài app)**: ≤ 720px thanh trên cùng chỉ còn logo · Lịch (biểu tượng) · Tìm · Nhắc tôi · Quá hạn · Cài app · **⋯** `#v215-more`
  (bảng `V215.open()`: Cài app, Chờ duyệt, Việc đã giao, Bảng tin, Thông báo cập nhật, Thống kê, Hướng dẫn, Màu giao diện — gọi `.click()` nút gốc đang ẩn). Trước đó `#tb-tools` tràn ra ngoài màn hình (nút Cài app ở x ≈ 600 px trên màn 390 px).
  Nút mới cho thanh trên cùng: trên điện thoại ẩn đi và thêm vào `items()` của v21.5. Cập nhật công việc: nút **Bộ lọc** `#v215-flt` (body `v215-fo`, nhớ `mmh_v215_fo`) gom mọi thứ trong `.detail-toolbar` trừ ô tìm.
  Lịch: nút **Tuỳ chọn** `#v215-ctl` (body `v215-co`, `V215.opt(true)`) gom Đề xuất công tác, Gửi email, Toàn màn hình, tiến độ, nút quá hạn, bộ lọc. Bài hướng dẫn: `mo(sel)` / `calOpt` trong tours.js (bước trỏ nút đã ẩn ⇒ nút ⋯ / mở Tuỳ chọn), bài `dienthoai`.
- **v21.6 (02/12/2026, khối `v216-css` + `v216-js`) — Mang tài sản ra khỏi công ty (người dùng yêu cầu)**: nút **Tài sản** `#v216-ao` trong `#tb-tools` (số đỏ = đề xuất chờ tôi duyệt; điện thoại: ⋯ ▸ Mang tài sản ra ngoài, mục trong `items()` v21.5), Ctrl+K, link `#taisan` (email xin duyệt / RH_Notify).
  `V216.open(tab)` = hộp `#ao-box` 4 tab: Đề xuất mới (ngày mang ra / trả, mục đích, tài sản + SL theo danh sách của file) · Chờ tôi duyệt (Duyệt / Từ chối từng tài sản, từ chối cần lý do) · Đề xuất của tôi (huỷ khi còn chờ, hỏi lại trong thẻ) · Đang ở ngoài.
  Backend **management ▸ `MMH_AssetOut.gs`** (mmh-backend): `aoMeta` / `aoPropose` / `aoDecide` / `aoCancel` qua `jsonpTo(GAS_URLS.management)` (tk tự gắn) ⇒ ghi file "MMH Hanoi office equipment-assets Approval" + email như menu trong file
  (PIC ⇒ HOD Tuyen / Hoa ⇒ Giám đốc). Mock `ao*` trong `tools/guide/mock.js` (`o.ao`); test + ảnh `NODE_PATH=$(npm root -g) node tools/guide/t216.js [--shots]`; tour `taisan`.
- **v21.7 (02/12/2026, khối `v217-css` + `v217-js`) — Cập nhật công việc "việc của tôi" đúng nghĩa (người dùng rà soát UX)**: lỗi — `renderDetailList` xét lọc Nhân sự và lọc thời gian RIÊNG cho từng Key task
  ⇒ có sub của mình ở tuần khác + sub người khác trong tuần là Key task người khác hiện ra (thẻ trống). Nay `window.renderDetailList` bọc: chế độ "Việc của tôi" (`detail`, có lọc Nhân sự, `V189.on` tắt) ⇒ `V217.classify`:
  Key task mình phụ trách / vừa thêm = như cũ; Key task người khác chỉ khi có sub của mình trong khoảng + trạng thái đang lọc ⇒ dải tiêu đề gọn `.v217-ctx` (ẩn kết quả, tiến độ, nút sửa / xoá của key);
  `keyRelated` (việc mình tạo / giao, v21.4) ⇒ nhóm thu gọn "Việc tôi đã tạo / giao" `.v217-grp` cuối danh sách (việc vừa thêm vẫn ở danh sách chính, đủ sub). Điện thoại: thanh nổi `#v217-bar`
  (Phạm vi `scopeSheet` · ‹ khoảng › `timeSheet` · Tìm `body.v217-q` · Lọc = `body.v215-fo`), ẩn `.detail-timerow` / `#v215-flt`, tự ẩn khi cuộn xuống (`body.v217-hid`). `NT.open` chờ `#kpn` đóng; `#rhn-toast` trên điện thoại nằm trên nút ＋.
  Test + ảnh: `NODE_PATH=$(npm root -g) node tools/guide/t217.js [--shots]` (dữ liệu `tools/guide/rv_data.js`, mock `o.mkt` thay dữ liệu Marketing).
- **v21.8 (03/12/2026, khối `v218-css` + `v218-js`; backend `MMH_KeyDelete.gs` ở 3 phòng ban) — theo quyết định của người dùng sau rà soát v21.7**: ① nút xoá cả Key task (`delKey`, `.kt-actions`) chỉ khi
  `V218.canDelKey(k)` = Admin / HOD / Giám đốc / người phụ trách key / người tạo (ActivityLog "tạo Key Task" hoặc `mmh_mykeys_<src>_<pic>` ghi ở apiPost addKey) — máy chủ `kdCheck_` chặn cùng luật.
  ② Tổng quan: nhân viên (`!canViewOthers()`) ⇒ `S.ovPics=[mình]` cố định, `ovFilterBar` chỉ còn "Việc của tôi" + Loại việc, ẩn "← Tất cả PIC" (`body.v218-staff`).
  ③ Số trên tab phòng ban đang mở = việc chưa xong của tôi tính tại máy (`V218.myLocal`, cùng luật backend `myTasksFor`) ⇒ `S.crossCount[S.source]`, khớp dòng "x việc chưa xong"; điện thoại ẩn `.sd-src` lặp.
  ④ Báo cáo tuần: `#v195-src` chỉ hiện ở chế độ toàn màn hình máy tính (`body.v18-fv`); `.rp-key-pct` ghi "· n việc". Test: `NODE_PATH=$(npm root -g) node tools/guide/t218.js [--shots]`.
- **v21.9 (03/12/2026, khối `v219-css` + `v219-js`) — Tổng quan + Lịch gọn (người dùng duyệt đề xuất điểm 5 rà soát UX; không làm thông báo cập nhật / hướng dẫn mới)**:
  ① `timeFilterBar` (Tổng quan, Tiến độ) = 1 dòng: ô chọn `.v219-md` Theo ngày · Tuần · Tháng · Khoảng ngày (`v219Mode`) + ‹ khoảng › + "Về hiện tại" khi khoảng không chứa hôm nay; ô Từ / Đến chỉ hiện khi `S.dateMode="range"`.
  ② Tổng quan: thẻ số `.flip-row` + 2 danh sách `.v210-ovl` ẩn ⇒ dải `.v219-cnt` 5 con số (Quá hạn · Hôm nay · Đang làm · Đã xong · Tổng việc, `V219.groups`, cùng luật v21.0 `isOverdue` + Key task quá hạn của Owner)
  bấm ⇒ 1 danh sách `.v219-lst` (`S.v219k`, mặc định Quá hạn khi có, ≤ 30 dòng + Xem thêm). ③ Lịch tuần: ô `.c10-wadd` dưới từng ngày ẩn ⇒ dấu + `.v219-dadd` cạnh tiêu đề ngày; điện thoại: ngày trống `.v219-emp` thu 1 dòng
  "Không có việc", ẩn nút "+ Thêm việc" trên đầu, nút ＋ nổi trên trang Lịch (`toggleFab` bọc) = `c10Add` ngày đang xem (hôm nay nếu trong tuần / tháng đang xem, không thì ngày đầu). Máy tính: ẩn `#v215-ctl` (nút Tuỳ chọn của điện thoại lộ ra với biểu tượng vỡ).
  Test: `NODE_PATH=$(npm root -g) node tools/guide/t219.js`.
- **v22.0 (03/12/2026, khối `v220-css` + `v220-js` + `v220b-js`, sửa thẳng `detailKeyPanels` + `curCount` của v21.1) — phản hồi người dùng**: ① máy tính không còn nút "Bộ lọc" to, không kiểu (`#v215-flt` chỉ là của điện thoại — CSS của nó nằm trong media query điện thoại).
  ② Key task CHƯA có sub-task: không vẽ dòng ảo lặp tên "KẾT QUẢ CHUNG" (`__isKeyRow`) nữa — thân key chỉ có `.v220-self` (id `sub-<no>`, nút "Cập nhật trạng thái, tiến độ" = `openEdit` của dòng ảo) + nút thêm sub; ô `0/1` trên dòng key bỏ.
  ③ Email quá hạn 7:00 đếm cả **Key task quá hạn của Owner** (key có sub-task, hạn key đã qua, sub chưa xong hết) nhưng nút "Quá hạn" + bảng Việc quá hạn chỉ đếm sub-task ⇒ email báo còn việc, app "hết" (chị Tuyên, "Internal meeting"). Nay `V220.odKeys(pics)` vào số đếm + `c10OverdueList`;
  dòng key trong bảng: 📅 Gia hạn (`updateSub` cột hạn của dòng key, qua DLX nếu bật xin gia hạn) · Xem sub-task (trạng thái key tự tính từ sub-task ở backend `syncKeyRollup` ⇒ không có nút Hoàn thành).
  ④ Cập nhật công việc: `S.detailShowOverdue` mặc định BẬT ⇒ việc quá hạn chưa xong của tôi luôn hiện cùng khoảng đang xem (trước phải bấm "🔴 + n việc quá hạn", điện thoại không có nút này). Test `tools/guide/t220.js [--shots]`.
- **v22.1 (03/12/2026, khối `v221-css` + `v221-js`, sửa thẳng `detailKeyPanels`; backend `MMH_TaskFlow.gs` 03/12) — khung Key task gọn trên máy tính (người dùng: nút + / Cập nhật xuống dòng, ô Kết quả quá bé, không thấy Hoàn thành)**:
  ① Key task chưa có sub-task = 1 dòng duy nhất (`.kt-panel.v221-self`, không thân). ② Nút của key (`V221.kact`: ✓ Hoàn thành · Cập nhật · + Sub-task) nằm trong `.kt-head` hàng 2 góc phải (`.kt-head.v221-has`: tên + kết quả trải 2 hàng);
  bỏ hàng riêng `.sub-add-wrap`. Hoàn thành = bấm 2 lần (`V221.done`): key chưa có sub ⇒ `v10SaveFields` dòng ảo; key có sub mà mọi sub đã xong ⇒ `updateSub` status Completed dòng key; còn sub mở (từ bảng Việc quá hạn) ⇒ xong cả các sub mình sửa được.
  ③ Máy tính: cột Kết quả rộng hơn (lưới `minmax(210px,1.15fr) minmax(300px,2.2fr) 40px 62px 152px 112px`), kết quả key 3 dòng (key 1 dòng: 6 dòng), thanh trượt tiến độ 56 px.
  ④ `isOverdue`: Key task mọi sub-task (trừ huỷ) đã xong ⇒ KHÔNG quá hạn (dù ô trạng thái key trên sheet chưa đổi — backend lượt 7:00 ghi lại). Bảng Việc quá hạn: dòng Key task có ✓ Hoàn thành. Test `tools/guide/t220.js`.
- **v22.2 (03/12/2026, khối `v222-css` + `v222-js`) — Giám đốc: "vào Cập nhật mà chỉ hiện mỗi sub" + "thêm view calendar tháng"**: nguyên nhân = đang bật nút **Tài liệu tham chiếu** (`S.docTab`, `renderDocs`: danh sách phẳng việc có link, trông như bộ lọc).
  Nay chế độ đó có dải `.v222-docban` "Đang xem Tài liệu tham chiếu … ← Về danh sách công việc" (`V222.docOff`), rời trang ⇒ `switchTab` tự tắt `S.docTab`. Thanh thời gian Cập nhật công việc có `.v222-vw` **Danh sách · Lịch tháng**
  (`V222.cal`: Lịch làm việc `C10.view="month"`, tháng đang xem, người đang lọc `S.detailPics`). Test trong `tools/guide/t220.js`.
- **v22.4 (07/12/2026, khối `v224-css` + `v224-js`; backend `MMH_WkTime.gs` 3 phòng ban) — Giám đốc: "lịch theo giờ như Google Calendar, biết hôm nay còn giờ trống", "up lịch event", "kéo thả đổi vị trí"**:
  ① Lịch làm việc thêm kiểu xem **Ngày** (`C10.view="day"`) + **Tuần theo giờ** (`"tweek"`; bọc `renderCalendarTab` ép week rồi thay `.c10-face` bằng lưới `V224.grid`, bọc `c10Nav` / `c10Range`): giờ 46 px, việc có `tm` đặt đúng khung (xếp làn khi trùng),
  hàng "Cả ngày" (việc không giờ + sự kiện), xem 1 người ⇒ giờ trống 08:00–17:30 (`freeOf`, dòng "Trống: …"), bấm chỗ trống ⇒ `c10Add` với giờ sẵn, kéo thẻ ⇒ `V224.setTime` (bước 15 phút). Ô **Giờ làm (từ – đến)** `#v224-ta` / `#v224-tb` chèn vào hộp ed / q10 / ek / as / ak / c10a;
  `apiPost` add / update gắn `tm` ("HH:mm-HH:mm"), backend ghi cột "Giờ làm (từ – đến)" (tự tạo cuối sheet WEEKLY lần đầu dùng), weekly trả `tm`.
  ② Sự kiện MKT trên lịch (ô `Sự kiện MKT`, `localStorage.mmh_c10_ev`): `EVL` (evList, nay có `ps` / `as` / `pr`) ⇒ thẻ `.v224-evc` "SK" ở Tháng / Tuần / lưới giờ (cả ngày; REPORT_EVENT không có giờ), bấm ⇒ `V224.ev(i)`.
  ③ Cập nhật công việc: kéo ⋮⋮ `.v224-kgrip` đổi vị trí Key task (`localStorage.mmh_keyord_<src>_<pic>` theo tên key, dải `.v224-ordtip` "Về thứ tự mặc định"); nút kéo sub-task `.v210-grip` to hơn. Test + ảnh: `NODE_PATH=$(npm root -g) node tools/guide/t224.js [--shots]`.
- **v22.5 (08/12/2026, sửa khối `v224-js`; backend marketing `Event_Sync.gs` 08/12) — sự kiện MKT hiện MỌI ngày 01–31**: dòng PLAN_EVENT không có ô Date ⇒ `evList` trả cả tháng (`ax:1`) ⇒ thẻ SK lặp mỗi ngày.
  App: `evRange(e)` — `ax` ⇒ lấy ngày từ tên ("yyyymmdd[-dd|-mmdd]"), không có ⇒ không vẽ lên ô ngày (`evNoDate`, nút `.v225-nd` "n chưa có ngày" cạnh ô Sự kiện MKT ⇒ `V224.evNoDate`); `evDupPlan` bỏ bản PLAN trùng sự kiện REPORT / APP (cùng ngày bắt đầu + loại + sản phẩm).
  Backend `evsDates_(date, month, name)` cũng lấy ngày từ tên (`nameDate`, app Sự kiện vẫn không tự tạo sự kiện từ dòng này) + sửa đọc "-mmdd". Test `tools/guide/t225.js [--shots]`.
- **v22.6 (08/12/2026, người dùng)**: Lịch làm việc CHỈ vẽ sự kiện REPORT_EVENT của file MKT Offline (`evCal(e)` = `src==="R"`; bỏ PLAN_EVENT + sự kiện chỉ có trên app Sự kiện MKT; `evDupPlan` đã bỏ). `evList` / `EVL` vẫn trả đủ để gợi ý tên Key task. Test `tools/guide/t225.js`.
- **v22.8 (10/12/2026, Giám đốc, khối `v228-css` + `v228-js`) — "Tuần" = lịch theo giờ kiểu Google Calendar, kéo thả**: máy tính — nút **Tuần** = lưới giờ v22.4 (`C10.view` "week" ⇒ "tweek" ở `c10View` / `renderCalendarTab` / lúc nạp; bỏ nút "Tuần theo giờ" và dạng thẻ tuần cũ);
  điện thoại — 7 cột quá hẹp ⇒ **Tuần** giữ dạng danh sách theo ngày ("tweek" ⇒ "week"), thẻ có giờ `.v228-tm`. Trong ngày: việc CÓ GIỜ xếp trước theo giờ bắt đầu (`c10DaySort` bọc), ô việc ở Tháng hiện giờ (`.v228-ct`).
  Lưới giờ (bắt `pointerdown` ở pha capture của `.v224-col`, thay bộ kéo của v22.4): kéo chọn ô trống ⇒ khung `.v228-sel` ⇒ `V224.preset` + `c10Add` (bấm 1 lần = 1 tiếng như cũ; chạm trên điện thoại giữ để cuộn); kéo mép dưới `.v228-rz` ⇒ `V224.setTime` giờ kết thúc;
  kéo thẻ (nghe ở `document`, KHÔNG setPointerCapture — chuyển thẻ sang cột khác làm mất capture) ⇒ đổi giờ, sang cột khác ⇒ `v10SaveFields` start (việc 1 ngày dời cả hạn; hạn < ngày mới ⇒ hạn = ngày mới) + `setTime`. Test `tools/guide/t228.js` (t224 / t225 đã sửa theo).
  (Việc chung nhiều người — bản thử ở nhánh `claude/viec-chung-preview` + backend `MMH_WkCo.gs`, CHƯA gộp, chờ người dùng duyệt.)
- **v23.0 (10/12/2026, Giám đốc, khối `v229-css` — số khối giữ v229 + `v229-js`, `window.V229`) — xem cả Key task một chỗ, Cập nhật công việc gọn, Tổng quan Key task cần theo dõi**:
  `V229.key(kno)` = hộp Key task (loại, PIC / người làm / bắt đầu / hạn, % tổng `ktProgress`, đếm xong / đang làm / chưa làm / quá hạn / huỷ, bảng sub-task ⇒ `c10Open`, ô kết quả ⇒ `quietSave updateResult`, nút `openEditKey` · `c10Add`).
  Mở từ: tên Key task ở Cập nhật công việc (`.kt-title.v229-open`; mũi tên / phần còn lại của dòng vẫn mở / gập sub-task), dòng 📂 trong `.q10-meta` (bọc `showModal`), dòng `.k` của `c10Card` / `c10PendCard`.
  Cập nhật công việc (máy tính ≥ 721px, `#tab-detail`): cột **Loại việc** riêng (`columns()`: `.v229-th` sau STT ở `#detail-colhead`, `.v229-type` trước `.kt-namecell` / `.sr-namewrap`, bỏ `.kt-type-tag`; MutationObserver trên `#detail-list` thêm ô cho dòng vẽ lại riêng) — lưới 10 cột
  `14px 34px 108px name result 84px 62px 152px 112px 16px` (has-pri thêm 24px đầu); PIC = chữ (ẩn `.picx-av`, `.picx-pop` hiện tĩnh); ẩn `.kt-pics`; nút kéo `.v224-kgrip` / `.v210-grip` absolute (trước v22.9 kgrip là 1 ô lưới ⇒ lệch cột);
  `.kt-body` padding 0 + `.sr-main` padding 14px ⇒ sub-task thẳng cột với Key task. Nhóm theo loại việc (`group()`, localStorage `mmh_v229_grp`, mặc định bật; gập nhóm `mmh_v229_gc`), Thu gọn / Mở tất cả (`V229.allKeys`).
  Tổng quan: `ovSection()` sau `.flip-row` (bỏ khi đang xem 1 PIC) — Key task trong `S.dateFrom`–`S.dateTo` theo `ovPics` / `ovTypes`, nhân viên chỉ Key task mình tham gia, ẩn việc xong (`mmh_v229_ovdone`), gập nhóm `mmh_v229_ovc`. Thử: `tools/guide/t229.js` (t224 chạy với nhóm tắt).
- **v23.1 (10/12/2026, Giám đốc)**: hộp Key task `.modal-box.v229-wide` (rộng `min(1240px,96vw)`, cao ≤ 94vh, thân cuộn); bảng sub-task thêm cột **Kết quả** `.rs` (`linkify(s.result)`, bấm link không mở hộp sub-task, ≤ 9,5 dòng rồi cuộn; điện thoại = dòng 2). Sửa `group()`: mốc chèn nhóm là 1 phần tử tạm (trước dùng `ps[0]` — bị chuyển vào nhóm đầu ⇒ lỗi insertBefore, chỉ có 1 nhóm); ẩn `.v217-own` ("· Key task của …"); `findKey` tìm cả `S._allKeys`.
- **v23.2 (10/12/2026, Giám đốc)**: sắp xếp `cmpBy(f, dir)` (f = no · due · start; ngày trống xuống cuối). Hộp Key task: cột Bắt đầu, tiêu đề `.v232-sh` bấm sắp xếp (`V229.msort`, localStorage `mmh_v232_ms`, giữ chữ đang gõ ở ô kết quả), rộng `min(1480px,96vw)`. Cập nhật công việc: `.v232-sort` (`V229.dsort`, `mmh_v232_ds`) — `dsort()` sau `group()` xếp Key task trong từng nhóm + sub-row trong `.sub-list`; bấm ⋮⋮ kéo ⇒ tự về thứ tự kéo thả (`mmh_v232_ds` = ""). v23.3: cột **Bắt đầu** riêng `.v233-sd` (trước `.khm-date` / `.sr-date`, tiêu đề `.v233-th` trước "Deadline"; ẩn trên điện thoại) thay dòng "từ dd/mm"; ẩn `#v189-team` ("Xem cả key task": V189.on = mặc định phòng ban — Management bật, nơi khác tắt — đặt trước mỗi lần vẽ); `.khm-status` lề trái; lưới 11 cột `14px 34px 96px name result 78px 60px 60px 146px 108px 16px`. Kéo sub-task: `pointerdown` (capture) trên `.sr-main>.sr-no` / `.sr-dot` ⇒ phát lại vào `.v210-grip` của dòng (bộ kéo v21.0); `body.v210-dragging *` không bôi đen chữ.
- **v23.5 (10/12/2026, Giám đốc, khối `v234-css` (tên khối giữ v234) + `v234-js`, `window.V234`) — Gantt ở Cập nhật công việc**: nút `.v234-gb` trong `.v222-vw` (localStorage `mmh_v234_on`; `V222.list` / `cal` tắt Gantt).
  Sau mỗi `renderDetail` / `renderDetailList`, `collect()` đọc ĐÚNG các `.kt-panel` + `.sub-row` đang có trên danh sách (cùng bộ lọc / sắp xếp v23.2) ⇒ `#detail-list.v234-on` ẩn danh sách, thêm `.v234` (trái sticky STT · tên · PIC, phải lưới ngày).
  Thang `mmh_v234_sc` day 34px · week 15px · month 5px / ngày; khoảng = mọi thanh + khoảng lọc + hôm nay (≤ ±400 ngày quanh hôm nay). Thanh = start → effDate (thiếu start ⇒ chấm `.pt`), `<i>` = % (`ktProgress` / `subPct`), lớp `st-*` theo trạng thái, `.od` quá hạn;
  lưới ngày (z 0) nằm DƯỚI thanh, vạch hôm nay (z 2) trên. Bấm: sub ⇒ `c10Open`, Key task ⇒ `V229.key`. Gập Key task `mmh_v234_gc`. Thử: `tools/guide/t234.js`. Tour `gantt`.
- **v23.6 (11/12/2026, khối `v236-css` + `v236-js`, `window.V236`) — Tiến độ công việc kiểu mới (theo 5 phương án Figma "Quản lý task + Gantt" 28/11/2026, người dùng chọn)**: `renderGantt` bọc ⇒ `#tab-gantt.v236`
  (Kiểu cũ: `localStorage.mmh_v236_off = 1` / link "Kiểu cũ", nút `.v236-back` quay lại). 3 màn (`mmh_v236_v`): **Tổng quan** (5 thẻ số lọc `G.cf`, mỗi dòng 1 Key task, thanh co theo khung, ◆ hạn, sọc đỏ phần trễ, biểu đồ Việc đến hạn theo tuần)
  · **Gantt** (cột Người · Bắt đầu · Kết thúc, nhóm `mmh_v236_grp` key | pic | type, thang `mmh_v236_sc`) · **Theo người** (4 tuần, xếp làn, dải số việc / ngày, ≥ 3 = dồn việc). Bấm việc ⇒ khung chi tiết `#v236-pn`
  (tab Tổng quan · Việc con · Hoạt động = `S.activityLog` · Tệp = link trong kết quả; ↑ ↓ / Esc). Trạng thái tự tính `subSt` / `keySt`: Trễ n ngày · Có rủi ro (% < mức đáng lẽ đạt − 15, hoặc ≤ 2 ngày tới hạn mà < 80%)
  · Đúng tiến độ · Sắp bắt đầu · Xong; vạch đen = mức đáng lẽ đạt hôm nay. Lọc dùng chung `S.ganttTypes` / `S.ganttPics` / `S.ganttQ` / khoảng thời gian; lọc nhanh `G.qf` (me · risk · soon).
  **Kéo thả (máy tính, `.dg[data-dg]`)**: thanh sub-task (dời cả / 2 mép) ⇒ `v10SaveFields` start + revised; ◆ nhóm Key task ⇒ `updateKey` (revised nếu đã có, không thì planned) + `localPatchKey`; thả là lưu, `#v236-undo` Hoàn tác 9 giây.
  Dời hạn muộn hơn ⇒ lớp DLX (v21.0) tự trả hạn cũ + mở hộp Xin gia hạn. Không kéo: việc Xong / Huỷ / đồng bộ, người không có quyền (`canEditPic` / `canAssign`). Điện thoại: thẻ `.v236-mc`, không kéo thả.
  Test + ảnh: `NODE_PATH=$(npm root -g) node tools/guide/t236.js [--shots]` (dữ liệu `tools/guide/rv236_data.js`; trang tự tải lại 1 lần sau đăng nhập giả ⇒ chờ 8 giây; chặn `sw.js` bằng `serviceWorkers:'block'`). Tour `tiendo`.
- **v24.0 (18/12/2026, khối `v240-css` + `v240-js`, backend Training Hub v3.83 `RH_Claim.gs` + marketing `MMH_MonthClaim.gs`) — CLAIM: khiếu nại chất lượng sản phẩm theo MMHSOP_008 R7 (người dùng yêu cầu)**:
  nút `#v240-cl` trong `#tb-tools` (chỉ Product Team Leader Giang, Đàm Hà, Head of Department, Director, Admin — `maybe()` lọc ở máy, máy chủ kiểm lại; số = hồ sơ chờ tôi, nền cam = có hồ sơ quá hạn; điện thoại: ⋯ ▸ Claim)
  ⇒ khung toàn màn hình `#v240-ov`: Hồ sơ (5 ô số lọc, danh sách + chi tiết: tiến độ 6 bước, nút theo bước đang chờ, tải file vào thư mục con, nhật ký, ghi chú) · Tạo Claim · Báo cáo tháng (clmMonth).
  Lệnh: `AUTH.call("clm…")` (tk tự gắn), tải file POST `clmUpload`. Link `#claim` / `#claim=<mã>` (email; vé `&lk=` do khối v23.7 xử lý trước). `window.V240` (open / close / load / state). Key task "yyyyMM_Claim" trong Báo cáo tháng do backend marketing tự ghi.
  Test + ảnh: `NODE_PATH=$(npm root -g) node tools/guide/t240.js [--shots]` (máy chủ giả = chính RH_Claim.gs của kho mmh-backend cạnh repo, chạy trong vm). Tour `claim`.
- **v24.2 (19/12/2026, sửa khối `v240-js`; backend Training Hub v3.85 `RH_Claim.gs` v1.1) — Claim theo MMHSOP_008 R7 bản 19/12**: 5 bước (`STEPS`, `NS` = 5; đóng = 6) — Điều tra gộp nội bộ / MANI HQ (Bước 3), Phương án Bước 4, Đóng Bước 5.
  Nhánh `ops` (lỗi tại MMH, hàng tồn NPP, MMHSOP_002) ⇒ **Purchasing & Sales Support Executive** (`me.pss`, Dam Viet); `ra` = RA MMH (Đàm Hà). Không ghi tên người trên chữ giao diện của luồng. Thử: `t240.js` (thêm luồng 5 bước + hồ sơ cũ tự đổi số bước + Dam Viet).
- **v24.3 (19/12/2026, sửa khối `v240-js`; backend Training Hub v3.86 `RH_Claim.gs` v1.2) — Claim theo MMH-SOP-008 bản chốt (slide họp MANI HQ)**: mã quy trình **MMH-SOP-008**; nhánh `ops` = **khiếu nại giao hàng**
  (giao sai, thừa, thiếu so với đơn đặt hàng, hàng hư hỏng) ⇒ **MMH Sale Support** theo mục 4.1 (khoá vai trò vẫn `pss`, Dam Viet); `prod` = khiếu nại chất lượng (mục 4.2, PTL). Bỏ MMHSOP_002 / Purchasing & Sales Support Executive. Tiêu đề khung "Claim · khiếu nại". Thử: `t240.js` (ảnh ⇒ `updates/v24.3/`).
- **v24.5 (26/12/2026, sửa thẳng `openSendReport` / `selReportOpt`; backend `MMH_ReportFmt.gs` ở 8 backend) — báo cáo tuần 1 kiểu cho mọi nhóm**: email + PDF cùng 7 cột, chữ của mẫu tiếng Anh, họ tên đầy đủ từ cột FullName của RH_Users (xem CLAUDE.md mmh-backend 26/12/2026).
  Hộp Gửi báo cáo tuần chọn sẵn **Gửi chính thức cho team** (`dept`), nút `#sr-btn` đổi chữ theo lựa chọn; trước đó chọn sẵn Gửi thử ⇒ chị Hòa tự gửi tiếp bản "(test)" từ hộp thư riêng, hệ thống không ghi nhận. Thử: `NODE_PATH=$(npm root -g) node tools/guide/t245.js [--shots]`.
  **Việc tuần này phải cập nhật + kế hoạch tuần sau phải đủ ngày** (`v245-css` + `v245-js`, `window.V245`; máy chủ `MMH_ReportReady.gs` + `MMH_PlanGap.gs`): gửi chính thức trả `NEED_UPDATE` / `DAY_GAPS` (`upd`, `next`) ⇒ hộp liệt kê từng việc (sửa kết quả / trạng thái / % ngay trong hộp, `updateSub` ghi thẳng backend phòng ban của việc) và từng ngày thiếu, Thêm việc (`c10Add`) xong tự quay lại, Kiểm tra lại và gửi (chờ `OUTBOX` lưu xong). `apiPost` lỗi nay kèm `e.data` = phản hồi máy chủ.
- **v24.6 (26/12/2026, sửa khối `v245-js`; backend `MMH_ReportReady.gs` v1.1)**: việc kéo dài (`why:"old"`) — hộp hiện kết quả cũ + ô "Kết quả tuần này" bắt buộc ⇒ nối `[Cập nhật dd/mm] …` vào ô kết quả. Chỉ đổi % / trạng thái không tính. Thử: `t245.js`.
- **v24.7 (27/12/2026, khối `v245-js` ▸ `G.opt`)**: Gửi thử báo cáo tuần cũng bị chặn khi còn thiếu (máy chủ trả cùng mã); hộp thiếu gửi lại đúng cách đang chọn. Thử: `t245.js`.
- **v25.0 (28/12/2026, Giám đốc yêu cầu) — GỘP MANAGEMENT VÀO BACK OFFICE + VIỆC GIAO CHÉO**: app chỉ còn 2 phòng `marketing` · `backoffice` (`GAS_URLS`, `SOURCE_META`, `PERM.FEAT`…); máy đang nhớ `management` ⇒ `savedSrc` mở `backoffice`;
  link email cũ `#task=management:<số>` ⇒ backend backoffice `mgMap` đổi sang số mới, `#quahan` / `#dlr` / `#apv=management…` ⇒ backoffice; lệnh ghi cũ còn trong OUTBOX ⇒ backoffice. Mang tài sản ra ngoài (`ao*`) gọi backoffice.
  **Việc giao chéo (`fx-css` + `fx-js`, `window.FX`, ngay sau khối GAS_URLS; backend `MMH_CrossTask.gs` ▸ `crossTasks {home, since}`, 60 giây / lần, đệm `localStorage.mmh_fx_<src>_v1`)**: việc của file phòng kia có người phòng đang mở phụ trách được ghép vào `S.keyTasks`,
  KHÔNG chép sang file mình. Số có tiền tố `B168.2` (Back Office) · `M35.1` (Sales & Marketing) vì 2 file trùng số; `k.__fx` = phòng gốc, `fxN` / `fxPct` = số sub + % thật của cả key. **Lệnh ghi mới phải đi qua `apiPost` / OUTBOX (tự gọi `FX.route`: bỏ tiền tố, đổi sang backend phòng gốc)**;
  gọi thẳng backend thì dùng `FX.srcOf(no)` + `FX.raw(no)`. Đếm việc theo phòng ⇒ bỏ `k.__fx` ở phòng không phải phòng gốc (xem `scanMyTasks`). Chuyển sub-task chỉ trong cùng 1 file.
  "Xem cả key task" mặc định chỉ bật cho Giám đốc ở Back Office. Thử: `NODE_PATH=$(npm root -g) node tools/guide/t250.js [--shots]`.
- **v25.2 (29/12/2026, khối `v252-css` + `v252-js`; `hopdk/hopdk.js` + `giaoviec/giaoviec.js` GIỐNG HỆT MMH-CRM — sửa 1 nơi chép sang nơi kia, tăng `?v=`; backend Training Hub `RH_Meeting.gs` · `RH_MeetFollow.gs` · `RH_CrmAssign.gs` v2.0) — HỌP ĐỊNH KỲ + VIỆC CẦN FOLLOW (Giám đốc yêu cầu)**:
  ① Meeting 1 / 2 của nhóm + MMH Monthly Meeting có sẵn mỗi tháng = Key task ảo (`vSrc:"meet"`, `__hdk`, số `H<nhóm>-<yyyyMM>-<lần>`) ghép ở `setKeyTasks`, không ghi sheet WEEKLY; bấm ở đâu cũng `HOPDK.open`. Thêm Key task / sub-task tên họp nhóm, họp công ty ⇒ `HOPDK.guard` chặn (họp NPP, đối tác vẫn thêm được). Số hiện trên dòng: H1 · H2 · HM (không dùng chữ M vì M35.1 là việc của Sales & Marketing, v25.0).
  ② Người ghi note: hộp rộng (note trái; ngày, người tham dự, việc cần follow phải) ⇒ Lưu ⇒ Gửi email cho người phụ trách. Việc giao có luôn ở danh sách PIC (`__act`), PIC bấm Cập nhật (deadline, tiến độ, kết quả).
  ③ Nút `#tt-at` = **Việc cần follow** (`GVIEC`: việc được giao · follow-up từ cuộc họp · Tôi đã giao · Giao việc mới, ai cũng giao được cho nhau, đề xuất lại hạn). Link `#hdk=…`, `#asg[=id]`. ④ Biên bản họp cũ (tab `meet`) bỏ khỏi giao diện, mục đó mở danh sách Họp định kỳ; dữ liệu cũ vẫn ở sheet.
  Thử: `NODE_PATH=$(npm root -g) node tools/guide/t252.js [--shots]` (chạy mã máy chủ thật của kho mmh-backend cạnh repo trong vm). Tour `meet`, `assign`.
- **v25.3 (29/12/2026) — app đã cài mở nhầm app khác (người dùng báo: mở MMH CRM lại ra Report Hub)**: `"id": "./"` trong `manifest.webmanifest` được Chrome tính theo GỐC tên miền ⇒ mọi app khai như vậy có chung mã nhận dạng `https://manimedicalhanoi.github.io/`, cài app sau đè lên app trước.
  **Mã nhận dạng phải là đường dẫn đầy đủ của app** (`"/MMH-Report/"`, `"/MMH-Report/mgm2026/"`) hoặc không khai. App đã cài từ trước vẫn mở được; máy bị nhầm thì gỡ rồi cài lại 1 lần (không tích ô xoá dữ liệu duyệt web: ô đó xoá cả đăng nhập và việc đang chờ gửi).
  Khung hướng dẫn cài dùng `div.v212-app` vì `<html>` cũng mang lớp `v212-app` khi mở bằng app đã cài (trước đó mọi chữ đậm trong app nhảy dòng, cỡ 16 px). Thử giao diện app đã cài: CDP `Emulation.setEmulatedMedia` display-mode = standalone.
- **v25.4 (29/12/2026, `hopdk.js` v1.2 + khối `v252-js`; backend `RH_MeetFollow.gs` v1.1, `MMH_Meeting.gs` v1.1) — việc giao sau họp = KEY TASK của người phụ trách (người dùng yêu cầu)**: form ghi note: mỗi dòng = tên việc + TÍCH một hoặc nhiều người (`rowsOf` / `flat`: lưu mỗi người 1 việc, mở lại gộp cùng tên thành 1 dòng; người đã điền deadline / đã xong không bỏ tích được).
  `HOPDK_CFG.actKey` ⇒ `HOPDK.keys` trả mỗi việc thành Key task ảo riêng (`__act`, số `H<nhóm>-<yyyyMM>-<lần>.<k>`, nhãn SAU HỌP), không còn là sub-task của cuộc họp. Chưa chia nhỏ ⇒ `selfTask`; người phụ trách thêm sub-task trong hộp Cập nhật (`subs` [{n, d, s}], số `….<k>.<j>`, `__subi`).
  Vẫn không ghi vào sheet WEEKLY; mọi nút sửa đều mở `HOPDK.open`. CRM không đặt `actKey` ⇒ giữ dạng sub-task dưới cuộc họp (Sales chỉ có Key task cố định). Thử: `t252.js`.
- **v25.5 (29/12/2026) — TRANG MỚI: màn hình mở đầu của Report Hub (`trang/`, người dùng duyệt bản mẫu dữ liệu thật rồi yêu cầu đưa vào app, cùng cách Trang Sales của CRM v42.0)**: `trang/trang.js` (lớp phủ `#tr`, Shadow DOM, z-index 690, `window.TRANG`) · `trang/viec.js` (`TRV`: 72 loại việc + đoán loại theo tên)
  · `trang/ic.css` (biểu tượng: Fluent UI System Icons bản màu, MIT, + hình tự vẽ, lớp `.v-<mã>`) · `trang/trang.css` · `trang/en.js` (`TRE`: chữ tiếng Anh, khoá = đúng câu tiếng Việt trên màn hình) · `trang/img/`. Đổi file nào trong `trang/` ⇒ tăng `VER` trong trang.js + `?v=` ở cuối index.html.
  5 mục: Việc (danh sách theo ngày + lịch Tuần / Tháng + thẻ cập nhật bên cạnh) · Sự kiện | Key task | Đội (theo `kind()` mkt | bo | mgr) · Theo dõi · KPI · Thêm (mọi màn hình cũ). Điện thoại: thanh dưới, thẻ cập nhật trượt lên.
  **Chỉ là MÀN HÌNH**: đọc `S._allKeys` / `S.keyTasks`, ghi bằng `apiPost` / `doAddKey` / `doAddSub` / `DLX.req` ⇒ hàng đợi OUTBOX, quyền sửa, luật xin gia hạn, bộ lọc xem không đổi. Đổi luật nghiệp vụ thì sửa hàm chung, không viết lại trong `trang/`.
  Mở mặc định cho mọi người; nút **Giao diện cũ** ⇒ `localStorage.mmh_tr = '0'`, nút **Trang mới** (`#tr-btn`, điện thoại `#tr-fb`) mở lại. Mở một màn cũ từ trang mới ⇒ `leave(f)`; hộp nổi của app cũ phải có z-index > 690 (thấp hơn thì thêm vào khối `ST` của trang.js như `#cal-app`, `#mc`).
  **Loại việc**: chọn 1 lần, lưu cột "Loại việc con" của sheet WEEKLY (trường `wk`, backend `MMH_WkKind.gs`), chưa chọn thì đoán. Xong ⇒ chờ 6,2 giây mới gửi (Hoàn tác, `HOLD`); đang chờ thì `ASG.reconcile` không báo người giao. Việc kéo dài ⇒ nối "[Cập nhật dd/mm] …" như v24.6.
  Giám đốc: đọc thêm trọn file phòng kia (`xLoad`, số có B / M). Quản lý xem cả nhóm / từng người (`TEAM`, `GRP`), nhân viên chỉ thấy việc của mình. KPI đọc `KPI_H` (rhKpi), không tự tính lại điểm.
  Thanh trên cùng của giao diện cũ: dưới 2100px các nút trong `#tb-tools` chỉ còn biểu tượng, dưới 1560px nút ít dùng nằm trong ⋯ (trước đó tràn 470px ở màn 1440px nên không thấy tên người dùng).
  Bài thử màn hình CŨ: `mock.js` tự đặt `window.__TR_OFF`; muốn trang mới thì `M.install(p, {tr:1})` + `db255.js` (máy chủ giả có trạng thái). Thử: `NODE_PATH=$(npm root -g) node tools/guide/t255.js [--case vai|ghi|them|cu|kpi|en|loi] [--w 390] [--shots <thư mục>]`, ảnh phát hành `--case anh`. Tour `trangmoi` (phần tử trong Shadow DOM: `tr(sel)` / `tra(lệnh, giá trị)` trong tours.js).
- **v25.6 (29/12/2026, sửa thẳng `trang/`, người dùng góp ý trên bản v25.5: "KPI chưa hiện hết, nhớ cả Key behavior", "lịch chiếm quá nhiều diện tích, để phần lớn cho cập nhật và thông tin task")**:
  ① Thanh KPI trên cùng = MỌI chỉ tiêu có trọng số của người đó (`kbar`, trước chỉ 3 mã có số trong tháng): tháng này, chưa có số thì tháng gần nhất đã có (ghi T11…); mã L3 tên là **Key behavior**. Bấm ⇒ `kpo` mở đúng chỉ tiêu ở trang KPI.
  Không đủ chỗ thì bỏ chữ ngày (`.k1`), vẫn không đủ thì xuống hàng riêng (`.k2`); điện thoại là dải cuộn ngang. Người nhiều nhất 10 đến 12 mã, thêm gì vào thanh trên cùng phải chụp lại với Thuong (10 KPI) ở 1440, 1366, 1280, 1100, 390.
  ② Trang Việc trên máy tính: `foc()` = cột trái (dải tuần + loại việc dạng biểu tượng + danh sách) và THẺ LỚN chiếm phần còn lại, luôn có sẵn 1 việc (`auto1`, chọn lại khi dữ liệu về thêm cho tới lúc người dùng chạm vào trang). Thẻ ≥ 700px chia 2 phần: cập nhật · thông tin Key task (container query).
  `S.big` (nút Lịch lớn) = lịch tuần / tháng như v25.5, thẻ 428px bên cạnh. Cả nhóm (`gv()`) = bảng người theo ngày; bấm việc ⇒ `gs()`: thẻ lớn thay bảng, đóng thì về bảng. Việc của người khác vẫn thấy trạng thái, tiến độ, kết quả.
  Vì luôn có việc đang chọn nên `S.sel` khác rỗng KHÔNG còn nghĩa là "đang mở thẻ": nút Quay lại, Esc phải kèm `!foc()`. Kiểm thử thêm: `t255.js --case bo`; ảnh thông báo: `--case anh6`.
- **v25.7, v25.8 (29/12/2026, người dùng: "bấm Giao diện cũ thì không thấy chỗ nào để chuyển lại")**: công tắc **Giao diện 1 | Giao diện 2** cạnh logo ở CẢ HAI giao diện (`#tr-sw` trong `#topbar`, `.swl` trong trang mới; ≤ 1500px rút thành "Giao diện [1 | 2]"). Giao diện 1 = trang mới (`trang/`), Giao diện 2 = app trước đây; trên màn hình KHÔNG gọi là Mới, Cũ (người dùng yêu cầu), đặt cùng vùng màn hình để bấm qua lại không phải tìm.
  Đã bỏ nút `#tr-btn` trong `#tb-tools` và nút Giao diện cũ ở chân cột trái. Điện thoại (≤ 900px): nút nổi `#tr-fb` "Giao diện 1" ở app trước đây, mục Thêm ▸ Giao diện 2 ở trang mới. Việc được giao trong danh sách ghi "Được giao việc bởi <tên>" (người dùng chốt chữ này). Thử: `t255.js --case cu`.
- **v25.9 (29/12/2026, người dùng: "không cần nhìn thấy list task của người khác, chỉ có task mình tạo, task được giao, và show là nằm trong key task nào")**: trong `trang/trang.js`, `my(t)` = mình phụ trách | Key task của mình hoặc do mình tạo (`myKey`) | việc mình tạo cho người khác (`made`: nhật ký "thêm sub-task", `ASG.map`, bộ nhớ máy `mmh_tr_mk_<PIC>`).
  `keyL(k)` = việc trong Key task được hiện ở màn hình đang mở; **chỗ mới liệt kê việc của một Key task ⇒ dùng `keyL` / `my`, không dùng thẳng `k.L`**. Thẻ việc: "Nằm trong Key task …", danh sách chỉ khi có từ 2 việc của mình; đếm n/m và thanh tiến độ chỉ hiện với chủ Key task.
  Quản lý vẫn xem được việc người khác khi tự chọn: tên người / Cả nhóm ở trang Việc, chip Cả đội ở trang Sự kiện, trang Đội, nút "Xem n việc của người khác" trong hộp Key task. Nhân viên không có các lối này, ô tìm cũng chỉ ra việc của mình. Thử: `t255.js --case rieng`.
- **v26.0 (29/12/2026, người dùng: "hình ảnh sản phẩm dựng theo bao bì mới (MMG), lấy tượng trưng theo nhóm sản phẩm, không phải một sản phẩm cụ thể")**: ảnh thẻ Sự kiện + KPI hỗ trợ sản phẩm = 10 ảnh nhóm `trang/img/sp-<nhóm>.webp` (780×300, nền trong): composite · bond · bleach · jizai · file · bur · dao · chi · manipler · dental.
  `PIMG` / `pimg(tên)` trong trang.js chọn ảnh theo tên sản phẩm của sự kiện, không khớp nhóm nào thì hiện biểu tượng lịch. Dựng bằng Blender từ kho 3D của skill mmh-product-film: `tools/anh/nhom.py <nhóm> <ra.png> 1040 96` rồi `nen.py` (cách cài: tài liệu của skill). Thêm nhóm mới: thêm hàm trong nhom.py + dòng trong `PIMG`. Thử: `t255.js --case anhsp`.
  CRM (`MMH-CRM/hom/img/p-micro|flow|bond|bleach.webp`, khung vuông, cảnh `*_v` trong nhom.py) cũng đã đổi sang bao bì mới từ CRM v42.6.
- **v26.1 (29/12/2026, người dùng yêu cầu) — buổi đào tạo, việc theo khoảng thời gian, Theo dõi, Họp, quyền sửa (`trang/`, `hopdk/hopdk.js` v1.3, `giaoviec/giaoviec.js` v1.1; 2 file sau GIỐNG HỆT MMH-CRM)**:
  ① **Buổi đào tạo**: thẻ buổi (`D:<sid>`) ghi kết quả, bấm Xong ⇒ `rhSaveSession {sid, status, summary, sum0}` qua hàng chờ riêng `localStorage.mmh_tr_dt_<PIC>` (cùng rid, tự gửi lại). Buổi trùng việc con (`TRV.capDt`: cùng trainer, cùng ngày, tên giống) chỉ hiện việc con, `t.ss` = buổi; bấm Xong ghi cả Sheet lẫn Training Hub. Báo cáo tuần không ghi buổi đó lần nữa (`V184.own`).
  ② **Khoảng thời gian** `S.rg` = '' (theo ngày) | w | m | a | x (`S.ra`, `S.rz`), nhớ `mmh_tr_rg`; việc quá hạn luôn lên đầu, việc xong gộp ở cuối.
  ③ **Quyền**: `canEditPic(pic)` = đúng người ở ô PIC, kể cả với quản lý, Admin; ô trống hoặc người đã nghỉ ⇒ người có canAssign (cùng luật máy chủ). Trong `trang/`: `ed(t)`; mọi lệnh ghi đi qua `put` / `putX` nên tự chặn. Việc của người khác chỉ có Nhắc, Giao việc. Xoá Key task: người phụ trách, và không còn việc của người khác. CRM CHƯA áp dụng luật này.
  ④ **Theo dõi** `S.fs` = m (giao cho bạn: RH_Assign + CRM_Assign + việc sau họp + việc trong Key task của đồng nghiệp) | b (bạn đã giao, theo từng người) | a (xin duyệt).
  ⑤ **Họp** (mục riêng ở cột trái, `S.pg = 'mt'`): từ 01/2027, meeting note không tính hạn. Người dùng chốt: MỘT ô ghi rộng, chia TAB, KHÔNG chia theo từng người. Họp công ty = tab phòng ban (việc cần làm chỉ chọn người phòng đó; Nội dung chung chọn cả công ty); họp nhóm = hạng mục công việc.
  Sửa tên tab, người phụ trách, loại Key task của từng tab ở `hopdk.js` ▸ `CAT` · `OWN` · `KTY`. Marketing: Dự án, Sự kiện (Thuong) · Marketing online (Minh Trang) · Thiết kế (Duc Anh) · Quà tặng, vật phẩm (Trang) · Đào tạo, Cải tiến hệ thống, Sản phẩm và claim (Giang). Thêm việc ở tab nào thì tích sẵn người phụ trách tab đó.
  `mtKs` hiện Key task đang chạy của hạng mục (theo cột Type của Key task) để rà khi họp, nhóm MKT và BO. Lưu vẫn là 1 đoạn chữ: `■ <tên tab>` mở đầu mỗi phần, việc nhớ tab bằng `[<tên tab>]` ở đầu cột Work.
  Thử: `t255.js --case dt | kho | quyen | theo | hop | en2`, `t252.js` (ngày giả 25/01/2027); ảnh thông báo `--case anh10`.
- **v26.2 (29/12/2026, `hopdk/hopdk.js` v1.4 GIỐNG HỆT MMH-CRM v42.7; backend `RH_MeetFollow.gs` v1.2) — Gửi meeting note (người dùng yêu cầu)**: lưu xong bấm Gửi meeting note ⇒ To mọi người tham dự, CC trưởng phòng + Giám đốc, chủ đề tiếng Anh, nội dung tiếng Việt trang trọng; cuộc họp lần 2 của nhóm trong tháng nối vào email lần 1.
  Gửi qua hàng chờ mmh.notify nên tới nơi sau khoảng 1 đến 2 phút. Bản ghi dở: `HOPDK.draft` lưu trên máy sau 0,5 giây và ngay khi trang bị ẩn (`mtFlush`: pagehide, visibilitychange); chưa đồng bộ giữa các máy. Sửa note sau khi gửi ⇒ nút Gửi lại nổi bật, ghi "Có thay đổi sau lần gửi" (so `item.at` với giờ gửi ở `item.mail`).
- **v26.3 (31/12/2026, `trang/thang.js` = `window.TRM`; backend marketing `monthResolveRow`) — BÁO CÁO THÁNG trong Giao diện 1 (người dùng yêu cầu: mỗi người thấy rõ kết quả, cập nhật được ngay khi trình bày)**: mục `mr` ở cột trái (điện thoại: Thêm ▸ Báo cáo tháng), dữ liệu `S.monthly` như trang cũ.
  `TRM.doc(chữ)` chia đoạn báo cáo thành ô số, phần đánh số, gạch đầu dòng theo SỐ DÒNG gốc, không bỏ chữ nào ⇒ bút ở từng phần chỉ thay đúng các dòng đó. Ô số so với cùng nhãn của tháng trước. **Đổi luật tách ⇒ phải chạy lại phép thử "không mất chữ" trong case `thang`.**
  Trình bày = toàn màn hình (← → PageUp / PageDown, A− A+, Esc), đi lần lượt theo danh sách đang xem; sửa ngay tại đó, Ctrl+Enter để lưu. Chỉ người ở ô PIC sửa (`canEditPic`, `mCanEdit` nay dùng chung). Sheet vừa có người đổi ⇒ hỏi trước khi ghi đè; bản ghi dở `mmh_tr_mr_<PIC>`.
  Mục có dòng đầu "tự động từ …" (Training, Claim): lưu trên app thì bỏ dòng đánh dấu ⇒ hệ thống thôi ghi đè. Lệnh ghi gửi kèm `expect` (tên mục gốc) + `month`. Giao diện 2 giữ nguyên trang cũ.
  Thử: `t255.js --case thang | thang2 | thang3 | thang4`; ảnh thông báo `--case anh12`.
- **v26.4 (31/12/2026, sửa khối `v236-js`, Giám đốc báo "đã sửa hạn mà cứ báo trễ")**: Tiến độ công việc lấy ngày bắt đầu làm hạn khi sub-task / Key task chưa điền hạn ⇒ báo "Trễ 149 ngày" sai. Nay `due0(o)` = hạn thật (null = chưa có);
  **tính trễ chỉ dùng `due0`, `sp()` chỉ để vẽ thanh** (chưa có hạn ⇒ vẽ tới hạn Key task `_kd`; hạn < ngày bắt đầu ⇒ đảo khi vẽ). Khung chi tiết nêu tên sub-task đang trễ / rủi ro và số liệu của chính nó. Thử: `tools/guide/t264.js` + `t236.js` (nay tự mở quyền `canEditPic` để thử kéo thả).
- **v26.5 (31/12/2026, khối `v236-js` + `noDue` / `noDueTag` cạnh `effDate`, Giám đốc yêu cầu; CHỈ Giao diện 2 — Giám đốc nói Giao diện 1 chưa duyệt, không sửa `trang/` khi chưa được bảo)**: việc mở chưa có hạn ⇒ nhãn cam **Chưa có hạn** (Tiến độ, Cập nhật công việc, hộp Key task),
  lọc nhanh `G.qf="nd"`, khung chi tiết có ô ngày + Lưu hạn (PIC) hoặc Nhắc (người khác); `subInRangeStrict` luôn hiện việc này khi khoảng đang xem chứa hôm nay. **Hạn Key task đã cũ** (`keyStale`: hạn key đã qua, mọi sub còn mở đều có hạn và chưa tới hạn) ⇒ Tiến độ tính theo hạn sub muộn nhất, không đỏ,
  nhắc sửa hạn + nút `kfix`. Nút Quá hạn và email 7:00 vẫn đếm theo hạn ghi trên Key task. Thử: `t264.js`.
- **v26.6 (31/12/2026, nhân sự MKT báo "chọn Completed mà cứ về To Do")**: key đã Completed mà sub còn mở đều là bài đăng / việc sự kiện tự chèn (`isEvAppSync`) ⇒ `ktKeep(k)` giữ Completed 100% ở `ktStatus` / `ktProgress`; nút ✓ Hoàn thành (`V221`) bỏ qua các sub này
  và ghi thẳng dòng key sau cùng (`saveKeyDone`). Máy chủ marketing cùng luật (`syncKeyRollup`, `doneStampOnEdit`, xem CLAUDE.md mmh-backend 31/12/2026 (3)). Thử: `tools/guide/t266.js [--anh <tệp.jpg>]`.
- **v26.7 (31/12/2026, tên khối giữ số v266: `v266-css` + `v266-js`, `window.V266`, Giám đốc yêu cầu; CHỈ Giao diện 2)**: ① thiếu thông tin ⇒ không cho tạo: `gate()` bọc `saveAddKey` / `saveAddSub` / `c10AddSave` (Key task: tên, loại, PIC, bắt đầu, hạn; sub-task trừ loại) + lớp cuối `doAddKey` / `doAddSub`
  (bỏ qua `__auto` và khi Giao diện 1 đang mở); `saveEditKey` / `saveEdit` không lưu khi việc còn mở mà trống PIC / hạn; hộp sửa của việc trống PIC hiện "Chọn PIC" (trước đó tự chọn người đầu danh sách). ② Nút `#v266-btn` **Thiếu thông tin n** + bảng `#v266-box` (`V266.scan`: n = việc người đang dùng sửa được, theo `canEditPic`;
  quản lý thấy thêm việc thiếu hạn của nhân sự, `V266.remind` soạn 1 email / người). ③ Thẻ `#v266-toast` 1 lần / ngày (`mmh_v266_d:<pic>`). Chưa chặn ở máy chủ: dòng gõ thẳng trên Google Sheet vẫn thiếu được, app chỉ nhắc. **Lối tạo việc mới ở Giao diện 2 phải đi qua `doAddKey` / `doAddSub`.** Thử: `t267.js [--shots]`.
- **v26.8 (31/12/2026, khối `v268-css` + `v268-js`, `window.V268`, Giám đốc yêu cầu; backend `MMH_ReportReady.gs` v1.2 + `rfmtRich_`)**: không có kết quả thì nhắc và không gửi được báo cáo tuần. Câu nhắc "Điền: …" không tính là kết quả (`rrHint_` ở máy chủ, `V268.clean` ở app — cùng một luật), không hiện trong app, không in ra email / PDF.
  `V268.miss(from)` = việc của tôi trong tuần chưa có kết quả ⇒ thẻ `#v268-toast` (T5–T7, 1 lần / ngày, từ tuần 04/01/2027; đã gửi chính thức tuần đó ⇒ thôi nhắc, `mmh_v268_sent:<PIC>`), dòng cảnh báo `.v268-w` trong hộp Gửi báo cáo tuần, `V245.open({only:1})` để điền. **Gợi ý nội dung (`V268.hint`) chỉ là placeholder / dòng chữ trên ô nhập, TUYỆT ĐỐI không ghi vào ô kết quả.** Thử: `t268.js [--shots]`.
- **v26.9 (01/01/2027, Giám đốc báo "ấn vào Key task mà không hoàn thành được" + "thanh bar trên che chữ Sales & Marketing"; CHỈ Giao diện 2)**: `V221.bar(k, fn)` = khối dùng chung ở khung chi tiết Tiến độ (`V236`) và hộp Key task (`V229.key`): nút **Hoàn thành Key task** (bấm 2 lần, `V221.done`; hộp Key task dùng `V229.done` để lưu luôn kết quả đang gõ),
  còn sub-task của người khác ⇒ liệt kê việc, người, %, hạn + **Nhắc** (`V221.remind`, thư soạn sẵn). Luật KHÔNG đổi: Key task chỉ xong khi mọi sub-task xong (máy chủ `syncKeyRollup` cũng tính vậy). Việc giao chéo còn sub ở phòng khác (`fxN`) cũng bị chặn.
  Cột trái: `--tb-h` không nhận số 0 (đo lúc còn màn đăng nhập ⇒ cột trái nằm sát mép trên), đo lại bằng ResizeObserver; đáy cột trái có dải trắng cho nút Hoạt động. Số quá hạn ở cột trái = `V211.count()`. CSS `font: … inherit` sai cú pháp (cả dòng bị bỏ): viết tách từng thuộc tính. Thử: `t269.js [--shots]`.
- **v27.0 (01/01/2027, Giám đốc yêu cầu; CHỈ Giao diện 2; khối `v270-css` + `v270-js`, `v271-css` + `v271-js`)**: ① mở Key task / sub-task ra là sửa tại chỗ: `window.V270` = bộ ô sửa dùng chung cho khung chi tiết Tiến độ (`V236`) và hộp Key task (`V229.key`).
  Gốc `[data-v270="k:<số>"|"s:<số>"]`, ô `[data-f]`, chữ đang sửa ở `V270.drafts` (vẽ lại nền hay lỡ đóng hộp không mất; `V270.drop` để bỏ). `V270.row(s)` = 1 sub-task sửa trên dòng, lồng trong gốc Key task; `V270.save("k:…")` kiểm MỌI dòng trước, 1 dòng sai thì chưa ghi gì.
  Sub-task và Key task chưa có sub-task ghi bằng `v10SaveFields`; Key task có sub-task ghi `updateResult` + `updateKey` (trạng thái, % tự tính nên không có ô). Quyền không đổi (`V270.can` = `canEditPic`): việc của người khác chỉ xem. Hộp Cập nhật nhanh có thêm ô PIC `#q10-pic`. Khung chi tiết không còn tab Việc con (nằm trong Tổng quan).
  ② Đầu trang Cập nhật công việc trên máy tính = 1 dòng `.v271-bar`: `tidy()` bọc `.detail-timerow` + `.detail-toolbar` (`display:contents`), phần ít dùng dời vào nút **Hiển thị** (`.v271-pop`). **Nút mới cho trang này: thêm vào `.v271-pop`, không thêm dòng mới trên đầu trang.** Điện thoại giữ `#v217-bar`.
  Thử: `t270.js [--shots]`.
- **v27.1 (01/01/2027, Giám đốc: "Họp định kỳ xóa đi, không thực hiện kiểu này")**: Giao diện 2 bỏ mục Họp định kỳ (cột trái, thanh dưới điện thoại, Lịch, ⋯, Ctrl+K, tour), không ghép Key task họp ảo, không chặn tạo việc tên là họp. Cờ `off()` trong khối HOPDK (index.html): Giao diện 2 ⇒ true; `window.__HDK_ON` chỉ cho bài thử.
  Giữ: việc đã giao sau họp (`__act`), link `#hdk=` trong email cũ, dữ liệu RH_Meetings. CHƯA đổi: Giao diện 1 (`trang/`), CRM, dòng họp trong email / PDF báo cáo tuần (`MMH_Meeting.gs`). Không thêm lại mục này khi chưa được yêu cầu. Thử: `t252.js`.
