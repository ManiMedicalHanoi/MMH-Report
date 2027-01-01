/* ══════ THÔNG BÁO CẬP NHẬT — MMH Report Hub ══════
   Mỗi lần sửa / thêm tính năng: thêm 1 mục MỚI LÊN ĐẦU mảng (quy trình chi tiết: CLAUDE.md).
   · id      : duy nhất, không đổi sau khi phát hành (PIC tick "Không hiển thị lại" sẽ ẩn theo id)
   · date    : YYYY-MM-DD — thông báo tự hiện khi đăng nhập trong 7 ngày kể từ ngày này
   · type    : "new" (tính năng mới) · "imp" (cải tiến) · "fix" (sửa lỗi)
   · img     : ảnh trong updates/<version>/ (đường dẫn tương đối từ index.html)
   · guide   : file PDF hướng dẫn chi tiết (docs/…) — tuỳ chọn
   · title   : chữ thuần (viết & bình thường, KHÔNG dùng &amp;) · summary / text: được phép dùng thẻ HTML đơn giản (<b>, <i>, <br>) */
window.MMH_UPDATES = [
  {
    id:"2027-01-01-v27.1", version:"v27.1", date:"2027-01-01",
    title:"Bỏ mục Họp định kỳ ở Giao diện 2",
    summary:"Cuộc họp không còn tự có sẵn trong danh sách việc. Cần theo dõi cuộc họp nào thì thêm như một việc thường.",
    items:[
      { type:"imp", icon:"✓", title:"Không còn mục Họp định kỳ", text:"Mục này đã bỏ khỏi cột trái và Lịch làm việc; <b>Cập nhật công việc</b> không còn dòng cuộc họp có sẵn. Việc đã được giao sau họp vẫn nằm trong danh sách của bạn, meeting note đã lưu không bị xoá.", img:"updates/v27.1/cot-trai.jpg" }
    ],
    en:{ title:"Regular meetings removed from Interface 2", items:[
      { title:"No more Regular meetings", text:"This item is gone from the left column and the Work calendar, and <b>Task update</b> no longer lists ready-made meetings. Tasks already assigned after a meeting stay in your list, and saved meeting notes are kept." }
    ] }
  },
  {
    id:"2027-01-01-v27.0", version:"v27.0", date:"2027-01-01",
    title:"Mở Key task ra là sửa được ngay, kể cả sub-task",
    summary:"PIC, ngày bắt đầu, hạn, tiến độ, trạng thái, kết quả sửa tại chỗ và lưu một lần. Trang Cập nhật công việc còn một dòng lọc, thấy được nhiều việc hơn.",
    items:[
      { type:"new", icon:"✓", title:"Sửa sub-task ngay trong Key task", text:"Bấm tên Key task, sửa thẳng trên từng dòng sub-task của bạn rồi bấm <b>Lưu</b> một lần cho tất cả. Việc của người khác vẫn chỉ xem.", img:"updates/v27.0/dong-sub.jpg" },
      { type:"new", icon:"✓", title:"Sửa ngay ở khung bên phải", text:"Ở <b>Tiến độ công việc</b>, bấm một Key task hoặc sub-task rồi đổi PIC, ngày bắt đầu, hạn, kết quả ngay trong khung. Bấm <b>Lưu thay đổi</b>, hoặc <b>Bỏ thay đổi</b> để về như cũ.", img:"updates/v27.0/khung.jpg" },
      { type:"imp", icon:"✓", title:"Cập nhật công việc gọn hơn", text:"Trên máy tính, khoảng thời gian, tìm kiếm, bộ lọc và cách xem nằm trên một dòng. Bấm <b>Hiển thị</b> để nhóm, thu gọn, sắp xếp, mở Tài liệu tham chiếu hoặc Nhắc việc ưu tiên. Số sub-task nay cùng kiểu chữ và thẳng cột với số Key task.", img:"updates/v27.0/dau-trang.jpg" }
    ],
    en:{ title:"Edit a Key task and its sub-tasks where you open them", items:[
      { title:"Edit sub-tasks inside the Key task", text:"Click a Key task name, edit your sub-tasks directly on their rows, then click <b>Save</b> once for everything. Tasks of other people stay read-only." },
      { title:"Edit in the right-hand panel", text:"In <b>Timeline</b>, click a Key task or sub-task and change the PIC, start date, deadline or result in the panel. Click <b>Save changes</b>, or <b>Discard</b> to go back." },
      { title:"A shorter Task update page", text:"On a computer, the period, search, filters and views now sit on one line. Click <b>View</b> to group, collapse or sort tasks, open reference documents or set priority reminders. Sub-task numbers now line up with Key task numbers." }
    ] }
  },
  {
    id:"2027-01-01-v26.9", version:"v26.9", date:"2027-01-01",
    title:"Hoàn thành Key task ngay khi bấm vào",
    summary:"Bấm vào Key task có nút Hoàn thành. Nếu chưa hoàn thành được, app cho biết còn sub-task nào, của ai. Cột trái không còn bị thanh trên cùng che.",
    items:[
      { type:"new", icon:"✓", title:"Nút Hoàn thành Key task", text:"Ở <b>Tiến độ công việc</b>, bấm vào Key task của bạn rồi bấm <b>Hoàn thành Key task</b> hai lần để xác nhận. Các sub-task còn mở của bạn được hoàn thành cùng lúc. Nút này cũng có trong hộp Key task.", img:"updates/v26.9/hoan-thanh.jpg" },
      { type:"new", icon:"✓", title:"Biết Key task đang chờ ai", text:"Nếu còn sub-task của người khác chưa xong, app liệt kê từng việc, người phụ trách, tiến độ và hạn. Bấm <b>Nhắc</b> để mở thư soạn sẵn.", img:"updates/v26.9/con-viec.jpg" },
      { type:"fix", icon:"✓", title:"Cột trái hiện đủ phòng ban", text:"Ô <b>Marketing &amp; Sales</b> không còn bị thanh trên cùng che, nút <b>Hoạt động</b> không đè lên danh sách. Số việc quá hạn ở cột trái khớp với nút <b>Quá hạn</b>. Tên tháng và ngày trên biểu đồ Tiến độ không còn đè lên nhau.", img:"updates/v26.9/cot-trai.jpg" }
    ],
    en:{ title:"Complete a Key task right where you open it", items:[
      { title:"Complete Key task button", text:"In <b>Timeline</b>, click your Key task, then click <b>Complete Key task</b> twice to confirm. Your own open sub-tasks are completed at the same time. The button is also in the Key task box." },
      { title:"See who a Key task is waiting for", text:"If sub-tasks of other people are still open, the app lists each one with its owner, progress and deadline. Click <b>Remind</b> to open a ready-to-send email." },
      { title:"Left column shows every department", text:"<b>Marketing &amp; Sales</b> is no longer hidden behind the top bar, and the <b>Activity</b> button no longer covers the list. The overdue count on the left matches the <b>Overdue</b> button. Month names and dates on the Timeline charts no longer overlap." }
    ] }
  },
  {
    id:"2026-12-31-v26.8", version:"v26.8", date:"2026-12-31",
    title:"Có kết quả mới gửi được báo cáo tuần",
    summary:"App nhắc việc tuần này chưa có kết quả và cho điền ngay trong một hộp. Gợi ý nội dung chỉ hiện trên màn hình, không lưu vào kết quả.",
    items:[
      { type:"new", icon:"✓", title:"Nhắc việc chưa có kết quả", text:"Từ thứ Năm đến thứ Bảy, app nhắc mỗi ngày một lần khi còn việc của tuần chưa có kết quả. Bấm <b>Điền kết quả</b> để điền từng việc. Bắt đầu từ tuần 04/01/2027; đã gửi báo cáo thì không nhắc nữa.", img:"updates/v26.8/the-nhac.jpg" },
      { type:"imp", icon:"✓", title:"Chưa có kết quả thì chưa gửi được", text:"Hộp <b>Gửi báo cáo tuần</b> báo số việc còn thiếu. Bấm gửi khi còn thiếu, app liệt kê từng việc để điền rồi mới gửi, kể cả gửi thử.", img:"updates/v26.8/chan-gui.jpg" },
      { type:"imp", icon:"✓", title:"Gợi ý nên ghi gì", text:"Ô kết quả còn trống có dòng chữ mờ gợi ý theo loại việc. Chữ này mất khi bạn gõ và không vào báo cáo. Các câu bắt đầu bằng “Điền:” trên Google Sheet không được tính là kết quả.", img:"updates/v26.8/goi-y.jpg" }
    ],
    en:{ title:"Results are required before sending the weekly report", items:[
      { title:"Reminder for tasks without a result", text:"From Thursday to Saturday, the app reminds you once a day when tasks of this week have no result. Click <b>Fill in results</b> to complete them. Reminders start from the week of 04/01/2027 and stop once your report is sent." },
      { title:"No result, no report", text:"The <b>Send weekly report</b> box shows how many results are missing. If you click send, the app lists each task to fill in first. This also applies to test reports." },
      { title:"Hints on what to write", text:"Empty result fields show a grey hint based on the type of task. It disappears when you type and never goes into the report. Lines starting with “Điền:” in the Google Sheet do not count as results." }
    ] }
  },
  {
    id:"2026-12-31-v26.7", version:"v26.7", date:"2026-12-31",
    title:"Đủ thông tin mới tạo được việc",
    summary:"Giao diện 2 nhắc bổ sung việc chưa có PIC hoặc chưa có hạn, và không cho tạo việc khi còn thiếu thông tin.",
    items:[
      { type:"new", icon:"✓", title:"Nút Thiếu thông tin", text:"Bấm <b>Thiếu thông tin</b> trên thanh trên cùng (điện thoại: <b>⋯</b>), chọn PIC hoặc hạn ngay trong bảng rồi bấm <b>Lưu</b>. App nhắc mỗi ngày một lần cho đến khi điền xong. Việc chưa có PIC do người có quyền giao việc gán; quản lý xem được ai còn thiếu hạn và soạn email nhắc.", img:"updates/v26.7/thieu-thong-tin.jpg" },
      { type:"imp", icon:"✓", title:"Tạo việc phải đủ thông tin", text:"Khi thêm Key task cần đủ tên, loại việc, PIC, ngày bắt đầu, hạn; sub-task cần như vậy, trừ loại việc. Còn thiếu thì app tô ô cần điền và giữ nguyên phần đã nhập. Sửa việc đang làm cũng không để trống PIC hoặc hạn.", img:"updates/v26.7/chan-tao.jpg" }
    ],
    en:{ title:"Complete details required for every task", items:[
      { title:"Missing details button", text:"Click Missing details on the top bar (on phones: ⋯), choose the PIC or deadline in the list and save. The app reminds you once a day until everything is filled in. People who can assign tasks set the missing PIC; managers can see who still needs to set deadlines and write a reminder email." },
      { title:"No task without full details", text:"A new Key task needs a name, type, PIC, start date and deadline; a sub-task needs the same except type. If something is missing, the app highlights the field and keeps what you typed. Open tasks can no longer be saved without a PIC or deadline." }
    ] }
  },
  {
    id:"2026-12-31-v26.6", version:"v26.6", date:"2026-12-31",
    title:"Key task đã xong không bị chuyển về To Do",
    summary:"Marketing: chọn Completed cho Key task thì trạng thái được giữ, kể cả khi bài đăng sự kiện chưa tới ngày.",
    items:[
      { type:"fix", icon:"✓", title:"Giữ trạng thái Completed", text:"Trước đây Key task có bài đăng sự kiện tự thêm vào bị chuyển về To Do vì bài đăng chưa tới ngày. Nay chọn <b>Completed</b> trên Google Sheet hoặc trên app đều được giữ. Bài đăng vẫn do người phụ trách cập nhật riêng.", img:"updates/v26.6/key-xong.jpg" },
      { type:"imp", icon:"✓", title:"Nút Hoàn thành", text:"Key task chỉ còn bài đăng sự kiện tự động thì có nút <b>✓ Hoàn thành</b>. Còn sub-task khác chưa xong thì Key task vẫn tính theo sub-task." }
    ],
    en:{ title:"Completed key tasks no longer go back to To Do", items:[
      { title:"Completed stays Completed", text:"A key task with event posts added by the system used to go back to To Do because the posts were not due yet. Now <b>Completed</b> is kept, whether you choose it in the Google Sheet or in the app. The posts are still updated by their own person in charge." },
      { title:"Complete button", text:"When only automatic event posts are left, the key task shows <b>✓ Complete</b>. If other sub-tasks are still open, the key task follows them as before." }
    ] }
  },
  {
    id:"2026-12-31-v26.5", version:"v26.5", date:"2026-12-31",
    title:"Nhắc PIC điền hạn còn thiếu",
    summary:"Giao diện 2 cảnh báo việc chưa có hạn và Key task có hạn đã cũ, sửa được ngay tại chỗ.",
    items:[
      { type:"new", icon:"✓", title:"Cảnh báo việc chưa có hạn", text:"Vào <b>Tiến độ công việc</b>, bấm việc có nhãn cam <b>Chưa có hạn</b> (Key task ghi <b>Thiếu hạn</b>), chọn ngày rồi bấm <b>Lưu hạn</b>. Nút lọc <b>Chưa có hạn</b> gom mọi việc còn thiếu. Nhãn này cũng có ở Cập nhật công việc.", img:"updates/v26.5/chua-co-han.jpg" },
      { type:"fix", icon:"✓", title:"Hạn Key task đã cũ", text:"Key task quá hạn nhưng mọi sub-task còn lại vẫn trong hạn thì không báo đỏ nữa. App nhắc sửa hạn, người phụ trách bấm <b>Đổi hạn Key task</b> là xong.", img:"updates/v26.5/han-key-task.jpg" }
    ],
    en:{ title:"Reminders for missing deadlines", items:[
      { title:"Tasks without a deadline", text:"In Progress, click a task with the orange label, pick a date and save. The quick filter lists every task that still needs a deadline. The label also appears in Task updates." },
      { title:"Outdated Key task deadline", text:"A Key task past its deadline is no longer red when all remaining sub-tasks are still on time. The app asks the owner to update the Key task deadline, with one button to do so." }
    ] }
  },
  {
    id:"2026-12-31-v26.4", version:"v26.4", date:"2026-12-31",
    title:"Sửa báo trễ sai ở Tiến độ công việc",
    summary:"Key task không còn bị báo trễ vì một sub-task chưa điền hạn.",
    items:[
      { type:"fix", icon:"✓", title:"Sub-task chưa có hạn", text:"Trước đây màn Tiến độ lấy ngày bắt đầu làm hạn, nên sub-task chưa điền hạn bị tính trễ và kéo cả Key task trễ theo. Nay sub-task đó ghi <b>Chưa có</b> hạn và không bị tính trễ.", img:"updates/v26.4/tien-do.jpg" },
      { type:"imp", icon:"✓", title:"Nêu đúng việc đang trễ", text:"Bấm vào Key task đang trễ: khung bên phải ghi rõ sub-task nào trễ, trễ mấy ngày so với hạn của chính sub-task đó.", img:"updates/v26.4/viec-tre.jpg" }
    ],
    en:{ title:"Fixed wrong overdue status in Progress", items:[
      { title:"Sub-tasks without a deadline", text:"The Progress screen used the start date as the deadline, so a sub-task without a deadline was counted as late and made its Key task late too. It now shows no deadline and is not counted as late." },
      { title:"Shows which task is late", text:"Click a late Key task: the panel on the right names the late sub-task and how many days it is past its own deadline." }
    ] }
  },
  {
    id:"2026-12-31-v26.3", version:"v26.3", date:"2026-12-31",
    title:"Báo cáo tháng ở Giao diện 1",
    summary:"Xem kết quả tháng theo từng người, trình bày trên màn hình lớn và cập nhật ngay lúc đang trình bày.",
    items:[
      { type:"new", icon:"✓", title:"Báo cáo tháng", text:"Mục <b>Báo cáo tháng</b> ở cột trái (điện thoại: trong Thêm). Chọn của bạn, từng người hoặc cả nhóm. Số liệu có kèm số tháng trước để so sánh, kế hoạch tháng sau nằm ngay bên dưới.", img:"updates/v26.3/bao-cao-thang.jpg" },
      { type:"new", icon:"✓", title:"Trình bày", text:"Bấm <b>Trình bày</b> để mở toàn màn hình, chữ to. Dùng phím ← → để chuyển mục, <b>A−</b> <b>A+</b> để đổi cỡ chữ, Esc để thoát.", img:"updates/v26.3/trinh-bay.jpg" },
      { type:"new", icon:"✓", title:"Cập nhật từng phần", text:"Bấm bút ở phần cần sửa, kể cả khi đang trình bày. Gõ hoặc bấm micro để nói, bấm Lưu là cả nhóm thấy nội dung mới. Mỗi người chỉ sửa được mục của mình.", img:"updates/v26.3/sua-khi-trinh-bay.jpg" }
    ],
    en:{ title:"Monthly report in Layout 1", items:[
      { title:"Monthly report", text:"Open Monthly report in the left column (on phones: under More). View your own items, one person or the whole team. Figures show last month for comparison, and next month's plan is right below." },
      { title:"Present", text:"Click Present for a full screen view with large text. Use ← → to move between items, A− A+ to change text size, Esc to exit." },
      { title:"Update one section", text:"Click the pencil on the section you want to edit, even while presenting. Type or use the microphone, then Save. You can only edit your own items." }
    ] }
  },
  {
    id:"2026-12-29-v26.2", version:"v26.2", date:"2026-12-29",
    title:"Email meeting note",
    summary:"Lưu meeting note xong, bấm một nút để gửi mọi người tham dự. Mỗi nhóm một luồng email trong tháng.",
    items:[
      { type:"new", icon:"✓", title:"Gửi meeting note", text:"Lưu xong bấm <b>Gửi meeting note</b>. Email tới mọi người tham dự, CC trưởng phòng và Giám đốc, nội dung chia đúng theo các mục đã ghi. Cuộc họp thứ hai của nhóm trong tháng nối tiếp email thứ nhất.", img:"updates/v26.2/gui-meeting-note.jpg" },
      { type:"imp", icon:"✓", title:"Bản ghi dở", text:"Chữ đang ghi tự lưu trên máy bạn dùng, kể cả khi chuyển tab hoặc tắt trình duyệt. Mở lại cuộc họp là thấy, bấm <b>Lưu meeting note</b> thì mọi người cùng xem được." }
    ],
    en:{ title:"Meeting note by email", items:[
      { title:"Send the note", text:"After saving, click Send the note. All attendees receive it, with the head of department and the Director in CC, in the same sections you wrote. The second meeting of the month continues the first email." },
      { title:"Unfinished notes", text:"What you type is kept on your device, even when you switch tabs or close the browser. Reopen the meeting to continue. Others see it after you click Save meeting note." }
    ] }
  },
  {
    id:"2026-12-29-v26.1", version:"v26.1", date:"2026-12-29",
    title:"Buổi đào tạo, việc theo khoảng thời gian, Theo dõi và Họp",
    summary:"Cập nhật buổi đào tạo ngay trên thẻ, xem đủ việc cần làm theo tuần, tháng, và một mục Họp riêng để ghi meeting note.",
    items:[
      { type:"new", icon:"✓", title:"Kết quả buổi đào tạo", text:"Mở buổi đào tạo của bạn ở mục <b>Việc</b>, ghi kết quả rồi bấm <b>Xong</b>. Training Hub nhận luôn. Buổi đã có việc trong Key task thì chỉ hiện một dòng.", img:"updates/v26.1/buoi-dao-tao.jpg" },
      { type:"new", icon:"✓", title:"Việc theo khoảng thời gian", text:"Phía trên danh sách có <b>Theo ngày, Tuần này, Tháng này, Tất cả</b> và <b>Chọn ngày</b>. Việc quá hạn nằm trên cùng, việc đã xong gộp ở cuối.", img:"updates/v26.1/tat-ca.jpg" },
      { type:"new", icon:"✓", title:"Họp định kỳ và meeting note", text:"Mục <b>Họp</b> ở cột trái, áp dụng từ 01/2027. Thư ký ghi vào từng tab: họp công ty theo phòng ban, họp nhóm theo hạng mục công việc. Bên cạnh là <b>Việc cần làm</b>, chọn người phụ trách ngay khi họp.", img:"updates/v26.1/meeting-note.jpg" },
      { type:"imp", icon:"✓", title:"Theo dõi", text:"Ba phần: <b>Giao cho bạn</b>, <b>Bạn đã giao</b>, <b>Xin duyệt</b>. Cập nhật tiến độ, nhắn lại, đề xuất hạn mới hoặc nhắc người làm ngay trên thẻ.", img:"updates/v26.1/theo-doi.jpg" },
      { type:"imp", icon:"✓", title:"Quyền cập nhật", text:"Việc của ai thì người đó cập nhật, đổi hạn, xoá. Trưởng nhóm, HOD và Giám đốc xem được việc của nhóm, giao việc và nhắc việc như trước." }
    ],
    en:{ title:"Training sessions, tasks by period, Follow up and Meetings", items:[
      { title:"Training results", text:"Open your training session under Tasks, write the result and click Done. Training Hub is updated at once. A session that already has a task in a key task is shown only once." },
      { title:"Tasks by period", text:"Above the list, choose By day, This week, This month, All or Pick a date. Overdue tasks are at the top, completed tasks are grouped at the end." },
      { title:"Regular meetings and meeting notes", text:"Meetings is a new item in the left column, starting January 2027. The note taker writes in tabs: by department for the company meeting, by work area for team meetings. Tasks to do sits beside the note, with the people in charge." },
      { title:"Follow up", text:"Three parts: Given to you, Given by you, Approvals. Update progress, reply, propose a new due date or send a reminder on the card." },
      { title:"Who can update", text:"Each person updates, reschedules and deletes only their own tasks. Team leaders, heads of department and the Director can still view the team's tasks, assign work and send reminders." }
    ] }
  },
  {
    id:"2026-12-29-v26.0", version:"v26.0", date:"2026-12-29",
    title:"Ảnh sự kiện theo nhóm sản phẩm",
    summary:"Thẻ sự kiện có ảnh riêng cho từng nhóm sản phẩm, hàng MMG dùng bao bì mới.",
    items:[
      { type:"imp", icon:"✓", title:"Ảnh theo nhóm sản phẩm", text:"Trang <b>Sự kiện</b> có ảnh cho composite, keo dán, tẩy trắng, JIZAI, trâm tay, mũi khoan, dao phẫu thuật nhãn khoa, chỉ khâu, Manipler và sản phẩm nha khoa chung. App chọn ảnh theo tên sự kiện.", img:"updates/v26.0/nhom-san-pham.jpg" }
    ],
    en:{ title:"Event pictures by product group", items:[
      { title:"Pictures by product group", text:"The Events page has a picture for composite, bonding, whitening, JIZAI, hand files, burs, ophthalmic knives, sutures, Manipler and general dental products. MMG products use the new packaging. The app picks the picture from the event name." }
    ] }
  },
  {
    id:"2026-12-29-v25.9", version:"v25.9", date:"2026-12-29",
    title:"Danh sách chỉ còn việc của bạn",
    summary:"Mỗi việc ghi rõ nằm trong Key task nào. Bên dưới chỉ có việc được giao cho bạn và việc bạn tạo.",
    items:[
      { type:"imp", icon:"✓", title:"Không còn việc của người khác", text:"Khung Key task bên phải, hộp Key task, trang Sự kiện và ô tìm việc chỉ hiện việc được giao cho bạn và việc bạn tạo. Người phụ trách Key task vẫn thấy đủ các việc trong đó.", img:"updates/v25.9/viec-cua-ban.jpg" },
      { type:"imp", icon:"✓", title:"Việc bạn tạo cho người khác", text:"Vào <b>Theo dõi</b>, mục <b>Bạn chờ người khác</b> có cả việc bạn thêm vào Key task của người khác." },
      { type:"imp", icon:"✓", title:"Trưởng nhóm, HOD và Giám đốc", text:"Muốn xem việc của nhóm thì bấm tên người hoặc <b>Cả nhóm</b> phía trên lịch. Ở trang Sự kiện, bấm <b>Cả đội</b>." }
    ],
    en:{ title:"Lists now show only your tasks", items:[
      { title:"No more tasks of other people", text:"The key task panel, the key task window, the Events page and the search show only tasks assigned to you and tasks you created. The owner of a key task still sees everything in it." },
      { title:"Tasks you created for others", text:"Open Follow up. Waiting for others now includes those you added to someone else's key task." },
      { title:"Team leaders, heads of department and the Director", text:"To see the team's tasks, click a person or Whole team above the calendar. On the Events page, click Whole team." }
    ] }
  },
  {
    id:"2026-12-29-v25.8", version:"v25.8", date:"2026-12-29",
    title:"Đổi giao diện bằng một nút cạnh logo",
    summary:"Nút Giao diện 1 và Giao diện 2 nằm cạnh logo, bấm để đổi qua lại bất cứ lúc nào.",
    items:[
      { type:"imp", icon:"✓", title:"Giao diện 1 và Giao diện 2", text:"<b>Giao diện 1</b> là trang Việc theo ngày, <b>Giao diện 2</b> là các màn hình trước đây. Trên điện thoại, vào <b>Thêm</b> rồi bấm <b>Giao diện 2</b>, muốn quay lại thì bấm nút <b>Giao diện 1</b> ở góc dưới bên trái. App nhớ lựa chọn của bạn, hai giao diện dùng chung dữ liệu.", img:"updates/v25.8/cong-tac.jpg" },
      { type:"imp", icon:"✓", title:"Rõ ai giao việc", text:"Việc được giao trong danh sách ghi <b>Được giao việc bởi</b> kèm tên người giao." }
    ],
    en:{ title:"Switch layouts next to the logo", items:[
      { title:"Layout 1 and Layout 2", text:"Layout 1 is the page with tasks by day, Layout 2 is the previous set of screens. On a phone, open More and choose Layout 2, then use the Layout 1 button at the bottom left to return. The app remembers your choice and both layouts use the same data." },
      { title:"Who assigned the task", text:"An assigned task in the list now reads Assigned by, followed by the name." }
    ] }
  },
  {
    id:"2026-12-29-v25.6", version:"v25.6", date:"2026-12-29",
    title:"KPI hiện đủ, phần cập nhật rộng hơn",
    summary:"Thanh KPI có đủ mọi chỉ tiêu, gồm Key behavior. Lịch thu gọn thành một dải tuần, phần lớn màn hình dành cho việc đang chọn.",
    items:[
      { type:"imp", icon:"✓", title:"Đủ mọi chỉ tiêu KPI", text:"Thanh trên cùng hiện tất cả KPI của bạn, gồm Key behavior. Chỉ tiêu chưa có số tháng này thì hiện tháng gần nhất, ghi rõ T11, T10. Bấm một chỉ tiêu để xem chi tiết.", img:"updates/v25.6/kpi-du.jpg" },
      { type:"imp", icon:"✓", title:"Cập nhật và thông tin việc rộng hơn", text:"Mở app là có sẵn việc cần làm trước. Bên trái ghi trạng thái, tiến độ, kết quả, hạn. Bên phải là Key task và việc của bạn trong đó.", img:"updates/v25.6/cap-nhat.jpg" },
      { type:"imp", icon:"✓", title:"Lịch gọn trong một dải tuần", text:"Số dưới mỗi ngày là số việc còn mở, bấm một ngày để xem việc của ngày đó. Bấm <b>Lịch lớn</b> khi cần xem cả tháng, bấm <b>Thu gọn lịch</b> để quay lại.", img:"updates/v25.6/lich-lon.jpg" },
      { type:"imp", icon:"✓", title:"Xem việc của người trong nhóm", text:"Trưởng nhóm, HOD và Giám đốc bấm một việc trong bảng cả nhóm là thấy trạng thái, tiến độ, kết quả và Key task. Đóng lại thì về bảng cả nhóm.", img:"updates/v25.6/ca-nhom.jpg" }
    ],
    en:{ title:"All KPIs shown, more room for updates", items:[
      { title:"Every KPI on the top bar", text:"The top bar shows all of your KPIs, including Key behavior. A KPI with no figure for this month shows the latest month that has one. Click a KPI to see its details." },
      { title:"More room for updates and task details", text:"The app opens with the first task to do. Status, progress, result and due date are on the left. The key task and your tasks in it are on the right." },
      { title:"Calendar in one week strip", text:"The number under each day is how many tasks are still open. Click a day to see its tasks. Click Full calendar to see the whole month and Small calendar to go back." },
      { title:"See a team member's task", text:"Team leaders, heads of department and the Director can click a task in the team board to see its status, progress, result and key task. Close it to return to the board." }
    ] }
  },
  {
    id:"2026-12-29-v25.5", version:"v25.5", date:"2026-12-29",
    title:"Trang mới của Report Hub",
    summary:"Mở app là thấy việc theo ngày, lịch và KPI. Màn hình trước đây vẫn dùng được, bấm Cũ cạnh logo.",
    items:[
      { type:"new", icon:"✓", title:"Việc theo ngày và lịch", text:"Việc quá hạn nằm trên cùng, sau đó là từng ngày. Mỗi biểu tượng là một loại việc. Bấm loại việc phía trên lịch để chỉ xem loại đó.", img:"updates/v25.5/viec-theo-ngay.jpg" },
      { type:"new", icon:"✓", title:"Cập nhật ngay bên cạnh", text:"Bấm một việc, chọn trạng thái, kéo tiến độ, gõ kết quả hoặc bấm micro để nói. Hạn sớm hơn đổi ngay, hạn muộn hơn được gửi xin duyệt.", img:"updates/v25.5/cap-nhat-ben-canh.jpg" },
      { type:"new", icon:"✓", title:"KPI bằng hình", text:"Mỗi phần của vòng tròn là một chỉ tiêu, phần tô đậm là mức đã đạt. Bấm tháng, quý hoặc cả năm để đổi kỳ. Mỗi chỉ tiêu có biểu đồ 12 tháng.", img:"updates/v25.5/kpi.jpg" },
      { type:"new", icon:"✓", title:"Xem theo người, theo nhóm", text:"Trưởng nhóm, HOD và Giám đốc chọn từng người hoặc cả nhóm, xem theo người hoặc theo Key task. Nhân viên chỉ thấy việc của mình.", img:"updates/v25.5/ca-nhom.jpg" },
      { type:"new", icon:"✓", title:"Thêm nhiều việc một lần", text:"Bấm dấu cộng để thêm nhiều đơn hàng, nhiều việc cho một sự kiện, tạo lại nhóm việc lặp của tháng mới, nghỉ phép hoặc giao việc cho nhiều người.", img:"updates/v25.5/nhieu-don.jpg" },
      { type:"imp", icon:"✓", title:"Dùng lại màn hình cũ", text:"Bấm <b>Giao diện 2</b> cạnh logo, trên điện thoại vào <b>Thêm</b> rồi bấm <b>Giao diện 2</b>. App nhớ lựa chọn này. Bấm <b>Giao diện 1</b> để quay lại. Hai giao diện dùng chung dữ liệu.", img:"updates/v25.5/giao-dien-cu.jpg" }
    ],
    en:{ title:"The new Report Hub page", items:[
      { title:"Tasks by day and calendar", text:"Overdue tasks come first, then each day. Every icon is a type of task. Click a type above the calendar to see only that type." },
      { title:"Update right beside the list", text:"Click a task, choose its status, drag the progress, then type the result or use the microphone. An earlier due date is saved at once, a later one is sent for approval." },
      { title:"KPI in pictures", text:"Each part of the ring is one KPI and the solid part is what has been achieved. Click a month, a quarter or the full year to change the period. Every KPI has a 12-month chart." },
      { title:"View by person or by team", text:"Team leaders, heads of department and the Director can choose one person or the whole team, by person or by key task. Staff see only their own tasks." },
      { title:"Add several tasks at once", text:"Click the plus button to add several orders, several tasks for one event, next month's repeated tasks, leave, or a task for several people." },
      { title:"Go back to the old screens", text:"Click Layout 2 next to the logo. On a phone, open More and choose Layout 2. The app remembers your choice. Click Layout 1 to return. Both layouts use the same data." }
    ] }
  },
  {
    id:"2026-12-29-v25.4", version:"v25.4", date:"2026-12-29",
    title:"Việc giao sau cuộc họp thành Key task của từng người",
    summary:"Khi ghi meeting note, gõ tên việc rồi tích người phụ trách. Mỗi người được tích có ngay một Key task riêng.",
    items:[
      { type:"imp", icon:"✓", title:"Gõ tên việc, tích người phụ trách", text:"Mở cuộc họp ⇒ <b>Cập nhật note</b> ⇒ <b>+ Thêm việc</b> ⇒ gõ tên Key task, tích một hoặc nhiều người ⇒ <b>Lưu meeting note</b>.", img:"updates/v25.4/tao-2.jpg" },
      { type:"new", icon:"✓", title:"Việc sau họp là Key task riêng", text:"Trong <b>Cập nhật công việc</b>, việc có nhãn <b>SAU HỌP</b> là Key task của bạn, không còn nằm dưới cuộc họp. Báo cáo tuần cũng ghi thành Key task riêng. Việc đã giao từ trước tự chuyển theo.", img:"updates/v25.4/key-task.jpg" },
      { type:"new", icon:"✓", title:"Chia Key task thành sub-task", text:"Bấm <b>Cập nhật</b> ⇒ điền deadline, tiến độ, kết quả ⇒ <b>+ Thêm sub-task</b> nếu cần chia nhỏ. Làm xong phần nào thì tích phần đó.", img:"updates/v25.4/sub-task.jpg" }
    ],
    en:{ title:"Tasks assigned in a meeting are now key tasks", items:[
      { title:"Type the task, tick the people", text:"Open the meeting, click Update note, then + Add work. Type the key task name, tick one or more people and save the meeting note." },
      { title:"Each task is a separate key task", text:"In Work updates, tasks marked SAU HỌP are your own key tasks and no longer sit under the meeting. The weekly report also lists them as separate key tasks. Tasks assigned earlier are moved automatically." },
      { title:"Split a key task into sub-tasks", text:"Click Update, fill in the deadline, progress and result, then use + Add sub-task if needed. Tick each part when it is done." }
    ] }
  },
  {
    id:"2026-12-29-v25.3", version:"v25.3", date:"2026-12-29",
    title:"MMH Report và MMH CRM là hai app riêng trên máy",
    summary:"Trước đây Chrome coi hai app là một, nên mở biểu tượng MMH CRM có thể ra Report Hub. Lỗi này đã được sửa.",
    items:[
      { type:"fix", icon:"✓", title:"Máy đang mở nhầm app: cài lại một lần", text:"Mở app bị nhầm, bấm <b>⋮</b> ở góc trên bên phải, chọn <b>Gỡ cài đặt</b>, <b>không</b> tích ô xoá dữ liệu duyệt web. Sau đó mở link từng app bằng Chrome và bấm <b>Cài app</b>. Máy không bị nhầm thì dùng tiếp như cũ.", img:"updates/v21.2/caiapp-maytinh.jpg" },
      { type:"fix", icon:"✓", title:"Chữ in đậm không còn nhảy xuống dòng", text:"Khi mở bằng app đã cài, chữ in đậm từng bị phóng to và tách thành dòng riêng. Nay hiển thị giống khi mở bằng trình duyệt." }
    ],
    en:{ title:"MMH Report and MMH CRM are now two separate apps on your device", items:[
      { title:"If the wrong app opens: reinstall once", text:"Open the app that shows the wrong content, choose ⋮ in the top right corner, then Uninstall. Leave the box that clears browsing data unticked. Then open each app's link in Chrome and click Cài app. If your apps open correctly, no action is needed." },
      { title:"Bold text no longer breaks onto its own line", text:"In the installed app, bold text was enlarged and moved to a separate line. It now looks the same as in the browser." }
    ] }
  },
  {
    id:"2026-12-29-v25.2", version:"v25.2", date:"2026-12-29",
    title:"Họp định kỳ có sẵn, giao việc cho nhau và Việc cần follow",
    summary:"Meeting 1, Meeting 2 của từng nhóm và MMH Monthly Meeting đã có sẵn mỗi tháng. Một người ghi meeting note, mọi thành viên cùng thấy. <b>Không ai cần tạo Key task hay sub-task cho các cuộc họp này nữa.</b>",
    items:[
      { type:"new", icon:"🗓️", title:"Key task họp có sẵn mỗi tháng", text:"<b>Cập nhật công việc</b> và <b>Lịch làm việc</b> tự có Meeting 1 (giữa tháng), Meeting 2 (cuối tháng) của nhóm và MMH Monthly Meeting (đầu tháng). Cuộc họp tự tính vào báo cáo tuần của mọi người tham dự.", img:"updates/v25.2/danh-sach.jpg" },
      { type:"new", icon:"📝", title:"Người ghi note: ghi một lần cho cả nhóm", text:"Ngày họp, người ghi note bấm <b>Tạo meeting note</b> ⇒ ghi nội dung (người tham dự đã được chọn đủ) ⇒ ở <b>Việc cần follow sau họp</b> chọn người phụ trách, ghi tên công việc ⇒ <b>Lưu meeting note</b>. Người khác chỉ xem.", img:"updates/v25.2/tao-2.jpg" },
      { type:"new", icon:"✉️", title:"Gửi email giao việc sau họp", text:"Lưu xong, người ghi note bấm <b>Gửi email cho người phụ trách</b> ⇒ 1 email tới mọi người có việc, CC trưởng phòng, Giám đốc và kế toán.", img:"updates/v25.2/gui-email.jpg" },
      { type:"new", icon:"✅", title:"Việc sau họp: chỉ cần cập nhật", text:"Việc được giao đã có sẵn trong danh sách của bạn, trạng thái To Do. Bấm <b>Cập nhật</b> ⇒ điền deadline, tiến độ, kết quả ⇒ <b>Lưu</b> hoặc <b>Hoàn thành</b>. Chưa có deadline, đến hạn hoặc quá hạn thì có email nhắc buổi sáng.", img:"updates/v25.2/cap-nhat.jpg" },
      { type:"new", icon:"🤝", title:"Việc cần follow: ai cũng giao việc được cho nhau", text:"Nút <b>Việc cần follow</b> trên thanh trên cùng gồm việc được giao và follow-up từ cuộc họp. Tab <b>Giao việc mới</b> ⇒ chọn người, hạn, nội dung ⇒ <b>Giao việc</b>. Người nhận có email, Sales thấy ngay trên CRM; không kịp hạn thì bấm <b>Đề xuất lại hạn</b>.", img:"updates/v25.2/viec-duoc-giao.jpg" },
      { type:"imp", icon:"🗂️", title:"Bỏ Biên bản họp cũ", text:"Mục <b>Họp định kỳ</b> ở cột trái thay cho Biên bản họp. HOD, Giám đốc phân công người ghi note tại đây." }
    ],
    en:{ title:"Regular meetings are ready to use, assign tasks to each other, and the Follow list", items:[
      { title:"Meeting key tasks are created for you every month", text:"Update tasks and the Work calendar already contain your team's Meeting 1 (mid-month), Meeting 2 (end of month) and the MMH Monthly Meeting (start of month). Each meeting is counted in the weekly report of everyone who attended. Nobody needs to create a key task or sub-task for these meetings." },
      { title:"Note-taker: write once for the whole team", text:"On the meeting day, click Create note, write the content (all members are already selected), then under Tasks to follow after the meeting choose the person in charge and type the task name, and Save. Everyone else can only view it." },
      { title:"Send the follow-up e-mail", text:"After saving, the note-taker clicks the e-mail button: one e-mail goes to everyone with a task, CC the head of department, the Director and accounting." },
      { title:"Follow-up tasks only need an update", text:"The task is already in your list as To Do. Click Update, fill in the deadline, progress and result, then Save or Complete. A morning e-mail reminds you when there is no deadline, or the task is due or overdue." },
      { title:"Follow list: anyone can assign a task to anyone", text:"The Follow list button on the top bar lists tasks assigned to you and follow-ups from meetings. Use New task to choose people, a due date and the details. The person receives an e-mail, and Sales see it in the CRM. If the date is not possible, click Propose new due date." },
      { title:"The old Meeting minutes page is removed", text:"Regular meetings in the left menu replaces it. Heads of department and the Director choose the note-taker there." }
    ] }
  },
  {
    id:"2026-12-28-v25.0", version:"v25.0", date:"2026-12-28",
    title:"Management gộp vào Back Office · hai phòng thấy việc giao cho nhau",
    summary:"Report Hub còn 2 phần: <b>Marketing &amp; Sales</b> và <b>Back Office</b>. Việc phòng này giao cho người phòng kia hiện ngay trong danh sách của người nhận, cập nhật tại chỗ.",
    items:[
      { type:"new", icon:"✓", title:"Thấy và cập nhật việc phòng kia giao", text:"Mở <b>Cập nhật công việc</b> hoặc <b>Lịch làm việc</b> như bình thường. Việc phòng kia giao cho bạn có nhãn <b>Back Office</b> hoặc <b>Sales &amp; Marketing</b>. Ghi kết quả, đổi tiến độ, trạng thái ngay tại đó: người giao thấy ở bên họ, không phải nhập hai lần.", img:"updates/v25.0/giaocheo.jpg" },
      { type:"imp", icon:"✓", title:"Management chuyển hết sang Back Office", text:"Chọn <b>Back Office</b> để xem các Key task và Sub-task trước đây nằm ở Management: tên, người làm, hạn, kết quả, link giữ nguyên, chỉ số thứ tự đổi. Link trong email cũ vẫn mở đúng việc. File Management cũ chỉ còn để tra cứu, không nhập thêm vào đó.", img:"updates/v25.0/lich.jpg" }
    ],
    en:{ title:"Management is now part of Back Office, and both departments see tasks assigned to each other", items:[
      { title:"See and update tasks assigned by the other department", text:"Open Task updates or the Work calendar as usual. Tasks assigned to you by the other department carry a Back Office or Sales & Marketing label. Enter the result, progress and status there. The person who assigned the task sees the update on their side, with no double entry." },
      { title:"All Management tasks moved to Back Office", text:"Choose Back Office to find the key tasks and sub-tasks that used to be under Management. Names, owners, deadlines, results and links are unchanged; only the numbers are new. Links in earlier e-mails still open the right task. The old Management file is kept for reference only." }
    ] }
  },
  {
    id:"2026-12-27-v24.7", version:"v24.7", date:"2026-12-27",
    title:"Gửi thử báo cáo tuần cũng cần cập nhật đủ",
    summary:"<b>Gửi thử cho chính tôi</b> nay kiểm giống gửi chính thức: việc tuần này đã cập nhật, kế hoạch tuần sau đủ ngày thì mới gửi được.",
    items:[
      { type:"imp", icon:"✓", title:"Gửi thử kiểm báo cáo trước", text:"Bấm <b>Gửi báo cáo tuần</b> ▸ <b>Gửi thử cho chính tôi</b>. Còn thiếu thì app liệt kê từng mục, không gửi email ⇒ bổ sung ngay trong hộp ⇒ <b>Kiểm tra lại và gửi thử</b>.", img:"updates/v24.7/thu.jpg" }
    ],
    en:{ title:"Weekly report: the test copy also needs complete information", items:[
      { title:"The test copy checks the report first", text:"Click Send weekly report, then Send a test to myself. If something is missing, the app lists each item and no e-mail is sent. Complete them in the box, then click Check again and send a test." }
    ] }
  },
  {
    id:"2026-12-26-v24.6", version:"v24.6", date:"2026-12-26",
    title:"Việc kéo dài: cuối mỗi tuần ghi thêm kết quả của tuần đó",
    summary:"Việc làm dở từ tuần trước cần có <b>kết quả của tuần này</b> thì mới gửi được báo cáo tuần. App tự ghi kèm ngày cập nhật.",
    items:[
      { type:"imp", icon:"🗓️", title:"Ghi kết quả từng tuần, có ngày cập nhật", text:"Trong hộp báo thiếu khi gửi báo cáo, bấm <b>Cập nhật</b> ở việc <b>chưa ghi kết quả tuần này</b> ⇒ xem lại kết quả cũ, gõ kết quả tuần này ⇒ <b>Lưu</b>. App nối vào dưới kết quả cũ kèm ngày, ví dụ <b>[Cập nhật 25/12]</b>. Chỉ đổi % hoặc trạng thái thì chưa đủ. Gõ thẳng trên Google Sheet thì ghi đúng mẫu <b>[Cập nhật 25/12] nội dung</b>.", img:"updates/v24.6/tuan.jpg" }
    ],
    en:{ title:"Ongoing tasks: add the result of each week", items:[
      { title:"Weekly result with the update date", text:"In the box shown when the report is incomplete, click Update on a task marked no result for this week, read the earlier result, type this week's result and Save. The app adds it under the earlier result with the date, for example [Cập nhật 25/12]. Changing only the % or the status is not enough. When typing directly in Google Sheets, use the same format." }
    ] }
  },
  {
    id:"2026-12-26-v24.5", version:"v24.5", date:"2026-12-26",
    title:"Báo cáo tuần: một kiểu email và PDF cho mọi nhóm",
    summary:"Email và PDF báo cáo tuần của mọi nhóm nay cùng một kiểu trình bày, chữ của mẫu bằng tiếng Anh, có họ tên đầy đủ. Hộp Gửi báo cáo tuần chọn sẵn <b>Gửi chính thức cho team</b> và chỉ gửi được khi việc tuần này đã cập nhật, kế hoạch tuần sau đủ mọi ngày làm việc.",
    items:[
      { type:"imp", icon:"📢", title:"Chọn sẵn Gửi chính thức cho team", text:"Bấm <b>Gửi báo cáo tuần</b> ⇒ <b>Gửi chính thức cho team</b> đã được chọn. <b>Gửi thử cho chính tôi</b> chỉ để xem trước: bản thử không tới quản lý và chưa tính là đã gửi báo cáo.", img:"updates/v24.5/gui.jpg" },
      { type:"imp", icon:"📄", title:"Email và PDF dễ theo dõi hơn", text:"Mọi nhóm cùng 7 cột thẳng hàng. PDF là một bảng liền: mỗi trang có 1 hàng tiêu đề ở đầu, kèm họ tên, tuần báo cáo và số trang. Nội dung bạn ghi giữ nguyên.", img:"updates/v24.5/pdf.jpg" },
      { type:"new", icon:"🗓️", title:"Cập nhật đủ mới gửi được báo cáo", text:"Báo cáo chỉ gửi được khi <b>việc của tuần này</b> đã cập nhật kết quả, tiến độ và <b>kế hoạch tuần sau</b> có việc cho mọi ngày làm việc. Thiếu mục nào app liệt kê mục đó ⇒ bấm <b>Cập nhật</b> hoặc <b>Thêm việc</b> ngay trong hộp ⇒ <b>Kiểm tra lại và gửi</b>. Ngày nghỉ thì thêm việc tên <b>Nghỉ phép</b>.", img:"updates/v24.5/thieu.jpg" }
    ],
    en:{ title:"Weekly report: one e-mail and PDF layout for every team", items:[
      { title:"Official sending is selected by default", text:"In Send weekly report, Send officially to my team is now selected. Send a test to myself is only a preview: it does not reach your managers and does not count as a submitted report." },
      { title:"E-mail and PDF are easier to follow", text:"Every team uses the same 7 aligned columns. The PDF is one continuous table: each page has one header row with the full name, report week and page number. Your content is unchanged." },
      { title:"Complete updates are required before sending", text:"The report can be sent only when this week's tasks have an updated result and progress, and next week's plan has a task on every working day. The app lists what is missing: click Update or Add task in the box, then Check again and send. For a day off, add a task named Leave." }
    ] }
  },
  {
    id:"2026-12-19-v24.4", version:"v24.4", date:"2026-12-19",
    title:"Xin gia hạn, xin duyệt nội dung: không còn báo lỗi kết nối nhầm",
    summary:"Gửi yêu cầu gia hạn deadline hoặc xin duyệt nội dung lúc máy chủ bận không còn hiện <b>Không kết nối được máy chủ</b> khi yêu cầu thực ra đã gửi đi. Bấm Gửi lại cũng không làm người duyệt nhận email trùng.",
    items:[
      { type:"fix", icon:"⏳", title:"Gửi yêu cầu chờ máy chủ lâu hơn", text:"Bấm <b>Gửi yêu cầu</b> ở hộp Xin gia hạn hoặc Xin duyệt nội dung ⇒ app chờ máy chủ tối đa 75 giây (trước 20 giây), sau 12 giây nút ghi <b>Máy chủ đang bận, vẫn đang gửi…</b>. Hết giờ chờ, app tự kiểm tra yêu cầu đã tới người duyệt chưa rồi mới báo." },
      { type:"fix", icon:"✉️", title:"Không gửi email trùng", text:"Bấm <b>Gửi lại</b> với cùng hạn mới và lý do ⇒ máy chủ nhận ra yêu cầu đã gửi, không gửi email lần nữa. Duyệt / từ chối trong bảng <b>Chờ duyệt</b> cũng vậy." }
    ],
    en:{ title:"Deadline extension and content approval requests no longer show a false connection error", items:[
      { title:"Requests wait longer for the server", text:"Sending a deadline extension or content approval request now waits up to 75 seconds (was 20). After 12 seconds the button shows that the server is busy. If no reply arrives, the app checks whether the request reached the approver before reporting an error." },
      { title:"No duplicate e-mails", text:"Pressing Send again with the same new deadline and reason no longer sends the approver a second e-mail. The same applies to approving or rejecting in the Pending approval panel." } ] }
  },
  {
    id:"2026-12-19-v24.3", version:"v24.3", date:"2026-12-19",
    title:"Claim theo MMH-SOP-008: khiếu nại giao hàng chuyển MMH Sale Support",
    summary:"Quy trình đổi mã thành <b>MMH-SOP-008</b>. Hồ sơ chia 2 loại: <b>chất lượng sản phẩm</b> (mục 4.2, Product Team Leader) và <b>giao hàng</b> (mục 4.1, MMH Sale Support). Sự cố nghiêm trọng vẫn chuyển RA MMH.",
    items:[
      { type:"imp", icon:"📦", title:"Khiếu nại giao hàng", text:"Claim ▸ hồ sơ ở <b>Bước 2</b> ▸ chọn <b>Khiếu nại giao hàng (giao sai, thừa, thiếu, hư hỏng)</b> ⇒ MMH Sale Support nhận email, thấy nút Claim, ghi kết quả xử lý ⇒ hồ sơ đóng.", img:"updates/v24.3/giao-hang.jpg" },
      { type:"imp", icon:"🛡", title:"Phân loại theo MMH-SOP-008", text:"Bước 2 chọn 1 trong 3 luồng: chất lượng (mục 4.2), giao hàng (mục 4.1), sự cố nghiêm trọng (RA-SOP-001). Bước 3 phát hiện lỗi do lưu kho, đóng gói, giao nhận tại MMH ⇒ chuyển MMH Sale Support.", img:"updates/v24.3/phan-loai.jpg" }
    ],
    en:{ title:"Claims follow MMH-SOP-008: delivery complaints go to MMH Sale Support", items:[
      { title:"Delivery complaints", text:"Claim ▸ case at Step 2 ▸ choose <b>Delivery complaint (wrong, excess, short or damaged)</b> ⇒ MMH Sale Support receives an email, sees the Claim button and records the outcome ⇒ the case closes." },
      { title:"Classification under MMH-SOP-008", text:"Step 2 has 3 routes: product quality (section 4.2), delivery (section 4.1), serious incident (RA-SOP-001). If Step 3 finds an MMH storage, packing or delivery cause, the case goes to MMH Sale Support." } ] }
  },
  {
    id:"2026-12-19-v24.2", version:"v24.2", date:"2026-12-19",
    title:"Claim theo MMHSOP_008 bản 19/12: 5 bước, nhánh MMHSOP_002 về Purchasing & Sales Support",
    summary:"Hồ sơ Claim còn <b>5 bước</b>: Tiếp nhận · Phân loại · Điều tra (nội bộ hoặc MANI HQ) · Phương án · Đóng hồ sơ. Lỗi tại MMH, hàng tồn NPP chuyển <b>Purchasing & Sales Support Executive</b> xử lý theo MMHSOP_002.",
    items:[
      { type:"imp", icon:"🛡", title:"Điều tra gộp nội bộ và MANI HQ", text:"Claim ▸ hồ sơ ở <b>Bước 3 Điều tra</b> ⇒ ghi kết luận nội bộ, hoặc đề xuất MANI HQ điều tra ⇒ sau khi Head of Department, Director đồng ý, MANI HQ điều tra vẫn nằm trong Bước 3. Hồ sơ cũ tự đổi số bước, không mất dữ liệu.", img:"updates/v24.2/phan-loai.jpg" },
      { type:"imp", icon:"📦", title:"Nhánh lỗi tại MMH, hàng tồn NPP", text:"Product Team Leader chọn luồng <b>Purchasing & Sales Support Executive (MMHSOP_002)</b> ⇒ người phụ trách nhận email, thấy nút Claim, ghi kết quả xử lý ⇒ báo về Product Team Leader và đóng hồ sơ.", img:"updates/v24.2/pss-mmhsop002.jpg" }
    ],
    en:{ title:"Claims follow MMHSOP_008 (19 Dec): 5 steps, MMHSOP_002 branch to Purchasing & Sales Support", items:[
      { title:"One investigation step, internal or by MANI HQ", text:"Step 3 Investigate: record the internal conclusion, or propose a MANI HQ investigation; once the Head of Department and Director agree, the MANI HQ investigation stays in Step 3. Existing cases are renumbered automatically." },
      { title:"Errors at MMH, distributor stock", text:"The Product Team Leader routes these to the Purchasing & Sales Support Executive (MMHSOP_002), who records the outcome; the case then reports back and closes." } ] }
  },
  {
    id:"2026-12-18-v24.1", version:"v24.1", date:"2026-12-18",
    title:"Claim: Bước 3 theo đánh giá của Product Team Leader",
    summary:"Kết luận Bước 3 không còn chia theo có / không có mẫu vật lý: Product Team Leader đánh giá có đề xuất thông báo MANI HQ hay không.",
    items:[
      { type:"imp", icon:"🛡", title:"Kết luận điều tra nội bộ", text:"Claim ▸ hồ sơ ở Bước 3 ▸ chọn <b>PTL đề xuất thông báo MANI HQ</b> (xin duyệt Head of Department + Director) hoặc <b>PTL đánh giá không cần thông báo MANI HQ</b> (bắt buộc ghi lý do) ⇒ Bước 5. Không có mẫu vật lý vẫn đề xuất được; mẫu chỉ gửi khi MANI HQ yêu cầu." }
    ],
    en:{ title:"Claim: Step 3 follows the Product Team Leader's assessment", items:[
      { title:"Internal investigation conclusion", text:"Claim ▸ case at Step 3 ▸ choose <b>PTL proposes notifying MANI HQ</b> (HoD + Director approval) or <b>PTL assesses MANI HQ need not be notified</b> (reason required) ⇒ Step 5. A physical sample is not required; it is sent only when MANI HQ asks." } ] }
  },
  {
    id:"2026-12-18-v24.0", version:"v24.0", date:"2026-12-18",
    title:"Claim: khiếu nại chất lượng sản phẩm theo MMHSOP_008",
    summary:"Nút <b>Claim</b> trên thanh trên cùng (Product Team Leader, Đàm Hà, Head of Department, Director): tạo hồ sơ khiếu nại, phân luồng, duyệt từng bước, email + cảnh báo quá hạn tự động, Key task tổng hợp trong <b>Báo cáo tháng</b>.",
    items:[
      { type:"new", icon:"🛡", title:"Tạo Claim, phân luồng", text:"Bấm <b>Claim</b> ▸ <b>Tạo Claim</b> ⇒ nhập thông tin trọng yếu (khách hàng, sản phẩm, hiện tượng lỗi) ⇒ hệ thống cấp mã CCF và tạo thư mục hồ sơ. Product Team Leader phân loại: <b>Product xử lý</b> hoặc chuyển <b>RA MMH</b> (sự cố nghiêm trọng, RA-SOP-001) / <b>Operations</b> (lỗi tại MMH, MMHSOP_002), luôn báo Head of Department, Director.", img:"updates/v24.0/phan-loai.jpg" },
      { type:"new", icon:"✅", title:"Duyệt bằng email, không phải nhập mã", text:"Mỗi bước cần duyệt (phân loại, chuyển MANI HQ, phương án xử lý, đóng hồ sơ) gửi email cho người duyệt; bấm link trong email ⇒ vào thẳng hồ sơ ⇒ <b>Đồng ý</b> / <b>Trả lại</b> (trả lại cần nhận xét).", img:"updates/v24.0/xac-nhan.jpg" },
      { type:"new", icon:"⏰", title:"Cảnh báo quá hạn", text:"Hồ sơ quá hạn ở bước nào hiện chữ cam trên danh sách; 7:00 sáng hệ thống email nhắc người đang phải làm, CC Head of Department. Hồ sơ chờ MANI HQ quá 10 ngày làm việc chưa cập nhật khách ⇒ nhắc Product Team Leader." },
      { type:"new", icon:"📋", title:"Key task Claim trong Báo cáo tháng", text:"Mục <b>yyyyMM_Claim</b> (Product, PIC Giang) tự ghi số claim mới / đã đóng / đang xử lý / quá hạn và tình trạng từng hồ sơ, cập nhật theo dữ liệu Claim. Xem trước ở <b>Claim ▸ Báo cáo tháng</b>.", img:"updates/v24.0/bao-cao-thang.jpg" }
    ],
    en:{ title:"Claims: product quality complaints (MMHSOP_008)", items:[
      { title:"Create and route a claim", text:"Claim ▸ Create: key information only; the system issues the CCF number and the case folder. The Product Team Leader classifies and routes to Product, RA MMH (RA-SOP-001) or Operations (MMHSOP_002), copying the Head of Department and Director." },
      { title:"Approve from e-mail", text:"Each approval point e-mails the approver with a sign-in link that opens the case: Approve or Return (comment required)." },
      { title:"Overdue alerts", text:"Overdue steps show in orange; at 7:00 the person responsible is reminded, copying the Head of Department." },
      { title:"Claim key task in the monthly report", text:"The yyyyMM_Claim item is written automatically from the claim data and stays up to date." } ] }
  },
  {
    id:"2026-12-14-v23.7", version:"v23.7", date:"2026-12-14",
    title:"Duyệt gia hạn từ email không phải nhập mã, sửa ngày lùi 1 ngày",
    summary:"Bấm link trong email <b>xin gia hạn deadline</b> / <b>xin duyệt nội dung</b> là vào thẳng yêu cầu cần duyệt, không phải nhập mã 6 số. Ngày chọn trên app lưu đúng ngày ở mọi file.",
    items:[
      { type:"imp", icon:"✉️", title:"Link duyệt tự đăng nhập", text:"Email gửi người duyệt (Manager, Giám đốc) có link riêng: bấm <b>Mở yêu cầu gia hạn</b> ⇒ app tự đăng nhập đúng người và mở hộp <b>Chờ duyệt</b> ⇒ bấm <b>Duyệt</b> / <b>Từ chối</b>. Link dùng được 7 ngày, người được CC nhận bản không có link đăng nhập." },
      { type:"fix", icon:"🔑", title:"Mã đăng nhập gửi đúng hộp thư", text:"Khi cần mã 6 số, mã gửi tới <b>đúng email bạn gõ</b>: gõ …@manimedicalhanoi.com ⇒ mã về Gmail; gõ …@mani.inc ⇒ mã về Outlook. Mỗi máy chỉ cần nhập mã 1 lần." },
      { type:"fix", icon:"📅", title:"Ngày không còn lùi 1 ngày", text:"Chọn ngày bắt đầu / deadline 14 mà lưu thành 13 (gặp ở phòng ban Back Office) đã được sửa: máy chủ ghi ngày theo đúng múi giờ của từng file." }
    ],
    en:{ title:"Approve extensions from e-mail without a code, date shift fixed", items:[
      { title:"Approval link signs you in", text:"The e-mail sent to the approver has a personal link: it signs you in and opens the request in Pending approvals. Valid 7 days; CC copies have no sign-in link." },
      { title:"Sign-in code goes to the address you typed", text:"The 6-digit code is sent to exactly the e-mail you typed (@manimedicalhanoi.com ⇒ Gmail, @mani.inc ⇒ Outlook). One code per device." },
      { title:"No more one-day shift", text:"Dates picked in the app (e.g. 14 saved as 13 in the Back Office file) are now written in each file's own time zone." } ] }
  },
  {
    id:"2026-12-11-v23.6", version:"v23.6", date:"2026-12-11",
    title:"Tiến độ công việc kiểu mới: Tổng quan · Gantt · Theo người, kéo thả đổi ngày",
    summary:"Trang <b>Tiến độ công việc</b> làm lại để review nhanh: biết ngay việc nào <b>đúng tiến độ</b>, <b>có rủi ro</b>, <b>trễ</b>; bấm 1 việc xem chi tiết bên phải; trên máy tính <b>kéo thanh</b> để đổi ngày.",
    items:[
      { type:"new", icon:"📊", title:"Tổng quan", text:"5 thẻ số đầu trang (Đang thực hiện · Đúng tiến độ · Có rủi ro · Trễ hạn · Đến hạn tháng này) — bấm thẻ để lọc. Mỗi dòng 1 Key task, việc trễ xếp đầu; <b>vạch đen</b> trên thanh = mức đáng lẽ đạt hôm nay. Bấm ▸ để xem sub-task kèm lý do chậm.", img:"updates/v23.6/tongquan.jpg" },
      { type:"new", icon:"🗂️", title:"Gantt + khung chi tiết", text:"Bấm <b>Gantt</b> ⇒ cột Người · Bắt đầu · Kết thúc, nhóm theo Key task / Người làm / Loại việc. Bấm 1 việc ⇒ khung bên phải: ngày, tình trạng, kết quả, hoạt động, tệp, nút Cập nhật. Phím ↑ ↓ chuyển việc, Esc đóng.", img:"updates/v23.6/gantt.jpg" },
      { type:"new", icon:"↔️", title:"Kéo thả đổi ngày (máy tính)", text:"Kéo cả thanh để dời ngày, kéo 2 mép để đổi ngày bắt đầu / hạn, kéo ◆ để đổi hạn Key task. Thả là lưu, có nút <b>Hoàn tác</b>. Dời hạn muộn hơn mà cần duyệt ⇒ tự mở hộp <b>Xin gia hạn</b> điền sẵn hạn mới.", img:"updates/v23.6/giahan.jpg" },
      { type:"new", icon:"👥", title:"Theo người", text:"Mỗi người 1 hàng, việc 4 tuần tới; dải dưới mỗi hàng đỏ = từ 3 việc cùng ngày (dồn việc). Kéo thẻ để dời ngày như trên.", img:"updates/v23.6/theonguoi.jpg" },
      { type:"imp", icon:"📱", title:"Điện thoại dạng thẻ", text:"Mỗi Key task 1 thẻ: thanh %, vạch đáng lẽ đạt, dòng <i>Chậm nhất</i>. Chạm thẻ xem sub-task, chạm sub-task mở chi tiết. Muốn giao diện cũ: bấm <b>Kiểu cũ</b> (máy tính).", img:"updates/v23.6/dienthoai.jpg" }
    ],
    en:{ title:"New Progress page: Overview · Gantt · By person, drag to reschedule", items:[
      { title:"Overview", text:"5 summary cards (In progress · On track · At risk · Late · Due this month) filter the list. One row per Key task, late first; the black tick on each bar = where progress should be today. Expand a row for sub-tasks and the reason for delay." },
      { title:"Gantt + detail panel", text:"Gantt view with Person · Start · End columns, grouped by Key task / Person / Task type. Click a task to open the panel on the right (dates, status, result, activity, files, Update). ↑ ↓ to move, Esc to close." },
      { title:"Drag to reschedule (desktop)", text:"Drag a bar to move it, drag its edges to change start / deadline, drag ◆ to change a Key task deadline. Saved on drop, with Undo. A later deadline that needs approval opens the deadline extension request." },
      { title:"By person", text:"One row per person for the next 4 weeks; red strip = 3+ tasks on the same day. Drag cards to reschedule." },
      { title:"Phone cards", text:"One card per Key task with progress, expected-progress tick and the slowest task. Tap to see sub-tasks and details. The old view is still available via Old view (desktop)." } ] }
  },
  {
    id:"2026-12-10-v23.5", version:"v23.5", date:"2026-12-10",
    title:"Xem tiến độ dạng Gantt (theo ngày / tuần / tháng)",
    summary:"Trang <b>Cập nhật công việc</b> có nút <b>Gantt</b> cạnh Danh sách · Lịch tháng: mỗi việc là 1 thanh từ ngày bắt đầu đến hạn, phần đậm = % đã xong, vạch đỏ = hôm nay.",
    items:[
      { type:"new", icon:"📊", title:"Biểu đồ Gantt", text:"Bấm <b>Gantt</b> ⇒ Key task (thanh xanh đậm) và các sub-task bên dưới. Màu thanh theo trạng thái (xám = chưa làm · xanh dương = đang làm · xanh lá = xong), viền đỏ = quá hạn, việc chưa có ngày bắt đầu là 1 chấm ở ngày hạn. Bấm thanh sub-task ⇒ cập nhật; bấm tên Key task ⇒ hộp Key task. Dùng đúng bộ lọc Nhân sự / thời gian / trạng thái / sắp xếp đang chọn.", img:"updates/v23.5/gantt-tuan.jpg" },
      { type:"new", icon:"🗓️", title:"Ngày · Tuần · Tháng", text:"Chọn thang <b>Ngày</b>, <b>Tuần</b> hoặc <b>Tháng</b>; nút <b>Hôm nay</b> cuộn về ngày hiện tại; <b>Thu gọn</b> / <b>Mở</b> (hoặc ▾ từng Key task) để chỉ xem Key task. Bấm <b>Danh sách</b> để quay lại.", img:"updates/v23.5/gantt-ngay.jpg" }
    ],
    en:{ title:"Gantt view (day / week / month)", items:[ { title:"Gantt chart", text:"<b>Gantt</b> button on the Task update page: bars from start to deadline, filled by % done, red border = overdue, red line = today." }, { title:"Day · Week · Month", text:"Switch scale, jump to today, collapse to Key tasks only." } ] }
  },
  {
    id:"2026-12-10-v23.4", version:"v23.4", date:"2026-12-10",
    title:"Sửa lỗi đổi hạn Key task không lưu",
    summary:"Đổi hạn Key task trong hộp <b>Sửa Key Task</b> nay lưu đúng — việc hết báo quá hạn.",
    items:[
      { type:"fix", icon:"📅", title:"Đổi hạn Key task lưu đúng", text:"Key task đã từng được gia hạn: bấm <b>Sửa</b> ⇒ đổi ô <b>Hạn</b> ⇒ <b>Lưu</b> ⇒ hạn mới được ghi đúng, Key task rời khỏi danh sách <b>Việc quá hạn</b>. Trước đây hạn mới bị hạn gia hạn cũ đè lên nên sửa nhiều lần vẫn báo quá hạn." }
    ],
    en:{ title:"Fixed: Key task deadline changes not saved", items:[ { title:"Key task deadline saves correctly", text:"Changing the deadline in the Edit Key Task box now updates the extended deadline, so the task leaves the Overdue list." } ] }
  },
  {
    id:"2026-12-10-v23.3", version:"v23.3", date:"2026-12-10",
    title:"Cột Bắt đầu riêng, cột Trạng thái thẳng hàng, bỏ nút Xem cả key task",
    summary:"Ngày bắt đầu nay là một cột riêng <b>Bắt đầu</b>, ngay trước <b>Deadline</b> — thay cho dòng nhỏ \"từ dd/mm\".",
    items:[
      { type:"imp", icon:"📅", title:"Cột Bắt đầu", text:"<b>Cập nhật công việc</b> ⇒ cột <b>Bắt đầu</b> trước cột Deadline, cho cả Key task và sub-task. Việc chưa có ngày bắt đầu hiện \"—\". Trên điện thoại không hiện cột này.", img:"updates/v23.3/cot-bat-dau.jpg" },
      { type:"fix", icon:"▦", title:"Cột Trạng thái thẳng hàng", text:"Trạng thái của Key task và sub-task cùng thẳng lề trái của cột, không còn chỗ ra chỗ vào." },
      { type:"imp", icon:"✕", title:"Bỏ nút Xem cả key task", text:"Bỏ công tắc <b>Xem cả key task</b> trên thanh lọc cho gọn. Muốn xem việc của đồng đội trong Key task mình tham gia: chọn ở bộ lọc <b>Nhân sự</b>." }
    ],
    en:{ title:"Separate Start column on the Task update page", items:[ { title:"Start column", text:"A <b>Start</b> column before Deadline for Key tasks and sub-tasks (hidden on phones)." } ] }
  },
  {
    id:"2026-12-10-v23.2", version:"v23.2", date:"2026-12-10",
    title:"Sắp xếp theo hạn / ngày bắt đầu / số thứ tự, kéo sub-task dễ hơn",
    summary:"Hộp Key task rộng hơn, có cột <b>Bắt đầu</b>, bấm tiêu đề cột để sắp xếp. Trang Cập nhật công việc có nút <b>Sắp xếp</b> (Hạn gần nhất · Ngày bắt đầu · Số thứ tự Key task) và hiện ngày bắt đầu dưới hạn.",
    items:[
      { type:"imp", icon:"📂", title:"Hộp Key task: cột Bắt đầu, sắp xếp", text:"Hộp rộng gần hết màn hình. Bảng sub-task có cột <b>Bắt đầu</b>; bấm tiêu đề <b>Sub-task</b> (số thứ tự), <b>Bắt đầu</b> hoặc <b>Hạn</b> để sắp xếp, bấm lần nữa để đảo chiều. App nhớ cách sắp xếp cho lần sau.", img:"updates/v23.2/hop-key-task.jpg" },
      { type:"new", icon:"⇅", title:"Sắp xếp ở Cập nhật công việc", text:"Nút <b>⇅</b> cạnh Thu gọn / Mở tất cả: <b>Hạn gần nhất</b>, <b>Ngày bắt đầu</b>, <b>Số thứ tự Key task</b> — xếp cả Key task và sub-task bên trong (trong từng nhóm loại việc). Muốn tự xếp: kéo ⋮⋮ như cũ, app tự về <b>Thứ tự tự xếp</b>. Cột Deadline có thêm dòng nhỏ <b>từ dd/mm</b> = ngày bắt đầu.", img:"updates/v23.2/sap-xep.jpg" },
      { type:"imp", icon:"↕️", title:"Kéo sub-task dễ hơn", text:"Trong 1 Key task, giữ chuột vào <b>số thứ tự sub-task</b> (vd. 25.5) hoặc nút <b>⋮⋮</b> rồi kéo lên / xuống để đổi vị trí. Không còn bị bôi đen chữ khi kéo. Thứ tự lưu trên máy của bạn." }
    ],
    en:{ title:"Sort by deadline / start date / number, start dates shown", items:[ { title:"Key task box: Start column, sorting", text:"Wider box with a Start column; click Sub-task, Start or Deadline headers to sort." }, { title:"Sort on the Task update page", text:"⇅ button: nearest deadline, start date, Key task number. Dragging ⋮⋮ switches back to your own order. Start date shown under the deadline." } ] }
  },
  {
    id:"2026-12-10-v23.1", version:"v23.1", date:"2026-12-10",
    title:"Hộp Key task to hơn, xem kết quả từng sub-task, sửa lỗi nhóm theo loại việc",
    summary:"Bấm tên Key task ⇒ hộp mở rộng gần hết màn hình; bảng sub-task có thêm cột <b>Kết quả</b> để nắm tình hình mà không phải mở từng việc.",
    items:[
      { type:"imp", icon:"📂", title:"Hộp Key task rộng, có cột Kết quả", text:"Hộp Key task rộng hơn và dài hơn (cuộn được khi nhiều sub-task). Mỗi sub-task hiện luôn <b>kết quả / ghi chú</b> đã ghi, link bấm mở được; sub-task chưa ghi hiện \"Chưa có kết quả\". Bấm vào dòng sub-task vẫn mở hộp cập nhật như trước.", img:"updates/v23.1/hop-key-task.jpg" },
      { type:"fix", icon:"▦", title:"Nhóm theo loại việc đủ mọi nhóm", text:"Sửa lỗi <b>Nhóm theo loại việc</b> chỉ tạo nhóm đầu tiên (vd. chỉ Inventory), các Key task còn lại nằm lẫn bên dưới. Bỏ chữ \"· Key task của …\" cạnh tên Key task của người khác." }
    ],
    en:{ title:"Bigger Key task box with each sub-task's result", items:[ { title:"Wider box, Result column", text:"The Key task box is wider and taller; each sub-task row shows its result / note, links clickable." } ] }
  },
  {
    id:"2026-12-10-v23.0", version:"v23.0", date:"2026-12-10",
    title:"Xem cả Key task một chỗ, Cập nhật công việc gọn hơn, Tổng quan có Key task cần theo dõi",
    summary:"Bấm tên Key task (hoặc dòng 📂 trong hộp sub-task) ⇒ thấy tiến độ tổng và mọi sub-task bên trong. Trang Cập nhật công việc có cột <b>Loại việc</b> riêng, PIC ghi tên, nhóm theo loại việc, thu gọn. Tổng quan có danh sách <b>Key task cần theo dõi</b> theo loại việc.",
    items:[
      { type:"new", icon:"📂", title:"Hộp Key task", text:"Bấm <b>tên Key task</b> ở Cập nhật công việc, dòng <b>📂 Key task</b> trong hộp Cập nhật nhanh của sub-task, hoặc tên Key task trên thẻ Lịch ⇒ hộp riêng: tiến độ tổng, số việc xong / đang làm / quá hạn, mọi sub-task (bấm 1 dòng để cập nhật), ô <b>Kết quả chung</b>, nút <b>Sửa Key task</b> · <b>Thêm sub-task</b>.", img:"updates/v23.0/hop-key-task.jpg" },
      { type:"imp", icon:"▦", title:"Cập nhật công việc gọn, thẳng cột", text:"Cột <b>Loại việc</b> riêng sau STT; PIC ghi tên (không còn vòng tròn màu); bỏ các vòng tròn nhỏ người tham gia; sub-task thẳng cột với Key task. Sửa lỗi Key task lệch lề do nút kéo ⋮⋮.", img:"updates/v23.0/cot-loai-viec.jpg" },
      { type:"new", icon:"⊟", title:"Nhóm theo loại việc · Thu gọn", text:"Nút <b>Nhóm theo loại việc</b> (bật sẵn): đầu nhóm có số Key task, số có việc quá hạn, tiến độ trung bình; bấm tên nhóm để gập / mở. <b>Thu gọn tất cả</b> / <b>Mở tất cả</b> để chỉ xem dòng Key task.", img:"updates/v23.0/thu-gon.jpg" },
      { type:"new", icon:"📋", title:"Tổng quan: Key task cần theo dõi", text:"Danh sách Key task theo loại việc trong khoảng thời gian đang chọn (Tuần · Tháng · Từ ngày – Đến ngày), có PIC, hạn, tiến độ, số sub-task xong. Mặc định ẩn việc đã xong. Nhân viên chỉ thấy Key task mình tham gia.", img:"updates/v23.0/tong-quan.jpg" }
    ],
    en:{ title:"Whole Key task in one place, cleaner Task update page, Key tasks to follow on Overview",
      items:[ { title:"Key task box", text:"Click a Key task name (or 📂 in a sub-task box) to see overall progress and every sub-task, write the Key task result, add a sub-task." },
        { title:"Cleaner, aligned columns", text:"Separate <b>Type</b> column, PIC shown by name, no small avatar circles, sub-tasks aligned with Key tasks." },
        { title:"Group by type · Collapse", text:"Key tasks grouped by work type with overdue count and average progress; collapse all / expand all." },
        { title:"Overview: Key tasks to follow", text:"Key tasks by work type for the selected week / month / date range." } ] }
  },
  {
    id:"2026-12-10-v22.9", version:"v22.9", date:"2026-12-10",
    title:"Total KPI: tỷ lệ nhỏ (MIR) hiện đúng số",
    summary:"Thực tế / Mục tiêu dạng % dưới 10% ở <b>Total KPI</b> hiện 2 chữ số thập phân; máy chủ KPI nay giữ số thật (không làm tròn khi tính).",
    items:[
      { type:"fix", icon:"✓", title:"MIR 0,03% không còn thành 0%", text:"<b>Total KPI</b> ▸ KPI công ty / Thành viên ⇒ tỷ lệ dưới 10% hiện 2 chữ số thập phân (vd. 0.03%)." }
    ],
    en:{ title:"Total KPI: small rates (MIR) shown correctly", items:[ { title:"MIR 0.03% no longer shows 0%", text:"Rates below 10% in Total KPI keep 2 decimals." } ] }
  },
  {
    id:"2026-12-10-v22.8", version:"v22.8", date:"2026-12-10",
    title:"Lịch làm việc: Tuần xem theo giờ như Google Calendar, kéo thả để đổi giờ",
    summary:"Nút <b>Tuần</b> nay là lịch theo giờ: việc xếp đúng khung giờ, việc trước – việc sau. Kéo chuột để chọn giờ thêm việc, kéo mép dưới để kéo dài, kéo thẻ để đổi giờ hoặc dời ngày.",
    items:[
      { type:"imp", icon:"🗓️", title:"Tuần = lịch theo giờ", text:"<b>Lịch làm việc</b> ⇒ <b>Tuần</b>: việc có <b>Giờ làm</b> nằm đúng khung giờ, việc chưa có giờ ở dải <b>Cả ngày</b> phía trên, đầu mỗi cột ghi giờ còn trống. Bỏ nút \"Tuần theo giờ\" (đã gộp vào Tuần). Trên điện thoại, Tuần vẫn là danh sách theo ngày, thẻ có giờ và xếp theo giờ.", img:"updates/v22.8/keo-sang-ngay.jpg" },
      { type:"new", icon:"🖱️", title:"Kéo chọn giờ để thêm việc", text:"Kéo chuột trên chỗ trống của một ngày (vd. 13:00 – 14:30) ⇒ thả ra là mở hộp <b>Thêm việc</b> có sẵn ngày và giờ, chỉ cần gõ tên việc. Bấm 1 lần vào chỗ trống vẫn thêm việc 1 tiếng như cũ.", img:"updates/v22.8/keo-chon.jpg" },
      { type:"new", icon:"↕️", title:"Kéo dài, di chuyển việc", text:"Kéo <b>mép dưới</b> thẻ để kéo dài / rút ngắn (bước 15 phút). Kéo <b>cả thẻ</b> lên / xuống để đổi giờ, sang cột ngày khác để dời ngày (việc 1 ngày dời luôn hạn). Dời sang sau hạn cũ thì cần xin gia hạn như bình thường.", img:"updates/v22.8/keo-dai.jpg" },
      { type:"imp", icon:"🕘", title:"Tháng: hiện giờ, xếp theo giờ", text:"Ở kiểu xem <b>Tháng</b>, việc có giờ hiện giờ bắt đầu và xếp trước, theo thứ tự giờ trong ngày." }
    ]
  },
  {
    id:"2026-12-08-v22.7", version:"v22.7", date:"2026-12-08",
    title:"Báo cáo KPI: tỷ lệ nhỏ (MIR) hiện đúng số",
    summary:"Mục tiêu / Thực tế dạng % rất nhỏ (Message Inquiry Rate 0,30% · 0,40%) không còn bị làm tròn thành 0%.",
    items:[
      { type:"fix", icon:"✓", title:"MIR hiện 2 chữ số thập phân", text:"<b>Báo cáo KPI tháng / quý</b> ⇒ Mục tiêu và Thực tế dưới 10% hiện 2 chữ số thập phân (vd. 0,3% ⇒ 0.3%, 0,03% ⇒ 0.03%). Mục tiêu MIR theo tháng trong file KPI đã sửa về 0,30% (Event) và 0,40% (Product)." }
    ],
    en:{ title:"KPI report: small rates (MIR) shown correctly", items:[ { title:"MIR with 2 decimals", text:"Targets and actuals below 10% now show 2 decimals instead of rounding to 0%." } ] }
  },
  {
    id:"2026-12-08-v22.6", version:"v22.6", date:"2026-12-08",
    title:"Lịch chỉ hiện sự kiện MKT từ REPORT_EVENT",
    summary:"Thẻ <b>SK</b> trên Lịch làm việc nay chỉ lấy sự kiện ở sheet <b>REPORT_EVENT</b> của file MKT Offline — không còn sự kiện kế hoạch (PLAN_EVENT).",
    items:[
      { type:"imp", icon:"★", title:"Sự kiện MKT theo REPORT_EVENT", text:"<b>Lịch làm việc</b> ⇒ thẻ <b>SK</b> chỉ gồm sự kiện ở sheet REPORT_EVENT (file MKT Offline), hiện đúng các ngày diễn ra. Sự kiện REPORT_EVENT chưa điền ô Date nằm ở nút <b>n chưa có ngày</b> cạnh ô Sự kiện MKT.", img:"updates/v22.6/lich.jpg" }
    ],
    en:{ title:"Calendar shows MKT events from REPORT_EVENT only",
      items:[ { title:"MKT events from REPORT_EVENT", text:"<b>Work calendar</b> ⇒ <b>SK</b> cards now come only from the REPORT_EVENT sheet of the MKT Offline file, on the event days. REPORT_EVENT rows without a Date are listed under <b>n without date</b> next to the MKT events box." } ] }
  },
  {
    id:"2026-12-08-v22.5", version:"v22.5", date:"2026-12-08",
    title:"Sửa lỗi: sự kiện MKT hiện trên mọi ngày của lịch",
    summary:"Sự kiện kế hoạch chưa điền ngày ở file MKT Offline không còn hiện lặp từ ngày 01 đến 31 trên Lịch làm việc.",
    items:[
      { type:"fix", icon:"★", title:"Sự kiện MKT đúng ngày", text:"<b>Lịch làm việc</b> ⇒ thẻ <b>SK</b> chỉ hiện đúng các ngày diễn ra. Sự kiện kế hoạch chưa điền ô Date lấy ngày từ tên (vd. \"20261201-03 …\" ⇒ 01–03/12); không có ngày thì không hiện trên lịch mà nằm ở nút <b>n chưa có ngày</b> cạnh ô Sự kiện MKT. Sự kiện ghi 2 lần (kế hoạch + báo cáo) chỉ hiện 1 thẻ.", img:"updates/v22.5/lich.jpg" }
    ],
    en:{ title:"Fix: MKT events shown on every day of the calendar",
      items:[ { title:"MKT events on the right days", text:"<b>Work calendar</b> ⇒ <b>SK</b> cards now show only on the event days. Planned events without a Date take the date from their name (e.g. \"20261201-03 …\" ⇒ 01–03 Dec); events with no date are listed under <b>n without date</b> next to the MKT events box. Events recorded twice (plan + report) show once." } ] }
  },
  {
    id:"2026-12-07-v22.4", version:"v22.4", date:"2026-12-07",
    title:"Lịch theo giờ như Google Calendar, giờ trống, sự kiện MKT trên lịch, kéo thả Key task",
    summary:"Lịch làm việc có thêm kiểu xem <b>Ngày</b> và <b>Tuần theo giờ</b>: việc có giờ làm hiện đúng khung giờ, thấy ngay hôm nay còn giờ trống nào. Lịch sự kiện MKT hiện trên lịch. Cập nhật công việc kéo thả được Key task.",
    items:[
      { type:"new", icon:"◷", title:"Lịch theo giờ", text:"<b>Lịch làm việc</b> ⇒ chọn <b>Ngày</b> hoặc <b>Tuần theo giờ</b>. Việc có giờ làm hiện đúng khung giờ; xem riêng lịch của mình thì vùng xanh nhạt và dòng <b>Trống</b> cho biết giờ còn rảnh (8:00–17:30). Bấm chỗ trống để thêm việc đúng giờ, kéo thẻ để đổi giờ.", img:"updates/v22.4/ngay.jpg" },
      { type:"new", icon:"⏱", title:"Ô Giờ làm (không bắt buộc)", text:"Khi thêm / sửa việc có ô <b>Giờ làm (từ – đến)</b>. Ai không cần thì để trống. Trên Google Sheet giờ làm nằm ở cột cuối <b>Giờ làm (từ – đến)</b>, gõ được dạng 09:00-10:30." },
      { type:"new", icon:"★", title:"Sự kiện MKT trên lịch", text:"Lịch hiện thẻ <b>SK</b> theo dữ liệu Event Report (file MKT Offline + app Sự kiện MKT). Bấm thẻ để xem thời gian, địa điểm, sản phẩm, trạng thái. Tắt / bật ở ô <b>Sự kiện MKT</b>.", img:"updates/v22.4/sukien.jpg" },
      { type:"imp", icon:"⇅", title:"Kéo thả Key task", text:"<b>Cập nhật công việc</b> ⇒ giữ biểu tượng ⋮⋮ ở đầu Key task (hoặc cạnh sub-task) rồi kéo lên / xuống để xếp theo ý bạn. Thứ tự lưu trên máy; bấm <b>Về thứ tự mặc định</b> để trả lại." }
    ],
    en:{ title:"Hour-based calendar like Google Calendar, free time, MKT events on the calendar, drag key tasks",
      items:[ { title:"Hour-based calendar", text:"<b>Work calendar</b> ⇒ pick <b>Day</b> or <b>Week by hour</b>. Tasks with working hours sit in their time slot; on your own calendar the light green area and the <b>Free</b> line show your free hours (8:00–17:30). Click an empty slot to add a task at that time, drag a card to move it." },
              { title:"Working hours field (optional)", text:"Adding / editing a task now has <b>Working hours (from – to)</b>. Leave it empty if you don't need it. In the Google Sheet it is the last column <b>Giờ làm (từ – đến)</b>, typed like 09:00-10:30." },
              { title:"MKT events on the calendar", text:"The calendar shows <b>SK</b> cards from the Event Report data (MKT Offline file + MKT Event app). Click a card for time, place, products and status. Toggle with <b>MKT events</b>." },
              { title:"Drag key tasks", text:"<b>Update tasks</b> ⇒ hold the ⋮⋮ handle on a key task (or next to a sub-task) and drag up / down. The order is saved on this device; <b>Reset to default order</b> restores it." } ] }
  },
  {
    id:"2026-12-04-v22.3", version:"v22.3", date:"2026-12-04",
    title:"Ai cũng gửi được báo cáo tháng; bỏ việc của app Sự kiện khỏi quá hạn",
    summary:"Mọi người có nút <b>Xuất PDF báo cáo tháng</b> ở trang Báo cáo tháng. Việc tự sinh của app Sự kiện MKT không còn bị tính là quá hạn trên Report Hub.",
    items:[
      { type:"fix", icon:"✉", title:"Gửi báo cáo tháng", text:"Trang <b>Báo cáo tháng</b> ⇒ <b>Xuất PDF báo cáo tháng</b> ⇒ chọn Gửi thử cho chính tôi · Gửi cho team · Tải 2 file PDF. Trước đây chỉ Team Leader thấy nút này." },
      { type:"fix", icon:"!", title:"Quá hạn đúng thực tế", text:"Việc tự sinh của app Sự kiện MKT và bài đăng sự kiện đồng bộ không còn tính vào nút <b>Quá hạn</b>, email quá hạn 7:00 và trừ điểm KBI. Chuông <b>Nhắc tôi</b> cũng không còn nhận nhắc việc quá hạn của app này." }
    ],
    en:{ title:"Everyone can send the monthly report; event-app tasks no longer count as overdue",
      items:[ { title:"Send the monthly report", text:"<b>Monthly report</b> page ⇒ <b>Export monthly PDF</b> ⇒ test to myself · send to team · download 2 PDFs. Only team leaders saw this button before." },
              { title:"Real overdue counts", text:"Auto-generated tasks of the MKT Event app and synced event posts no longer count in <b>Overdue</b>, the 7:00 overdue email or KBI deductions. The <b>Mentions</b> bell no longer gets this app's overdue reminders." } ] }
  },
  {
    id:"2026-12-03-v21.8", version:"v21.8", date:"2026-12-03",
    title:"Tổng quan chỉ việc của tôi, số đếm thống nhất, xoá Key task chặt hơn",
    summary:"Nhân viên mở <b>Tổng quan</b> chỉ thấy việc của mình. Số trên tab phòng ban và dòng \"việc chưa xong\" nay cùng một cách đếm. Chỉ người phụ trách, người tạo, HOD, Giám đốc mới xoá được cả Key task.",
    items:[
      { type:"imp", icon:"◉", title:"Tổng quan: việc của tôi", text:"Nhân viên mở <b>Tổng quan</b> ⇒ số liệu, danh sách Quá hạn / Đang thực hiện và Deadline bị miss chỉ gồm việc của mình. Trưởng nhóm, HOD, Giám đốc vẫn chọn xem từng người như cũ.", img:"updates/v21.8/tongquan.jpg" },
      { type:"fix", icon:"#", title:"Số đếm thống nhất", text:"Số trên tab phòng ban (Marketing & Sales, Back Office, Management) = <b>số việc chưa xong của bạn</b> ở phòng đó, khớp dòng \"x việc chưa xong\". Trước đây tab đang mở lại đếm số Key task khớp bộ lọc (gồm cả việc đã xong)." },
      { type:"imp", icon:"≡", title:"Báo cáo tuần gọn hơn", text:"Bỏ hàng chọn phòng ban lặp lại trong khung (đã có tab phòng ban phía trên). % cạnh mỗi Key task ghi rõ tính trên bao nhiêu việc trong báo cáo, vd. <b>0% · 1 việc</b>.", img:"updates/v21.8/baocao.jpg" },
      { type:"fix", icon:"!", title:"Xoá cả Key task", text:"Chỉ <b>người phụ trách Key task, người tạo, HOD, Giám đốc</b> (và Admin) mới thấy nút xoá Key task. Hệ thống cũng chặn ở máy chủ. Sub-task của mình vẫn xoá được như cũ." }
    ],
    en:{ title:"Overview shows my tasks, consistent counts, stricter key-task deletion",
      items:[ { title:"Overview: my tasks", text:"Staff opening <b>Overview</b> now see only their own figures, overdue / in-progress lists and missed deadlines. Team leaders, HODs and the Director can still pick people as before." },
              { title:"Consistent counts", text:"The number on each department tab = <b>your open tasks</b> in that department, matching the \"x open tasks\" line. The active tab used to count key tasks matching the filter, completed ones included." },
              { title:"Tidier weekly report", text:"The duplicate department row inside the report box is gone (the department tabs are above). The % next to each key task now says how many tasks it covers, e.g. <b>0% · 1 task</b>." },
              { title:"Deleting a whole key task", text:"Only the <b>key-task owner, its creator, HODs and the Director</b> (and the Admin) see the delete button for a key task. The server enforces it too. You can still delete your own sub-tasks." } ] }
  },
  {
    id:"2026-12-02-v21.7", version:"v21.7", date:"2026-12-02",
    title:"Cập nhật công việc: chỉ việc của tôi, thanh lọc nổi gọn trên điện thoại",
    summary:"Trang <b>Cập nhật công việc</b> mặc định chỉ hiện việc của bạn. Key task của người khác chỉ hiện dải tiêu đề gọn. Trên điện thoại, mọi bộ lọc gom vào 1 thanh nổi để nhường chỗ cho nội dung công việc.",
    items:[
      { type:"fix", icon:"✓", title:"Không còn thấy Key task của người khác", text:"Trước đây chỉ cần có 1 sub-task của bạn (kể cả ở tuần khác) là cả Key task của người khác hiện ra, có khi là thẻ trống. Nay Key task của người khác chỉ hiện khi <b>có sub-task của bạn trong khoảng đang xem</b>, và chỉ là dải tiêu đề gọn (tên · người phụ trách), không có ô kết quả, nút sửa / xoá của Key task.", img:"updates/v21.7/viecuatoi.jpg" },
      { type:"new", icon:"◉", title:"Chọn xem việc của ai", text:"Bấm <b>Của tôi</b> ⇒ <b>Việc của tôi</b> (mặc định) · <b>Cùng Key task với tôi</b> (thêm việc đồng đội, chỉ xem). Trưởng nhóm có thêm <b>Chọn nhân sự</b> và <b>Cả nhóm</b>.", img:"updates/v21.7/phamvi.jpg" },
      { type:"imp", icon:"▽", title:"Điện thoại: 1 thanh lọc nổi", text:"Thanh nổi trong suốt: <b>Của tôi</b> · <b>‹ tuần ›</b> (bấm giữa để chọn Hôm nay / Tuần / Tháng / Mọi thời gian) · <b>Tìm</b> · <b>Lọc</b>. Cuộn xuống thanh tự ẩn, cuộn lên hiện lại. Danh sách công việc bắt đầu cao hơn khoảng 1/10 màn hình." },
      { type:"imp", icon:"≡", title:"Việc tôi đã tạo / giao", text:"Key task bạn tạo hoặc giao cho người khác (còn mở) nằm trong nhóm thu gọn ở cuối danh sách. Bấm để xem. Việc vừa thêm vẫn hiện ngay đầu danh sách như trước.", img:"updates/v21.7/dagiao.jpg" },
      { type:"fix", icon:"!", title:"Hộp nhắc không chồng nhau", text:"Đầu tháng, <b>Thư nhắc việc</b> chờ hộp nhắc <b>Báo cáo KPI</b> đóng rồi mới hiện. Thông báo nhỏ \"Bạn có n thông báo mới\" không còn đè thanh dưới trên điện thoại." }
    ],
    en:{ title:"Task updates: my tasks only, a compact floating filter bar on phones",
      items:[ { title:"Other people's key tasks no longer clutter the list", text:"A key task owned by someone else now appears only when <b>one of your sub-tasks falls in the period you are viewing</b>, and only as a compact title strip (name · owner) without its result box or edit / delete buttons." },
              { title:"Choose whose tasks to show", text:"Tap <b>Mine</b> ⇒ <b>My tasks</b> (default) · <b>Key tasks I take part in</b> (teammates' tasks, view only). Team leaders also get <b>Pick people</b> and <b>Whole team</b>." },
              { title:"Phone: one floating filter bar", text:"A translucent bar: <b>Mine</b> · <b>‹ week ›</b> (tap the middle for Today / Week / Month / All time) · <b>Search</b> · <b>Filter</b>. It hides while you scroll down and comes back when you scroll up." },
              { title:"Tasks I created / assigned", text:"Open key tasks you created or assigned to others sit in a collapsed group at the end of the list. Tasks you have just added still show at the top." },
              { title:"Reminders no longer overlap", text:"The task reminder letter now waits for the KPI report reminder to close. The small \"new notifications\" toast no longer covers the phone's bottom bar." } ] }
  },
  {
    id:"2026-12-02-v21.6", version:"v21.6", date:"2026-12-02",
    title:"Đề xuất mang tài sản ra khỏi công ty ngay trên Report Hub",
    summary:"Đề xuất mang laptop, máy chiếu, đèn, tay khoan… ra ngoài và duyệt ngay trên Report Hub — không cần mở file theo dõi tài sản. Luồng duyệt và email giữ như cũ.",
    items:[
      { type:"new", icon:"💼", title:"Gửi đề xuất", text:"Thanh trên cùng ▸ <b>Tài sản</b> (điện thoại: <b>⋯</b> ▸ Mang tài sản ra ngoài) ⇒ chọn ngày mang ra, ngày trả, mục đích, tài sản + số lượng ⇒ <b>Gửi đề xuất</b>. Hệ thống ghi vào file và gửi email xin duyệt: nhân viên ⇒ Trưởng bộ phận (Tuyen / Hoa), Trưởng bộ phận ⇒ Giám đốc.", img:"updates/v21.6/de-xuat.jpg" },
      { type:"new", icon:"✓", title:"Duyệt ngay trên Hub", text:"Người duyệt thấy số đỏ trên nút <b>Tài sản</b> ⇒ tab <b>Chờ tôi duyệt</b> ⇒ Duyệt / Từ chối từng tài sản (từ chối cần lý do) ⇒ <b>Xác nhận & gửi email</b>. Người đề xuất nhận email kết quả như trước; bấm link trong email xin duyệt là mở đúng chỗ này.", img:"updates/v21.6/duyet.jpg" },
      { type:"imp", icon:"≡", title:"Theo dõi đề xuất của tôi", text:"Tab <b>Đề xuất của tôi</b>: trạng thái từng tài sản (chờ duyệt / đã duyệt / không duyệt + lý do), huỷ được khi còn chờ duyệt. <b>Đang ở ngoài</b>: tài sản đang được mang ra hôm nay. Mai và Minh Trang đã có trong danh sách người dùng.", img:"updates/v21.6/cua-toi.jpg" }
    ],
    en:{ title:"Propose taking assets out of the office right on Report Hub",
      items:[ { title:"Send a proposal", text:"Top bar ▸ <b>Assets</b> (phone: <b>⋯</b> ▸ Take assets out) ⇒ pick the out date, return date, purpose, assets and quantities ⇒ <b>Send proposal</b>. The system writes to the tracking sheet and emails the approver: staff ⇒ Head of department (Tuyen / Hoa), Head of department ⇒ Director." },
              { title:"Approve on the Hub", text:"Approvers see a red number on <b>Assets</b> ⇒ <b>To approve</b> tab ⇒ Approve / Reject each asset (a reason is required to reject) ⇒ <b>Confirm & send email</b>. The requester gets the result email as before; the link in the request email opens this screen." },
              { title:"Track my proposals", text:"<b>My proposals</b> shows each asset's status and lets you cancel while pending. <b>Currently out</b> lists assets taken out today. Mai and Minh Trang are now included." } ] }
  },
  {
    id:"2026-12-02-v21.5", version:"v21.5", date:"2026-12-02",
    title:"Giao diện điện thoại gọn hơn, có nút Cài app",
    summary:"Trên điện thoại: thanh trên cùng chỉ còn nút chính, các chức năng phụ vào nút <b>⋯</b>; bộ lọc và tuỳ chọn được thu gọn để nhìn rõ công việc; nút <b>Cài app</b> luôn hiện.",
    items:[
      { type:"imp", icon:"⋯", title:"Thanh trên cùng gọn, nút ⋯ (Thêm)", text:"Thanh trên cùng còn: Lịch · Tìm · Nhắc tôi · Quá hạn · <b>Cài app</b> · <b>⋯</b>. Bấm <b>⋯</b> ⇒ Cài app lên điện thoại, Chờ duyệt, Việc đã giao, Bảng tin, Thông báo cập nhật, Hướng dẫn, Màu giao diện. Trước đây các nút tràn ra ngoài màn hình nên không thấy nút Cài app.", img:"updates/v21.5/them.jpg" },
      { type:"imp", icon:"▽", title:"Cập nhật công việc: nút Bộ lọc", text:"Loại việc, Nhân sự, Tài liệu tham chiếu, Xem cả key task, Nhắc việc ưu tiên nằm trong nút <b>Bộ lọc</b> cạnh ô tìm kiếm (số = bộ lọc đang bật). Danh sách công việc hiện ngay dưới, không phải cuộn qua các nút.", img:"updates/v21.5/congviec.jpg" },
      { type:"imp", icon:"≡", title:"Lịch: nút Tuỳ chọn", text:"Trang Lịch chỉ còn <b>Thêm việc</b>, <b>Gửi báo cáo</b> và <b>Tuỳ chọn</b>. Bấm <b>Tuỳ chọn</b> ⇒ Đề xuất công tác, Gửi email, Toàn màn hình, tiến độ, bộ lọc.", img:"updates/v21.5/lich.jpg" }
    ],
    en:{ title:"Cleaner phone layout with an Install app button",
      items:[ { title:"Compact top bar and ⋯ (More) button", text:"The top bar keeps Calendar · Search · Mentions · Overdue · <b>Install app</b> · <b>⋯</b>. Tap <b>⋯</b> for Install app, Approvals, Assigned tasks, Activity feed, What's new, User guide and Theme colour. Previously the buttons overflowed the screen, so Install app could not be seen." },
              { title:"Task updates: Filters button", text:"Task type, People, Reference documents, Show whole key task and Priority reminders sit in the <b>Filters</b> button next to search (the number shows active filters). The task list now starts right below." },
              { title:"Calendar: Options button", text:"The Calendar page keeps <b>Add task</b>, <b>Send report</b> and <b>Options</b>. Tap <b>Options</b> for business trip proposal, email, full screen, progress and filters." } ] }
  },
  {
    id:"2026-12-02-v21.4", version:"v21.4", date:"2026-12-02",
    title:"Sửa lỗi Key task giao cho người khác bị ẩn sau khi thêm sub-task",
    summary:"Key task bạn <b>tạo hoặc giao</b> cho người khác luôn hiện ở Cập nhật công việc, kèm mọi sub-task, kể cả khi bạn không phải PIC.",
    items:[
      { type:"fix", icon:"✓", title:"Không còn mất Key task sau khi điền sub-task", text:"Trước đây: tạo Key task giao cho người khác, thêm / điền sub-task xong thì Key task biến mất khỏi danh sách (bị lọc \"chỉ việc của tôi\"). Nay việc do bạn tạo / giao luôn hiện; việc còn mở không bị ẩn theo tuần." }
    ],
    en:{ title:"Fixed: key tasks assigned to others disappeared after adding a sub-task",
      items:[ { title:"Key tasks no longer vanish", text:"Previously a key task you created for someone else disappeared after you added or filled a sub-task (filtered by \"my tasks only\"). Tasks you created or assigned now always show; open ones are not hidden by the week filter." } ] }
  },
  {
    id:"2026-12-02-v21.3", version:"v21.3", date:"2026-12-02",
    title:"Email duyệt và giao việc mở thẳng đúng công việc",
    summary:"Email xin duyệt nội dung, xin gia hạn, việc được giao có link <b>Mở công việc</b>: bấm là Report Hub mở đúng phòng ban và cuộn tới công việc đó.",
    items:[
      { type:"imp", icon:"@", title:"Link Mở công việc trong email", text:"Bấm <b>Mở công việc</b> trong email ⇒ Report Hub mở tab Cập nhật công việc, đổi phòng ban nếu cần và tô sáng đúng công việc (kể cả việc của người khác). Bộ lọc bạn đã chọn không bị đổi." }
    ],
    en:{ title:"Approval and assignment emails open the exact task",
      items:[ { title:"Open task link in emails", text:"Click <b>Open task</b> in an email ⇒ Report Hub opens Task updates, switches department if needed and highlights that task (including other people's tasks). Your saved filters stay unchanged." } ] }
  },
  {
    id:"2026-12-02-v21.2", version:"v21.2", date:"2026-12-02",
    title:"Cài Report Hub như ứng dụng trên máy tính và điện thoại",
    summary:"Bấm <b>Cài app</b> trên thanh trên cùng (hoặc menu tài khoản) để cài Report Hub. Mở từ biểu tượng <b>MMH Report</b> như một ứng dụng, tự cập nhật.",
    items:[
      { type:"new", icon:"↓", title:"Nút Cài app", text:"Máy tính (Chrome / Edge): bấm <b>Cài app</b> ⇒ hộp cài của trình duyệt ⇒ <b>Cài đặt</b>. App có trong Start menu / Dock. iPhone: bấm nút ⇒ hướng dẫn <b>Chia sẻ ▸ Thêm vào MH chính</b>. Android: hộp cài hiện ngay.", img:"updates/v21.2/caiapp-maytinh.jpg" },
      { type:"imp", icon:"✓", title:"App luôn là bản mới nhất", text:"App đã cài lấy dữ liệu và giao diện mới từ mạng mỗi lần mở, không giữ bản cũ. iPhone: lần đầu mở app đăng nhập lại 1 lần.", img:"updates/v21.2/caiapp-iphone.jpg" }
    ],
    en:{ title:"Install Report Hub as an app on computer and phone",
      items:[
        { title:"Install app button", text:"Computer (Chrome / Edge): click <b>Install app</b> ⇒ the browser install box ⇒ <b>Install</b>. The app appears in the Start menu / Dock. iPhone: the button shows how to <b>Share ▸ Add to Home Screen</b>. Android: the install box opens right away." },
        { title:"Always the latest version", text:"The installed app loads new data and screens from the network every time it opens. iPhone: sign in once the first time you open the app." }
      ] }
  },
  {
    id:"2026-12-02-v21.1", version:"v21.1", date:"2026-12-02",
    title:"Nút Quá hạn trên thanh trên cùng, tạm tắt xin gia hạn",
    summary:"Bấm nút đỏ <b>Quá hạn</b> để mở bảng việc quá hạn của bạn và hoàn thành ngay. Link trong email 7:00 mở thẳng bảng này. <b>Xin gia hạn</b> tạm tắt: đổi hạn ghi thẳng như trước.",
    items:[
      { type:"new", icon:"!", title:"Nút Quá hạn trên thanh trên cùng", text:"Có việc quá hạn ⇒ nút đỏ <b>Quá hạn</b> kèm số việc. Bấm ⇒ bảng <b>Việc quá hạn</b>: <b>✓ Hoàn thành</b> (bấm 2 lần), <b>📅 Gia hạn</b>, <b>✏️</b> sửa chi tiết. Việc ở phòng ban khác có nút chuyển ngay trong bảng.", img:"updates/v21.1/quahan.jpg" },
      { type:"imp", icon:"@", title:"Email quá hạn 7:00 mở thẳng bảng Việc quá hạn", text:"Email cảnh báo mỗi sáng có link <b>Mở danh sách việc quá hạn</b> và ảnh hướng dẫn. Bấm link ⇒ Report Hub mở đúng phòng ban và hiện bảng để cập nhật." },
      { type:"imp", icon:"⏸", title:"Tạm tắt Xin gia hạn deadline", text:"Đổi hạn muộn hơn không cần chờ duyệt nữa: sửa hạn là lưu ngay như trước. Xin duyệt nội dung (Thiết kế / Content) vẫn giữ." }
    ],
    en:{ title:"Overdue button on the top bar, deadline extension approval paused",
      items:[
        { title:"Overdue button on the top bar", text:"When you have overdue tasks, a red <b>Overdue</b> button shows the count. Click it to open the <b>Overdue tasks</b> list: <b>✓ Complete</b> (click twice), <b>📅 Extend</b>, <b>✏️</b> edit details. Tasks in other departments have a switch button in the list." },
        { title:"7:00 overdue email opens the list directly", text:"The morning email has an <b>Open overdue list</b> link and a how-to picture. Click it ⇒ Report Hub opens the right department with the list ready to update." },
        { title:"Deadline extension approval paused", text:"Moving a deadline later no longer waits for approval: change the date and it saves right away. Content review (Design / Content) stays." }
      ] }
  },
  {
    id:"2026-12-01-v21.0", version:"v21.0", date:"2026-12-01",
    title:"Cập nhật công việc gọn hơn, xin gia hạn có duyệt, duyệt nội dung qua email",
    summary:"Cập nhật công việc mặc định <b>tuần này</b> và chỉ việc của bạn. Dời hạn muộn hơn cần người duyệt. Task Thiết kế / Content gửi Giang duyệt. Tổng quan, KPI, Lịch làm việc gọn hơn. Sửa lỗi sub-task mới tự hiện <b>Completed</b>.",
    items:[
      { type:"fix", icon:"✓", title:"Sub-task mới không còn tự Completed", text:"Giao việc / thêm sub-task ⇒ trạng thái đúng <b>To Do</b>. Các dòng bị hiện sai trước đây đã được sửa lại trên Sheet." },
      { type:"imp", icon:"✓", title:"Cập nhật công việc: tuần này, việc của bạn", text:"Mở <b>Cập nhật công việc</b> ⇒ hiện tuần này, chỉ sub-task của bạn. Bật <b>Xem cả key task</b> để thấy việc của đồng nghiệp (Management bật sẵn). Bỏ dạng Bảng và khung Cập nhật kết quả lặp dưới dòng. Kéo biểu tượng ⋮⋮ để đổi thứ tự sub-task.", img:"updates/v21.0/congviec.jpg" },
      { type:"imp", icon:"✓", title:"Quá hạn đúng người", text:"Người phụ trách Key task chỉ bị báo quá hạn khi hạn Key task đã qua. Người khác chỉ thấy quá hạn ở sub-task của chính mình." },
      { type:"new", icon:"✓", title:"Xin gia hạn deadline", text:"Đổi hạn <b>muộn hơn</b> ⇒ hộp <b>Xin gia hạn</b>: chọn hạn mới, ghi lý do ⇒ <b>Gửi yêu cầu</b>. Trưởng bộ phận duyệt; việc của Trưởng bộ phận hoặc do Giám đốc giao ⇒ Giám đốc duyệt. Hạn chỉ đổi khi được duyệt.", img:"updates/v21.0/giahan.jpg" },
      { type:"new", icon:"✓", title:"Nút Chờ duyệt", text:"Thanh trên cùng ▸ <b>Chờ duyệt</b>: duyệt / từ chối yêu cầu gia hạn và nội dung, xem yêu cầu của mình. Email báo cũng có link mở thẳng yêu cầu.", img:"updates/v21.0/choduyet.jpg" },
      { type:"new", icon:"✓", title:"Xin duyệt nội dung Thiết kế / Content", text:"Task Thiết kế / Content (Marketing) ▸ <b>Xin duyệt nội dung</b> ▸ dán link bản thiết kế ⇒ email tới Giang. Giang <b>Duyệt</b> hoặc <b>Yêu cầu chỉnh sửa</b> kèm nhận xét; nhận xét ghi vào cột Kết quả.", img:"updates/v21.0/noidung.jpg" },
      { type:"imp", icon:"✓", title:"Tổng quan: danh sách việc + deadline bị miss", text:"Bỏ thống kê Sales. <b>Quá hạn</b> và <b>Đang thực hiện</b> thành danh sách dọc; bảng <b>Deadline bị miss theo PIC</b> (30 ngày, từ đầu FY, số ngày trễ trung bình).", img:"updates/v21.0/tongquan.jpg" },
      { type:"imp", icon:"✓", title:"KPI: bảng so sánh chi tiết", text:"Bỏ thẻ KPI từng người. Bảng <b>So sánh KPI</b> có thêm cột: tháng ⇒ quý lũy kế + FY · quý ⇒ từng tháng · FY ⇒ Q1–Q4. Bấm 1 người để xem chi tiết.", img:"updates/v21.0/kpi.jpg" },
      { type:"imp", icon:"✓", title:"Lịch làm việc: chọn người gọn", text:"Nút chọn người mở danh sách có ô <b>Tìm nhân sự</b>; người có việc trong kỳ xếp trước, người không có việc gom xuống cuối.", img:"updates/v21.0/lich.jpg" }
    ],
    en:{ title:"Cleaner task updates, deadline extension approval, content approval by email",
      items:[
        { title:"New sub-tasks no longer show Completed", text:"Assigning / adding a sub-task now shows <b>To Do</b>. Rows shown wrongly before have been corrected in the Sheet." },
        { title:"Task updates: this week, your tasks", text:"<b>Task updates</b> opens on this week with only your sub-tasks. Turn on <b>Show whole key task</b> to see colleagues' tasks (on by default in Management). Table view and the repeated result box were removed. Drag ⋮⋮ to reorder sub-tasks." },
        { title:"Overdue for the right person", text:"A key task owner is warned only when the key task deadline has passed. Others see overdue only on their own sub-tasks." },
        { title:"Request a deadline extension", text:"Moving a deadline <b>later</b> opens <b>Request extension</b>: pick the new date, give a reason ⇒ <b>Send request</b>. The Head of Department approves; HOD tasks or tasks assigned by the Director ⇒ the Director approves. The date changes only after approval." },
        { title:"Pending approvals button", text:"Top bar ▸ <b>Pending approvals</b>: approve / reject extension and content requests, see your own requests. Email notices link straight to the request." },
        { title:"Content approval for Design / Content tasks", text:"Design / Content task (Marketing) ▸ <b>Request content approval</b> ▸ paste the design link ⇒ email to Giang. Giang <b>Approves</b> or <b>Requests changes</b> with a comment; the comment is added to the Result column." },
        { title:"Overview: task lists + missed deadlines", text:"Sales statistics removed. <b>Overdue</b> and <b>In progress</b> are vertical lists; a <b>Missed deadlines by PIC</b> table (30 days, since FY start, average days late)." },
        { title:"KPI: detailed comparison table", text:"Per-person KPI cards removed. The <b>KPI comparison</b> table has more columns: month ⇒ quarter to date + FY · quarter ⇒ each month · FY ⇒ Q1–Q4. Click a person for details." },
        { title:"Work calendar: compact people picker", text:"The people button opens a list with <b>Search staff</b>; people with tasks in the period come first, people without tasks are grouped at the end." }
      ] }
  },
  {
    id:"2026-11-21-v20.1", version:"v20.1", date:"2026-11-21",
    title:"Sub-task đang lưu không còn bị nhân bản",
    summary:"Sửa lỗi: thêm sub-task (hoặc Key task) khi máy chủ đang bận ⇒ dòng <b>đang lưu</b> hiện lặp lại nhiều lần mỗi lần danh sách tải lại. Trên Google Sheet chỉ có 1 dòng — các dòng lặp chỉ nằm trên màn hình.",
    items:[
      { type:"fix", icon:"✓", title:"Mỗi việc vừa thêm chỉ hiện 1 dòng", text:"Thêm sub-task ▸ app hiện ngay 1 dòng <b>đang lưu</b> ▸ lưu xong tự đổi sang số task thật. Dù danh sách tải lại nhiều lần trong lúc chờ, dòng đó không còn bị nhân đôi. Nếu đang thấy dòng lặp: tải lại trang (F5) là hết." }
    ],
    en:{ title:"Pending sub-tasks are no longer duplicated",
      items:[
        { title:"Each new task shows one row only", text:"Add a sub-task ▸ the app shows one <b>saving</b> row at once ▸ it switches to the real task number when saved. Reloading the list while it waits no longer duplicates the row. If you still see duplicates: reload the page (F5)." }
      ] }
  },
  {
    id:"2026-11-18-v20.0", version:"v20.0", date:"2026-11-18",
    title:"Gửi email khảo sát cho Marketing ngay trên Report Hub",
    summary:"Khảo sát bác sĩ tạo bằng hệ thống khảo sát MMH tự có task <b>Khảo sát bác sĩ · …</b> trên Report Hub. Task có nút <b>Gửi email khảo sát</b>: xem trước email, mã QR, rồi gửi cho Team Marketing; task tự chuyển Hoàn thành.",
    items:[
      { type:"new", icon:"✉", title:"Nút Gửi email khảo sát trên task", text:"Cập nhật công việc ▸ mở Key task của sự kiện ▸ dòng <b>Khảo sát bác sĩ · …</b> ▸ bấm <b>Gửi email khảo sát</b>. Dòng ghi rõ <b>Chưa gửi</b> / <b>Đã gửi</b>.", img:"updates/v20.0/nut-gui-email.jpg" },
      { type:"new", icon:"◎", title:"Xem trước rồi xác nhận gửi", text:"Hộp hiện mục tiêu, số câu, nhóm câu hỏi, link khảo sát, link kết quả và nguyên văn email (To Thương, Trang · CC Tuyên, Nguyễn Hà, kèm mã QR). Bấm <b>Xác nhận hoàn thành &amp; gửi email</b> ⇒ <b>Gửi email</b> ⇒ email đi, task chuyển <b>Completed</b>.", img:"updates/v20.0/xem-truoc-email.jpg" }
    ],
    en:{ title:"Send the survey email to Marketing from Report Hub",
      items:[
        { title:"Send survey email button on the task", text:"Update tasks ▸ open the event Key task ▸ row <b>Khảo sát bác sĩ · …</b> ▸ click <b>Send survey email</b>. The row shows <b>Not sent</b> / <b>Sent</b>." },
        { title:"Preview, then confirm", text:"The box shows the objective, number of questions, question groups, survey and result links and the exact email (To Thuong, Trang · CC Tuyen, Nguyen Ha, with the QR code). Click <b>Confirm done &amp; send email</b> ⇒ <b>Send</b> ⇒ the email goes out and the task becomes <b>Completed</b>." }
      ] }
  },
  {
    id:"2026-11-18-v19.9", version:"v19.9", date:"2026-11-18",
    title:"Key task sự kiện không bị lặp",
    summary:"Nhóm Marketing: khi thêm Key task trùng tên một sự kiện đã có Key task (kể cả ở tháng khác), app gợi ý thêm thành <b>sub-task</b> để không lặp việc. Sự kiện tạo trên app Sự kiện MKT cũng có trong danh sách gợi ý tên.",
    items:[
      { type:"new", icon:"🗂️", title:"Cảnh báo Key task sự kiện bị trùng", text:"Cập nhật công việc ▸ Thêm Key task ▸ gõ tên sự kiện đã có Key task ⇒ hộp <b>Sự kiện này đã có Key task</b>: bấm Key task có sẵn để thêm thành sub-task, hoặc <b>Vẫn tạo Key task mới</b> khi thật cần." },
      { type:"imp", icon:"↗", title:"Mở sự kiện trên app Sự kiện MKT", text:"Key task sự kiện có thêm nút <b>App</b> cạnh nút Folder ⇒ mở đúng sự kiện trên app Sự kiện MKT (việc theo 3 giai đoạn, tuyển sinh, ấn phẩm)." }
    ],
    en:{ title:"No more duplicate event Key tasks",
      items:[
        { title:"Warning for duplicate event Key tasks", text:"Update tasks ▸ Add Key task ▸ type the name of an event that already has a Key task ⇒ the box <b>This event already has a Key task</b>: click the existing Key task to add a sub-task, or <b>Create a new Key task anyway</b> when really needed." },
        { title:"Open the event in the MKT Events app", text:"Event Key tasks have a new <b>App</b> button next to Folder ⇒ opens the event in the MKT Events app (3-phase tasks, enrolment, materials)." }
      ] }
  },
  {
    id:"2026-11-17-v19.8", version:"v19.8", date:"2026-11-17",
    title:"Sửa, xoá và tải dữ liệu mượt hơn",
    summary:"Sửa kết quả, trạng thái, % hoàn thành… giờ không còn làm app tải lại cả danh sách sau mỗi lần sửa. Máy chủ cũng trả dữ liệu nhanh hơn khi nhiều người cùng dùng.",
    items:[
      { type:"imp", icon:"⚡", title:"Sửa liên tiếp không bị khựng", text:"Sửa nhiều ô liền nhau ⇒ thay đổi hiện ngay, app chỉ đối chiếu với Google Sheet <b>1 lần</b> sau khi bạn ngừng sửa khoảng 8 giây (trước đây tải lại cả danh sách sau mỗi ô).", img:"" },
      { type:"fix", icon:"↻", title:"Không còn báo \"Có cập nhật mới\" vì chính mình", text:"Sau khi bạn sửa, khoảng 1 phút sau app không còn tự tải lại lần thứ hai và báo \"Có cập nhật mới\" nữa.", img:"" },
      { type:"imp", icon:"◎", title:"Nhiều người cùng dùng vẫn nhanh", text:"Khi có người vừa sửa, máy chủ dựng sẵn dữ liệu mới một lần cho mọi người; kiểm tra thay đổi định kỳ nhẹ hơn, nên mở app, sửa, xoá ít phải chờ hơn.", img:"" }
    ],
    en:{ title:"Smoother editing, deleting and loading",
      items:[
        { title:"Consecutive edits no longer stutter", text:"Edit several cells in a row ⇒ changes show at once and the app checks with Google Sheets only <b>once</b>, about 8 seconds after you stop (previously it reloaded the whole list after every cell)." },
        { title:"No more \"New updates\" caused by your own edit", text:"About a minute after you edit, the app no longer reloads a second time and shows \"New updates\"." },
        { title:"Fast even when many people work at once", text:"When someone edits, the server prepares the new data once for everyone and the periodic change check is lighter, so opening, editing and deleting wait less." }
      ] }
  },
  {
    id:"2026-11-17-v19.7", version:"v19.7", date:"2026-11-17",
    title:"Thống kê gửi báo cáo: lịch làm việc 2027 và luật mới",
    summary:"Báo cáo tuần phải gửi <b>trong ngày làm việc cuối của tuần</b> (theo lịch MMH Việt Nam / Thái Lan, đã có lịch 2027). Báo cáo KPI tháng / quý không còn tính đúng hạn vì bạn tự gửi từ hộp thư.",
    items:[
      { type:"imp", icon:"↻", title:"Báo cáo tuần: gửi trong ngày cuối tuần", text:"Hạn = ngày làm việc cuối của tuần (thứ 7 đi làm, ngày lễ theo lịch MMH). Gửi trong ngày đó, trước 23:59 ⇒ <b>Đúng hạn</b>; gửi trước ngày đó ⇒ <b>Gửi sớm</b>; sau 23:59 ⇒ <b>Muộn</b>.", img:"" },
      { type:"imp", icon:"↻", title:"Thống kê chỉ còn báo cáo tuần", text:"Menu Thống kê gửi báo cáo (Admin / Director / HOD) ▸ bảng và file Excel chỉ tính báo cáo tuần, thêm cột <b>Gửi sớm</b>; lịch làm việc 2026–2027 nằm ở sheet Lịch làm việc.", img:"" }
    ],
    en:{ title:"Report statistics: 2027 working calendar and new rules",
      items:[
        { title:"Weekly report: send it on the last working day", text:"Deadline = the last working day of the week (MMH Vietnam / Thailand calendar). Sent on that day before 23:59 ⇒ <b>On time</b>; earlier ⇒ <b>Early</b>; after 23:59 ⇒ <b>Late</b>." },
        { title:"Statistics count weekly reports only", text:"Report statistics (Admin / Director / HOD): the table and the Excel file count weekly reports only, with a new <b>Early</b> column. KPI reports are no longer counted." }
      ] }
  },
  {
    id:"2026-11-17-v19.6", version:"v19.6", date:"2026-11-17",
    title:"Báo cáo công tác: bạn tự gửi email báo cáo từ hộp thư của mình",
    summary:"Lưu báo cáo công tác xong, app soạn sẵn email báo cáo — To <b>Giám đốc</b>, CC <b>trưởng phòng</b> và <b>người đi cùng</b>. Bạn mở Outlook / Gmail, dán nội dung và <b>tự gửi</b>; email không còn gửi từ địa chỉ của hệ thống.",
    items:[
      { type:"new", icon:"✉", title:"Khung Gửi email báo cáo công tác", text:"Lịch ▸ bấm chuyến công tác ▸ điền 3 mục ▸ <b>Lưu báo cáo</b> ⇒ hiện khung có To · CC · Tiêu đề và nội dung. Bấm <b>Outlook</b>, <b>Gmail</b> hoặc <b>Ứng dụng mail</b> (nội dung tự sao chép) ⇒ dán (Ctrl+V) ⇒ gửi ⇒ quay lại bấm <b>Đã gửi</b>.", img:"updates/v19.6/gui-email.jpg" },
      { type:"imp", icon:"↻", title:"Biết chuyến nào đã gửi email", text:"Mở lại chuyến đi đã có báo cáo: chưa gửi ⇒ nút <b>Soạn email báo cáo</b>; đã gửi ⇒ hiện giờ gửi và nút <b>Gửi lại email</b>.", img:"updates/v19.6/dai-chua-gui.jpg" },
      { type:"imp", icon:"?", title:"Không mở được hộp thư", text:"Trong khung gửi email bấm <b>Không mở được hộp thư?</b> ▸ <b>Gửi thay</b> ⇒ hệ thống gửi giúp, người nhận trả lời về email của bạn.", img:"" }
    ],
    en:{ title:"Business trip report: you send the report e-mail from your own mailbox",
      items:[
        { title:"Send the business trip report e-mail", text:"Calendar ▸ click the trip ▸ fill in the 3 sections ▸ <b>Save report</b> ⇒ a box shows To · CC · Subject and the content. Click <b>Outlook</b>, <b>Gmail</b> or <b>Mail app</b> (content copied) ⇒ paste (Ctrl+V) ⇒ send ⇒ come back and click <b>I have sent it</b>." },
        { title:"See which trips have been e-mailed", text:"Re-open a trip with a report: not sent ⇒ <b>Write the report e-mail</b>; sent ⇒ the time it was sent and <b>Send again</b>." },
        { title:"Cannot open your mailbox", text:"In the e-mail box click <b>Cannot open your mailbox?</b> ▸ <b>Send for me</b> ⇒ the system sends it; replies go to your own e-mail." }
      ] }
  },
  {
    id:"2026-11-16-v19.5", version:"v19.5", date:"2026-11-16",
    title:"Báo cáo tuần: thấy rõ đang xem phòng ban nào",
    summary:"Trang <b>Báo cáo tuần</b> chỉ hiện việc của <b>phòng ban đang chọn</b>. Trước đây ở chế độ toàn màn hình không thấy mình đang ở phòng nào, nên lùi về các tuần trước có thể trống dù việc vẫn còn đủ ở phòng khác. Nay phòng ban hiện ngay trên thanh công cụ, và khi trống app báo việc đang nằm ở phòng nào.",
    items:[
      { type:"fix", icon:"▦", title:"Hàng Phòng ban trên Báo cáo tuần", text:"Mở <b>Báo cáo tuần</b> ⇒ cạnh ô chọn tuần có hàng <b>Phòng ban</b> (Marketing & Sales · Back Office · Management), phòng đang xem được tô nổi. Bấm tên phòng để chuyển, tuần và bộ lọc nhân sự giữ nguyên.", img:"updates/v19.5/xem-phong-co-viec.jpg" },
      { type:"imp", icon:"?", title:"Trống thì báo việc ở phòng khác", text:"Tuần đang xem không có việc ⇒ khung trống ghi rõ đang xem phòng nào, lọc theo ai, kèm nút <b>Có n việc ở … · Xem</b> (chuyển sang phòng có việc) và <b>Xem cả nhóm</b> (bỏ lọc nhân sự).", img:"updates/v19.5/phong-ban-trong.jpg" },
      { type:"imp", icon:"◎", title:"Quản lý không có việc ở phòng đang xem", text:"Trưởng phòng / quản lý chuyển sang phòng mà bản thân không có việc ⇒ Báo cáo tuần tự hiện việc của cả phòng thay vì để trống.", img:"" }
    ],
    en:{ title:"Weekly report: you can see which department you are viewing",
      items:[
        { title:"Department row on the weekly report", text:"Open the <b>Weekly report</b> ⇒ next to the week picker there is a <b>Department</b> row (Marketing & Sales · Back Office · Management) with the current one highlighted. Click a department to switch; the week and the people filter are kept." },
        { title:"Empty week points to the other departments", text:"When the week has no tasks, the empty box shows the current department and filter, plus <b>n item(s) in … · View</b> (switch to the department that has them) and <b>Show the whole team</b> (clear the people filter)." },
        { title:"Managers without tasks in a department", text:"A head / manager who switches to a department where they have no tasks of their own now sees the whole department on the weekly report instead of an empty page." }
      ] }
  },
  {
    id:"2026-11-09-v19.4", version:"v19.4", date:"2026-11-09",
    title:"Báo cáo KPI: hạn ngày 05, bạn tự gửi email từ hộp thư của mình",
    summary:"Báo cáo KPI tháng và báo cáo KPI quý (tự đánh giá) có hạn <b>ngày 05</b>. Hệ thống không còn gửi báo cáo cho người khác: app soạn sẵn nội dung + file Word, <b>bạn tự gửi email</b> từ hộp thư của mình tới Trưởng bộ phận và Tổng Giám đốc, CC Kế toán.",
    items:[
      { type:"imp", icon:"✉", title:"Soạn email để gửi", text:"Mở <b>Báo cáo KPI tháng</b> hoặc <b>quý</b> ▸ điền lý do, hành động… ▸ bấm <b>Soạn email để gửi</b> ⇒ nội dung được sao chép sẵn, chọn <b>Outlook / Gmail / Ứng dụng mail</b> ⇒ hộp thư mở với người nhận và tiêu đề điền sẵn ⇒ dán nội dung (Ctrl+V), đính kèm file Word (<b>Tải file Word</b>), tự gửi ⇒ bấm <b>Đã gửi</b>.", img:"updates/v19.4/kpithang.jpg" },
      { type:"imp", icon:"⏰", title:"Nhắc hạn từ ngày 01 đến ngày 05", text:"Ngày 01–05 hằng tháng, khi mở app sẽ nhắc 1 lần mỗi ngày (còn mấy ngày / hôm nay là hạn); ngày 06–10 nhắc <b>quá hạn</b>. Tháng đầu quý nhắc thêm Báo cáo KPI quý. Bấm <b>Đã gửi</b> trong khung báo cáo hoặc <b>Đã gửi, không nhắc nữa</b> trên lời nhắc ⇒ thôi nhắc. Áp dụng mọi phòng ban, cả CRM.", img:"updates/v19.4/nhachan.jpg" },
      { type:"imp", icon:"✓", title:"Đã gửi được ghi nhận", text:"Bấm <b>Đã gửi</b> ⇒ khung hạn ghi lúc bạn gửi và thống kê gửi báo cáo tính đúng hạn / muộn theo lúc đó. Nút <b>Gửi bản sao về email của tôi</b> chỉ gửi 1 bản tham khảo cho chính bạn.", img:"updates/v19.4/dagui.jpg" }
    ],
    en:{ title:"KPI reports: due on day 05, you send the e-mail from your own mailbox",
      items:[
        { title:"Compose e-mail", text:"Open the <b>Monthly</b> or <b>Quarterly KPI Report</b> ▸ fill it in ▸ <b>Compose e-mail</b>: the content is copied, choose <b>Outlook / Gmail / Mail app</b> ⇒ your mailbox opens with recipients and subject filled in ⇒ paste (Ctrl+V), attach the Word file, send it yourself ⇒ click <b>I have sent it</b>." },
        { title:"Reminders from day 01 to day 05", text:"From day 01 to 05 the app reminds you once a day (days left / due today); days 06–10 show an <b>overdue</b> reminder. The first month of a quarter also reminds the quarterly report. <b>I have sent it</b> or <b>Already sent</b> stops the reminders." },
        { title:"Sending is recorded", text:"<b>I have sent it</b> records the time for the report statistics. <b>Send a copy to my e-mail</b> only sends a reference copy to you." }
      ] }
  },
  {
    id:"2026-11-09-v19.3", version:"v19.3", date:"2026-11-09",
    title:"Thống kê gửi báo cáo có thêm CRM Thailand Dental",
    summary:"File Excel thống kê gửi báo cáo nay đọc cả báo cáo tuần gửi từ CRM Thailand Dental (lịch làm việc Thái Lan).",
    items:[
      { type:"imp", icon:"#", title:"Thêm nguồn CRM Thailand Dental", text:"Bấm <b>Thống kê gửi báo cáo</b> trên thanh trên cùng (Admin / Giám đốc / HOD) ▸ <b>Xuất Excel</b> ⇒ báo cáo tuần của Yong, Man, Sui gửi từ CRM Thailand Dental được tính đúng hạn / muộn / chưa gửi theo lịch Thái Lan. Danh sách nguồn ghi riêng <b>CRM Thailand Surgical</b> và <b>CRM Thailand Dental</b>." }
    ],
    en:{ title:"Report submission statistics now include the Thailand Dental CRM",
      items:[
        { title:"New source: CRM Thailand Dental", text:"Top bar ▸ <b>Report stats</b> (Admin / Director / HOD) ▸ <b>Export Excel</b>: weekly reports of Yong, Man and Sui sent from the Thailand Dental CRM are counted with the Thailand working calendar." }
      ] }
  },
  {
    id:"2026-11-02-v19.2", version:"v19.2", date:"2026-11-02",
    title:"Báo cáo KPI: lời chào đúng xưng hô, xác nhận gửi ngay trên khung",
    summary:"Sửa lỗi bấm <b>Gửi báo cáo KPI tháng</b> mà không có gì xảy ra trên một số máy. Lời chào tự xưng hô theo chức danh người nhận.",
    items:[
      { type:"fix", icon:"✓", title:"Gửi chính thức không còn \"im lặng\"", text:"Bấm <b>Gửi báo cáo KPI tháng</b> (hoặc quý) ⇒ thanh xác nhận hiện ngay dưới khung, ghi rõ gửi tới ai ⇒ bấm <b>Xác nhận gửi</b>. Gửi xong khung ghi giờ gửi và người nhận. Trước đây trình duyệt chặn hộp hỏi nên bấm Gửi không có gì xảy ra.", img:"updates/v19.2/xacnhan.jpg" },
      { type:"imp", icon:"✉", title:"Lời chào theo chức danh", text:"Lời chào tự điền: <b>Dear chị Tuyên</b>, <b>Dear chị Hòa</b>, <b>Dear sếp Hà</b> theo người nhận; nhóm Thái: <b>Dear Ha san</b>. Vẫn sửa được trước khi gửi." }
    ],
    en:{ title:"KPI report: greetings by title, send confirmation inside the window",
      items:[
        { title:"Sending no longer does \"nothing\"", text:"Click <b>Send monthly (or quarterly) KPI report</b>: a confirmation bar shows the recipients right below the window ⇒ <b>Confirm & send</b>. After sending, the window shows the time and recipients. Before, browsers that block pop-up questions did nothing." },
        { title:"Greeting by title", text:"The greeting is filled in by recipient: Dear chị Tuyên, Dear chị Hòa, Dear sếp Hà; Thailand team: Dear Ha san. It can still be edited." }
      ] }
  },
  {
    id:"2026-11-02-v19.1", version:"v19.1", date:"2026-11-02",
    title:"Báo cáo KPI tháng và quý theo quy trình mới MMHSOP_009: đúng biểu mẫu, hạn ngày 05",
    summary:"Theo <b>Quy trình quản lý KPI MMHSOP_009</b> (hiệu lực 01/10/2026): Báo cáo KPI tháng (biểu mẫu <b>FM01</b>) và Báo cáo KPI quý (<b>FM02</b>) làm ngay trên Report Hub, gửi <b>Trưởng bộ phận + Tổng Giám đốc, CC Kế toán</b>, hạn <b>ngày 05</b>. File Word đúng mẫu tự đính kèm.",
    items:[
      { type:"new", icon:"📊", title:"Báo cáo KPI tháng theo biểu mẫu FM01", text:"KPI ▸ <b>Báo cáo KPI tháng</b> ⇒ mục tiêu / thực tế / % tự điền từ file KPI ⇒ ghi <b>lý do đạt / chưa đạt</b> cho từng chỉ tiêu, hành động tháng tới, điểm nổi bật, khó khăn, hỗ trợ cần thiết ⇒ <b>Gửi</b>. Email theo đúng bố cục FM01, kèm file Word.", img:"updates/v19.1/kpithang.jpg" },
      { type:"new", icon:"📝", title:"Báo cáo KPI quý theo biểu mẫu FM02", text:"KPI ▸ <b>Báo cáo KPI quý</b> (thay Setting Expectation) ⇒ KPI quý tự điền, kết quả tối đa 130% (trừ KPI doanh số) ⇒ điền 5 mục năng lực (1–5), điểm tốt, cần cải thiện, mức EE / AE / PA / NA ⇒ <b>Gửi báo cáo KPI quý</b> hoặc <b>Tải file Word</b> để trình ký.", img:"updates/v19.1/kpiquy.jpg" },
      { type:"imp", icon:"⏰", title:"Hạn mới ngày 05, gửi đúng người", text:"Báo cáo KPI tháng: chậm nhất <b>ngày 05</b> hằng tháng; báo cáo KPI quý: <b>ngày 05 tháng đầu quý kế tiếp</b> (trước đây 16:00 ngày 02 / 17:00 ngày 09). Người nhận tự điền theo quy trình. Popup nhắc vào ngày 05 nếu chưa gửi; Thống kê gửi báo cáo tính theo hạn mới.", img:"updates/v19.1/nhachan.jpg" },
      { type:"imp", icon:"📄", title:"Nhóm Việt Nam mẫu tiếng Việt, nhóm Thái mẫu tiếng Anh", text:"File Word dùng đúng mẫu của quy trình: các phòng ban Việt Nam (Marketing, Sales, Back office…) dùng bản tiếng Việt; nhóm Thái Lan dùng bản tiếng Anh. Bấm <b>Tải file Word</b> để lưu bản riêng.", img:"updates/v19.1/word.jpg" }
    ],
    en:{ title:"Monthly and quarterly KPI reports follow the new procedure MMHSOP_009: official forms, due on day 05",
      items:[
        { title:"Monthly KPI report on form FM01", text:"KPI ▸ <b>Monthly KPI report</b>: targets, actuals and % are filled from the KPI file. Write the <b>reason for each target</b>, next-month actions, highlights, challenges and support needed, then <b>Send</b>. The e-mail follows FM01 and the Word file is attached." },
        { title:"Quarterly KPI report on form FM02", text:"KPI ▸ <b>Quarterly KPI report</b> (replaces Setting Expectation): quarter KPIs are pre-filled, results capped at 130% except sales KPIs. Fill the 5 competencies (1–5), strengths, improvements and EE / AE / PA / NA, then send it or download the Word file for signature." },
        { title:"New deadline: day 05, sent to the right people", text:"Monthly KPI report by <b>day 05</b>; quarterly report by <b>day 05 of the first month of the next quarter</b> (was 16:00 on day 02 / 17:00 on day 09). Recipients: Department Head + General Director, CC Accounting. A reminder pops up on day 05 if not sent yet." },
        { title:"Vietnamese form for Vietnam teams, English form for Thailand", text:"The Word file uses the official form: Vietnamese for Vietnam departments (Marketing, Sales, Back office…), English for the Thailand team." }
      ] }
  },
  {
    id:"2026-11-02-v19.0", version:"v19.0", date:"2026-11-02",
    title:"Nút Nhắc tôi: được @nhắc tên hay giao việc ở app Sự kiện MKT là thấy ngay trên Report Hub",
    summary:"App <b>Sự kiện MKT</b> có thảo luận, biên bản họp và giao việc. Khi ai đó <b>@nhắc tên bạn</b>, giao việc cho bạn hoặc có việc chờ bạn duyệt, Report Hub báo ngay ở nút <b>Nhắc tôi</b> (số đỏ) — bấm là mở đúng chỗ bên app Sự kiện.",
    items:[
      { type:"new", icon:"@", title:"Nút Nhắc tôi trên thanh trên cùng", text:"Bấm <b>Nhắc tôi</b> (biểu tượng @, cạnh Hướng dẫn) ⇒ xem danh sách: được @nhắc tên trong thảo luận / <b>biên bản họp</b>, được giao việc, việc chờ duyệt, việc bị trả lại. Bấm 1 dòng ⇒ mở đúng việc ở app Sự kiện MKT, dòng đó được đánh dấu đã xem.", img:"updates/v19.0/nhactoi.jpg" }
    ],
    en:{ title:"Mentions button: see @mentions and assignments from the MKT Events app right in Report Hub",
      items:[ { title:"Mentions button on the top bar", text:"Click <b>Nhắc tôi</b> (the @ icon next to Guide) to see when someone @mentions you in a discussion or <b>meeting note</b>, assigns you a task, sends you something to review or returns your work in the MKT Events app. Click a line to open that exact place in MKT Events; it is marked as read." } ] }
  },
  {
    id:"2026-10-31-v18.9", version:"v18.9", date:"2026-10-31",
    title:"Bảng Cập nhật công việc hiển thị đúng · xem được cả sub-task của người khác trong key task",
    summary:"Cột <b>Công việc</b> ở dạng Bảng không còn bị bóp hẹp. PIC giờ xem được <b>mọi sub-task</b> của key task mình tham gia, kể cả việc của đồng nghiệp (chỉ xem).",
    items:[
      { type:"fix", icon:"▦", title:"Dạng Bảng không còn vỡ cột Công việc", text:"Cập nhật công việc ▸ <b>Bảng</b>: trước đây trên màn hình nhỏ hoặc khi phóng to trình duyệt, cột <b>Công việc</b> chỉ còn vài ký tự, chữ xuống dòng từng chữ. Nay cột luôn đủ rộng để đọc tên việc; bảng hẹp quá thì cuộn ngang.", img:"updates/v18.9/bang.jpg" },
      { type:"new", icon:"👥", title:"Xem cả key task", text:"Cập nhật công việc ▸ nút <b>Xem cả key task</b> (bật sẵn) ⇒ hiện mọi sub-task của những key task bạn tham gia, kể cả việc của người khác. Dòng của người khác ghi <b>chỉ xem</b> (có khoá 🔒 ở dạng Danh sách) — xem được tiến độ, kết quả nhưng không sửa. Tắt nút ⇒ chỉ còn việc của bạn.", img:"updates/v18.9/danhsach.jpg" }
    ],
    en:{ title:"Task update table fixed · see every sub-task of your key tasks",
      items:[
        { title:"Table view no longer squeezes the Task column", text:"Task update ▸ Table: on small screens or with browser zoom, the Task column used to shrink to a few characters. It now always stays wide enough to read; a narrow table scrolls sideways." },
        { title:"All sub-tasks of my key tasks", text:"Task update ▸ the All sub-tasks of my key tasks switch (on by default) shows every sub-task in the key tasks you take part in, including colleagues' work. Their rows are marked view only — you can follow progress and results but not edit. Switch it off to see only your own tasks." }
      ] }
  },
  {
    id:"2026-10-29-v18.8", version:"v18.8", date:"2026-10-29",
    title:"Thêm video từ MMH Library vào buổi đào tạo · học online tính hoàn thành đúng",
    summary:"Video đào tạo đã làm xong được lưu trong <b>MMH Library</b> theo 3 thư mục: <b>Sản phẩm · Kiến thức chuyên môn · Kỹ năng</b>. Trainer chọn video ngay trong buổi đào tạo trên Lịch, PIC xem và học online trên Training Hub.",
    items:[
      { type:"new", icon:"▶", title:"Thêm video từ MMH Library", text:"Lịch ▸ bấm buổi đào tạo của bạn ▸ phần <b>Tài liệu đào tạo</b> ▸ <b>Thêm video từ MMH Library</b> ▸ lọc Sản phẩm / Kiến thức chuyên môn / Kỹ năng hoặc gõ tên ▸ <b>Thêm vào buổi</b>. Video vào danh sách tài liệu và Training Hub của buổi; PIC xem ≥ 70% mỗi video là hoàn thành.", img:"updates/v18.8/chon-video.jpg" },
      { type:"fix", icon:"✓", title:"Học online: tính hoàn thành và chứng chỉ đúng", text:"Học xong bài cuối đúng lúc hệ thống đang làm mới danh sách bài trước đây có thể không được cấp chứng chỉ ⇒ nay luôn được tính. Admin học xong khoá (không phải trainer của khoá) nay cũng được cấp chứng chỉ. Khoá có bài kiểm tra mà làm bài chưa đạt không còn hiện \"Hoàn thành\".", img:"updates/v18.8/nut-thu-vien.jpg" }
    ],
    en:{ title:"Add videos from MMH Library to training sessions · correct online-learning completion",
      items:[
        { title:"Add videos from MMH Library", text:"Calendar ▸ open your training session ▸ Training materials ▸ Add video from MMH Library ▸ filter Product / Knowledge / Skill or search ▸ Add to session. The video joins the session on Training Hub; watching ≥ 70% of each video counts as completed." },
        { title:"Online learning: correct completion and certificates", text:"Finishing the last lesson while the lesson list was refreshing could previously skip the certificate; it is now always counted. Admins who finish a course they do not teach now receive the certificate too. Courses with a test no longer show “Completed” when the test was not passed." }
      ] }
  },
  {
    id:"2026-10-29-v18.7", version:"v18.7", date:"2026-10-29",
    title:"Sửa trên Google Sheet hiện ngay trên Report Hub · báo cáo tuần đủ dòng",
    summary:"Thêm việc hoặc sửa thẳng trên Google Sheet (vd. chuyển sang Completed) giờ hiện trên Report Hub sau tối đa 1 phút, và báo cáo tuần luôn lấy dữ liệu mới nhất.",
    items:[
      { type:"fix", icon:"↻", title:"Dữ liệu sửa trên Sheet hiện ngay", text:"Thêm dòng, sửa kết quả hay đổi trạng thái thẳng trên Google Sheet ⇒ Report Hub tự cập nhật sau tối đa 1 phút, không cần tải lại trang." },
      { type:"fix", icon:"✉", title:"Báo cáo tuần không còn thiếu dòng", text:"Bấm <b>Gửi báo cáo</b> ⇒ hệ thống đọc thẳng Google Sheet ngay lúc gửi. Trang <b>Báo cáo tuần</b> và hộp gửi cũng tự lấy bản mới nhất nên bảng xem trước khớp với email." }
    ],
    en:{ title:"Sheet edits show up right away · complete weekly reports",
      items:[
        { title:"Sheet edits show up right away", text:"Rows added or edited directly in Google Sheet (e.g. set to Completed) appear in Report Hub within 1 minute, without reloading the page." },
        { title:"Weekly reports no longer miss rows", text:"Send report ⇒ the system reads Google Sheet at the moment of sending. The Weekly report page and the send dialog also load the latest data, so the preview matches the e-mail." }
      ] }
  },
  {
    id:"2026-10-23-v18.6", version:"v18.6", date:"2026-10-23",
    title:"Thống kê gửi báo cáo đúng hạn / muộn · gửi email tự đánh giá quý",
    summary:"Mỗi email báo cáo tuần, báo cáo KPI tháng, tự đánh giá quý được ghi nhận và so với hạn nộp theo <b>lịch làm việc MMH Việt Nam / Thái Lan</b>. Admin, Director, HOD xuất được thống kê từng PIC ra Excel.",
    items:[
      { type:"new", icon:"▥", title:"Thống kê gửi báo cáo (Excel)", text:"Thanh trên cùng ▸ <b>Thống kê báo cáo</b> (hoặc Ctrl+K gõ \"thống kê\") ▸ chọn tháng ▸ <b>Xuất Excel</b>. Mỗi PIC · kỳ lấy email gần nhất: báo cáo tuần gửi trước 24:00 ngày làm việc cuối của tuần (tính cả thứ 7 đi làm, ngày lễ), KPI tháng trước 16:00 ngày 02, tự đánh giá quý trước 17:00 ngày 09 tháng đầu quý sau. Chỉ Admin, Director, HOD hoặc người được cấp quyền.", img:"updates/v18.6/v186stat.jpg" },
      { type:"new", icon:"✉", title:"Gửi email tự đánh giá quý", text:"KPI ▸ <b>Setting Expectation</b> ▸ điền xong ▸ <b>Gửi email</b> ⇒ file Word tự đính kèm, người nhận điền sẵn theo quản lý của bạn (sửa được) ▸ <b>Gửi</b>. Có <b>Gửi thử cho tôi</b>. Gửi bằng nút này mới được tính là đã nộp tự đánh giá quý.", img:"updates/v18.6/v186se.jpg" }
    ],
    en:{ title:"Report submission statistics (on time / late) · e-mail the quarterly self-evaluation",
      items:[
        { title:"Report statistics (Excel)", text:"Top bar ▸ Report stats (or Ctrl+K “stats”) ▸ choose the months ▸ Export Excel. The latest e-mail per PIC and period is compared with the deadline: weekly report before 24:00 on the last working day of the week (MMH Vietnam / Thailand calendar), monthly KPI before 16:00 on day 02, quarterly self-evaluation before 17:00 on day 09 of the next quarter. Admin, Director, HOD or granted users only." },
        { title:"E-mail the quarterly self-evaluation", text:"KPI ▸ Setting Expectation ▸ fill in ▸ Send e-mail ⇒ the Word file is attached and recipients are pre-filled from your manager ▸ Send. Only e-mails sent this way count as submitted." }
      ] }
  },
  {
    id:"2026-10-23-v18.5", version:"v18.5", date:"2026-10-23",
    title:"Báo cáo tuần: việc quá hạn thành mục riêng",
    summary:"Email + PDF <b>báo cáo tuần</b> không còn lặp việc quá hạn ở cả kết quả tuần này lẫn kế hoạch tuần sau — tất cả gom vào mục riêng <b>Overdue tasks</b>.",
    items:[
      { type:"imp", icon:"!", title:"Mục riêng Overdue tasks", text:"Bấm <b>Gửi báo cáo</b> ▸ Gửi ⇒ email và PDF có 3 mục: ① <b>This week</b> · ② <b>Overdue tasks</b> (việc quá deadline, chưa xong — mỗi việc 1 lần, tô đỏ) · ③ <b>Plan for next week</b>. Muốn việc ra khỏi mục quá hạn: cập nhật Completed hoặc đổi deadline (Revised deadline).", img:"updates/v18.5/v185od.jpg" }
    ],
    en:{ title:"Weekly report: overdue tasks in their own section",
      items:[ { title:"Separate Overdue tasks section", text:"Click Send report ▸ Send ⇒ the email and PDF have 3 sections: ① This week · ② Overdue tasks (past deadline, not completed — each task once, in red) · ③ Plan for next week. To move a task out of Overdue: mark it Completed or set a revised deadline." } ] }
  },
  {
    id:"2026-10-23-v18.4", version:"v18.4", date:"2026-10-23",
    title:"Báo cáo tuần có thêm buổi đào tạo",
    summary:"Email + PDF <b>báo cáo tuần</b> nay có thêm mục <b>Đào tạo (Training Hub)</b>: buổi bạn là trainer hoặc được mời trong tuần báo cáo và tuần sau. Lịch công tác (kế hoạch và báo cáo công tác) vẫn có sẵn như trước.",
    items:[
      { type:"new", icon:"◎", title:"Buổi đào tạo trong báo cáo tuần", text:"Bấm <b>Gửi báo cáo</b> ▸ chọn tuần ▸ Gửi ⇒ email và PDF có thêm khối <b>Đào tạo (Training Hub)</b>: tên buổi, giờ, vai trò (Trainer / Học viên), loại, mục đích. Phần <b>Plan for next week</b> liệt kê buổi đào tạo sắp tới. Khối <b>Lịch công tác</b> hiện kế hoạch + báo cáo công tác (Key Activities, Key Findings, Follow Up) rõ ràng hơn.", img:"updates/v18.4/v184mail.jpg" }
    ],
    en:{ title:"Weekly report now includes training sessions",
      items:[ { title:"Training sessions in the weekly report", text:"Click Send report ▸ choose the week ▸ Send ⇒ the email and PDF now include a Training (Training Hub) block: session name, time, your role (Trainer / Attendee), type and purpose. Plan for next week lists upcoming sessions. The Business trip block shows the trip plan and trip report (Key Activities, Key Findings, Follow Up) more clearly." } ] }
  },
  {
    id:"2026-10-15-v18.3", version:"v18.3", date:"2026-10-15",
    title:"Biểu đồ Sales ở Tổng quan lấy thẳng từ CRM, có bộ lọc nhóm",
    summary:"2 biểu đồ <b>Customer Visiting Rate</b> và <b>Customer Type Breakdown</b> nay đọc trực tiếp dữ liệu đi địa bàn của CRM Dental / Surgical / Eyeless (không còn trống), chọn nhóm ngay trên biểu đồ.",
    items:[
      { type:"fix", icon:"◔", title:"Biểu đồ Sales có dữ liệu trở lại, lọc theo nhóm", text:"Tổng quan ▸ Phân tích &amp; tiến độ ▸ 2 biểu đồ Sales đếm lượt đi gặp khách (CRM ▸ 6. WEEKLY REPORT, theo loại khách) và Công việc khác (ALL TASK) trong khoảng ngày đang xem. Bấm <b>Tất cả · Dental · Surgical · Eyeless</b> ở góc biểu đồ để xem từng nhóm.", img:"updates/v18.3/v183sales.jpg" }
    ],
    en:{ title:"Sales charts on Overview read directly from the CRM, with a team filter",
      items:[ { title:"Sales charts have data again, filter by team", text:"Overview ▸ Analysis ▸ the two Sales charts count customer visits (CRM ▸ 6. WEEKLY REPORT, by customer type) and other tasks (ALL TASK) in the selected period. Click All · Dental · Surgical · Eyeless on the chart to see one team." } ] }
  },
  {
    id:"2026-10-15-v18.2", version:"v18.2", date:"2026-10-15",
    title:"Cập nhật công việc gọn, đều · Key task sự kiện: gợi ý đúng tên sự kiện · MIR từ file Ads Manager",
    summary:"Dòng Key task giờ <b>đều nhau</b>. Hệ thống <b>không tự tạo Key task sự kiện</b> nữa (các key tự tạo trước đây đã được dọn) — khi đặt tên, app <b>gợi ý tên sự kiện</b> có sẵn để chọn, bài đăng MKT online của sự kiện tự thành sub-task. Tải file <b>Ads Manager</b> là có ngay MIR.",
    items:[
      { type:"imp", icon:"▤", title:"Dòng Key task gọn, đều nhau", text:"Trang <b>Cập nhật công việc</b>: hàng trên = loại việc + nhãn (Sự kiện, Quá hạn) + PIC; hàng dưới = tên Key task cùng cỡ chữ, 1 dòng (tên dài hiện “…”, rê chuột hoặc mở key để xem đủ). Kết quả tối đa 2 dòng ⇒ các dòng cao bằng nhau, thẳng hàng.", img:"updates/v18.2/v182rows.jpg" },
      { type:"new", icon:"📅", title:"Đặt tên Key task sự kiện: chọn từ danh sách sự kiện", text:"Bấm <b>Thêm Key Task</b> ▸ gõ vài chữ (vd. “compo”) hoặc chọn loại <b>Marketing-Event</b> ⇒ hiện các sự kiện trong file Marketing Offline ▸ bấm <b>Chọn</b> ⇒ điền đúng tên, loại và ngày sự kiện. Bài đăng MKT online của sự kiện (file Digital ▸ EVENT REPORT) tự thêm thành sub-task. Tên gõ lệch ⇒ app hỏi lại trước khi lưu.", img:"updates/v18.2/v182ev.jpg" },
      { type:"new", icon:"📈", title:"MIR quảng cáo Facebook: tải file Ads Manager", text:"Thanh bên ▸ <b>Liên kết</b> ▸ <b>Quảng cáo · MIR</b> (hoặc Ctrl+K “MIR”) ▸ <b>Chọn file Ads Manager</b> (.xlsx / .csv) ⇒ mỗi chiến dịch thành 1 dòng ở tab ADS REPORT (Tiếp cận, Kết quả, Chi tiêu, MIR), tab KPI MIR report tự cập nhật. Hoặc thả file vào thư mục Drive “ADS REPORT - file Ads Manager”, hệ thống tự đọc ~10 phút/lần.", img:"updates/v18.2/v182ads.jpg" }
    ],
    en:{ title:"Tidier task list · Event key tasks use the exact event name · MIR from Ads Manager files",
      items:[
        { title:"Even, compact key-task rows", text:"All tasks page: top line = type + labels (Event, Overdue) + PIC; second line = the key-task name, same size, one line (long names end with “…”, hover or open to see it all). Results take at most 2 lines, so every row has the same height." },
        { title:"Name event key tasks from the event list", text:"Add Key Task ▸ type a few letters or pick type Marketing-Event ⇒ events from the Marketing Offline file are listed ▸ click Use ⇒ the exact name, type and dates are filled in. Event posts (Digital file ▸ EVENT REPORT) are added as sub-tasks automatically. Key tasks are no longer created automatically." },
        { title:"Facebook Ads MIR: upload the Ads Manager file", text:"Sidebar ▸ Links ▸ Facebook Ads · MIR (or Ctrl+K “MIR”) ▸ choose the Ads Manager export (.xlsx / .csv) ⇒ each campaign becomes one row of ADS REPORT (reach, results, spend, MIR) and KPI MIR report is updated. Or drop the file into the Drive folder “ADS REPORT - file Ads Manager” (read every ~10 minutes)." }
      ] }
  },
  {
    id:"2026-10-13-v18.1", version:"v18.1", date:"2026-10-13",
    title:"Giao diện tiếng Anh đầy đủ hơn",
    summary:"Bấm <b>EN</b> trên thanh trên cùng: thanh công cụ, MMH Calendar, trang KPI và ô gợi ý Key task trùng nay hiển thị tiếng Anh.",
    items:[
      { type:"fix", icon:"🌐", title:"Bổ sung bản dịch tiếng Anh", text:"Bấm <b>EN</b> ▸ các nút Tìm nhanh, Hướng dẫn, Thông báo cập nhật, Việc đã giao, toàn bộ MMH Calendar, trang KPI và ô gợi ý Key task trùng hiển thị tiếng Anh (trước đây còn sót tiếng Việt)." }
    ],
    en:{ title:"More complete English interface", items:[ { title:"English translations added", text:"Click EN: Quick search, Guide, What's new, Assignments, the whole MMH Calendar, the KPI page and the duplicate key-task suggestions are now in English." } ] }
  },
  {
    id:"2026-10-13-v18.0", version:"v18.0", date:"2026-10-13",
    title:"Giao diện gọn: thanh bên 4 nhóm chức năng, xem toàn màn hình, biểu tượng nét mảnh",
    summary:"Thanh bên chia <b>Tổng quan · Cập nhật · Báo cáo · Liên kết</b>. Bấm 1 chức năng là xem <b>toàn màn hình</b>, nhấn <b>Esc</b> để quay lại chọn chức năng khác. Emoji màu được thay bằng biểu tượng nét mảnh, tiêu đề bảng nền nhạt — giống CRM.",
    items:[
      { type:"imp", icon:"▦", title:"Thanh bên 4 nhóm chức năng", text:"<b>Tổng quan</b>: Tổng quan · Tiến độ công việc · KPI. <b>Cập nhật</b>: Lịch làm việc · Cập nhật công việc · Biên bản họp. <b>Báo cáo</b>: Báo cáo tuần · Monthly Report. <b>Liên kết</b>: MMH Calendar · Thông tin thầu · Product Data · Dự trù &amp; Doanh số.", img:"updates/v18.0/sidebar.jpg" },
      { type:"new", icon:"⛶", title:"Xem toàn màn hình, Esc để quay lại", text:"Bấm 1 chức năng ở thanh bên ⇒ thanh bên tự ẩn, chức năng chiếm cả màn hình; thanh nhỏ phía trên chuyển nhanh giữa các chức năng cùng nhóm. Nhấn <b>Esc</b> (hoặc <b>‹ Chức năng</b>) để hiện lại thanh bên và chọn chức năng khác.", img:"updates/v18.0/fullscreen.jpg" },
      { type:"imp", icon:"✓", title:"Biểu tượng gọn, bảng nhã hơn", text:"Nút, nhãn, tiêu đề không còn emoji màu — dùng biểu tượng nét mảnh như CRM. Tiêu đề bảng (Cập nhật công việc, Báo cáo) đổi nền nhạt, chữ navy; khối Việc của tôi và nút Hoạt động là thẻ trắng viền mảnh." }
    ],
    en:{ title:"Cleaner layout: 4 menu groups, full-screen view, thin line icons",
      items:[
        { title:"Sidebar in 4 groups", text:"Overview: Overview · Timeline · KPI. Update: Work calendar · All tasks · Meeting minutes. Reports: Weekly · Monthly report. Links: MMH Calendar · Tender info · Product Data · Forecast & Turnover." },
        { title:"Full-screen view, Esc to go back", text:"Click a function in the sidebar ⇒ the sidebar hides and the function fills the screen; the small bar on top switches between functions of the same group. Press Esc (or ‹ Menu) to show the sidebar again." },
        { title:"Tidy icons, calmer tables", text:"Buttons, labels and titles no longer use colour emoji — thin line icons like the CRM. Table headers use a light background with navy text." }
      ] }
  },
  {
    id:"2026-10-13-v17.9", version:"v17.9", date:"2026-10-13",
    title:"Gõ tên là thấy Key task trùng · Key task sự kiện gọn, có link Folder · Họp chung còn 3 nhóm + MMH Monthly Meeting · Bỏ Duyệt công tác",
    summary:"Thêm Key task: đang gõ tên là app hiện ngay key có sẵn gần giống để thêm thành <b>sub-task</b>. Key task sự kiện MKT chỉ ghi thông tin sự kiện và có nút <b>📁 Folder</b>. Họp chung hằng tháng chỉ còn <b>Dental Sales · Surgical Sales · Marketing</b> và 1 key <b>MMH Monthly Meeting</b> cả kỳ. Nút <b>Duyệt công tác</b> đã bỏ — chỉ còn Đề xuất công tác.",
    items:[
      { type:"new", icon:"🔎", title:"Gõ tên Key task là thấy key trùng", text:"Bấm <b>Thêm Key Task</b> (hoặc Lịch ▸ Thêm việc ▸ Key task mới) ▸ gõ tên ⇒ ngay dưới ô tên hiện các key đã có tên gần giống. Bấm 1 key ⇒ việc của bạn thành <b>sub-task</b> của key đó, bấm <b>Thêm sub-task</b> là xong. Không đúng thì bấm <b>Tạo key mới</b>.", img:"updates/v17.9/smart-search.jpg" },
      { type:"imp", icon:"📂", title:"Thêm thẳng thành sub-task", text:"Sau khi chọn key có sẵn, hộp thoại đổi thành <b>Thêm sub-task</b>: tên giữ nguyên chữ bạn vừa gõ, chọn PIC và hạn như bình thường.", img:"updates/v17.9/add-sub.jpg" },
      { type:"imp", icon:"📅", title:"Key task sự kiện gọn hơn, có link Folder", text:"Task Result của key sự kiện chỉ còn: loại · sản phẩm · segment, đối tác · địa điểm, ngày, kế hoạch, tham dự thực tế, <b>Folder sự kiện</b> (link thật). Bấm nút <b>📁 Folder</b> cạnh nhãn 📅 SỰ KIỆN để mở thư mục trên Drive.", img:"updates/v17.9/event-folder.jpg" },
      { type:"imp", icon:"🗓️", title:"Key task họp chung theo nhóm mới", text:"Mỗi tháng chỉ còn <b>Internal Meeting MMYYYY · Dental Sales / Surgical Sales / Marketing</b>. Họp toàn công ty là 1 key <b>MMH Monthly Meeting FY68</b> cho cả kỳ, mỗi tháng 1 sub-task tên theo tháng (vd. <b>202610</b>). Key họp kiểu cũ còn trống tự được dọn." },
      { type:"imp", icon:"🧳", title:"Bỏ Duyệt công tác trên app", text:"Nút <b>Duyệt công tác</b> trên thanh trên cùng đã bỏ. Bạn vẫn <b>Đề xuất công tác</b> như cũ (Lịch làm việc ▸ Đề xuất công tác), email xin duyệt gửi Giám đốc theo mẫu Business Trip." }
    ],
    en:{ title:"Duplicate Key tasks shown while typing · tidy event Key tasks with a Folder link · new shared meetings · trip approval removed",
      items:[
        { title:"See duplicate Key tasks while typing", text:"Add Key Task (or Calendar ▸ Add task ▸ New key task) ▸ type the name ⇒ existing keys with a similar name appear under the box. Click one to add your task as its sub-task, or click Create new key." },
        { title:"Add directly as a sub-task", text:"After picking an existing key the dialog becomes Add sub-task: the name you typed is kept; choose PIC and dates as usual." },
        { title:"Tidier event Key tasks with a Folder link", text:"The Task Result of an event key only shows event info (type, partner, place, dates, plan, attendance, event folder link). Click 📁 Folder next to the 📅 EVENT tag to open the Drive folder." },
        { title:"New shared meeting Key tasks", text:"Monthly internal meetings now exist only for Dental Sales, Surgical Sales and Marketing. The company meeting is one Key task 'MMH Monthly Meeting FY68' for the whole year with one sub-task per month (e.g. 202610)." },
        { title:"Trip approval removed from the app", text:"The Approve trips button is gone. You still propose business trips as before; the approval request email goes to the Director using the Business Trip template." }
      ] }
  },
  {
    id:"2026-10-13-v17.8", version:"v17.8", date:"2026-10-13",
    title:"Sự kiện MKT tự thành Key task · Key task họp chung hằng tháng · Bằng chứng tham dự · Coaching",
    summary:"Sự kiện ở file <b>MKT Offline</b> tự hiện thành Key task <b>Marketing-Event</b> (bài đăng của sự kiện là sub-task), mỗi tháng có sẵn <b>1 Key task Internal Meeting</b> cho từng nhóm và toàn công ty, sự kiện offline có chỗ tải <b>bằng chứng tham dự</b>, buổi <b>Coaching</b> cần file PDF Review.",
    items:[
      { type:"new", icon:"📅", title:"Sự kiện offline ⇒ Key task tự động", text:"Thêm / sửa / xoá sự kiện ở <b>PLAN_EVENT</b> hoặc <b>REPORT_EVENT</b> (file MKT Offline) ⇒ Key task loại <b>Marketing-Event</b> trên Weekly new tự thêm / sửa / xoá theo, nhãn <b>📅 SỰ KIỆN</b>. Bài đăng của sự kiện ở <b>EVENT REPORT</b> (file Digital) hiện thành sub-task chỉ xem (vd. <i>Recap_Photo_After event</i>, kết quả = Status + Note, bắt đầu = On-air dự kiến). Bạn vẫn thêm sub-task của mình dưới key sự kiện.", img:"updates/v17.8/event-key.jpg" },
      { type:"imp", icon:"🗂️", title:"Không còn Key task họp lặp lại", text:"Mỗi tháng hệ thống tự tạo <b>Internal Meeting MMYYYY · Nhóm</b> và <b>· MMH (toàn công ty)</b>. Khi bạn thêm Key task tên có chữ <b>họp / meeting</b>, hoặc trùng tên một key trong tháng ⇒ app gợi ý <b>thêm thành sub-task</b> dưới key có sẵn.", img:"updates/v17.8/no-dup.jpg" },
      { type:"new", icon:"✅", title:"Bằng chứng tham dự sự kiện", text:"MMH Calendar ▸ mở sự kiện offline ▸ <b>Tải bằng chứng</b>: bản scan danh sách ký tên (sự kiện trực tiếp) hoặc báo cáo người tham dự xuất từ Zoom (webinar). File lưu vào folder của sự kiện; chưa có bằng chứng thì số tham dự không tính KPI.", img:"updates/v17.8/proof.jpg" },
      { type:"new", icon:"📄", title:"Coaching cần file PDF Review", text:"Tạo buổi đào tạo hình thức <b>Coaching</b> ▸ mở buổi trên MMH Calendar ▸ <b>Tải file PDF Review</b>. Chưa có file PDF thì buổi không chuyển được Completed và không tính KPI coaching." }
    ],
    en:{ title:"MKT events become Key tasks · one monthly meeting Key task · attendance proof · Coaching",
      items:[
        { title:"Offline events ⇒ automatic Key tasks", text:"Adding / editing / deleting an event in PLAN_EVENT or REPORT_EVENT (MKT Offline file) adds / updates / removes a Marketing-Event Key task on Weekly new, tagged 📅 EVENT. The event's posts in EVENT REPORT (Digital file) appear as read-only sub-tasks. You can still add your own sub-tasks." },
        { title:"No more duplicated meeting Key tasks", text:"Each month the system creates 'Internal Meeting MMYYYY · Team' and '· MMH (company)'. Adding a Key task named like a meeting, or duplicating a name in the same month, suggests adding it as a sub-task instead." },
        { title:"Event attendance proof", text:"MMH Calendar ▸ open an offline event ▸ Upload proof: signed check-in sheet (in-person) or Zoom attendee report (webinar). Saved into the event folder; without proof the actual attendance is not counted in KPI." },
        { title:"Coaching requires a PDF Review", text:"For a Coaching session, open it on MMH Calendar ▸ Upload PDF Review. Without the PDF the session cannot be set to Completed and does not count for coaching KPI." }
      ] }
  },
  {
    id:"2026-10-13-v17.7", version:"v17.7", date:"2026-10-13",
    title:"Chế độ TEST của Admin: thử mọi chức năng, ghi thật, xem dữ liệu đi đâu",
    summary:"Chỉ dành cho Admin. Report Hub chạy như người dùng <b>TEST</b>: thêm việc, đề xuất / duyệt công tác, báo cáo tuần / tháng / KPI, giao việc… đều <b>lưu thật</b> dưới tên TEST, mọi email chỉ gửi về Admin, bảng <b>Luồng dữ liệu</b> cho thấy mỗi lần lưu đi vào file nào, tab nào, dòng nào. Người khác không thấy dữ liệu TEST, không tính KPI.",
    items:[
      { type:"new", icon:"🧪", title:"Bật chế độ TEST", text:"Bấm <b>tên của bạn</b> (góc phải trên) ▸ <b>Chế độ TEST · luồng dữ liệu</b> (hoặc Ctrl+K gõ \"test\") ▸ chọn phòng nhận dữ liệu ▸ chọn vai <b>Nhân viên</b>, <b>Quản lý</b> hoặc <b>Giám đốc</b> ▸ <b>Bắt đầu</b>. Tạo việc cho người khác ⇒ người nhận tự đổi thành TEST.", img:"updates/v17.7/test-mode-pick.jpg" },
      { type:"new", icon:"➜", title:"Bảng Luồng dữ liệu", text:"Bấm nút vàng <b>TEST</b> (góc trái dưới). Mỗi lần lưu hiện ① thao tác → ② backend → ③ file ▸ tab ▸ dòng (có link) → ④ email lẽ ra gửi tới ai — chỉ gửi về Admin, tiêu đề <b>[TEST]</b>. Danh sách kịch bản tự đánh dấu chức năng đã thử.", img:"updates/v17.7/test-mode-flow.jpg" },
      { type:"new", icon:"✔", title:"Đóng vai Giám đốc duyệt công tác", text:"Đề xuất công tác ở vai Nhân viên ▸ đổi sang vai <b>Giám đốc</b> ▸ <b>Duyệt công tác</b> ▸ chọn đề xuất có nhãn <b>TEST</b> ▸ <b>Duyệt</b>. Đề xuất thật bị khoá — vẫn cần Giám đốc thật duyệt.", img:"updates/v17.7/test-mode-director.jpg" },
      { type:"imp", icon:"🧹", title:"Xoá dữ liệu test, dùng được trên điện thoại", text:"Trong bảng Luồng dữ liệu bấm <b>Xoá dữ liệu test</b>: dòng có PIC TEST, đề xuất công tác TEST + folder, việc giao cho TEST bị xoá; dữ liệu thật không bị đụng tới. <b>Thoát chế độ TEST</b> để về tài khoản của bạn.", img:"updates/v17.7/test-mode-phone.jpg" }
    ],
    en:{ title:"Admin TEST mode: try every function with real saves and see where the data goes",
      items:[
        { title:"Start TEST mode", text:"Click your name (top right) ▸ TEST mode · data flow (or Ctrl+K \"test\") ▸ pick the department that receives the data ▸ pick a role: Staff, Manager or Director ▸ Start. Tasks created for others are re-assigned to TEST." },
        { title:"Data flow panel", text:"Click the yellow TEST button (bottom left). Each save shows ① the action → ② the backend → ③ file ▸ tab ▸ row (with a link) → ④ who the e-mail would go to — it is sent to the Admin only with [TEST] in the subject. A checklist ticks off each function tested." },
        { title:"Play the Director and approve a trip", text:"Propose a trip as Staff ▸ switch to Director ▸ Approve trips ▸ select the proposal labelled TEST ▸ Approve. Real proposals are locked — they still need the real Director." },
        { title:"Delete test data, works on phones", text:"In the Data flow panel click Delete test data: rows with PIC TEST, TEST trip proposals + folders and tasks assigned to TEST are removed; real data is untouched. Exit TEST mode returns to your own account." }
      ] }
  },
  {
    id:"2026-10-11-v17.6", version:"v17.6", date:"2026-10-11",
    title:"Hướng dẫn từng bước chạy mượt hơn, cả trên điện thoại",
    summary:"Bài hướng dẫn không còn giật, không làm thu nhỏ trang trên điện thoại: app cuộn êm tới đúng chỗ, vùng sáng trượt theo và chỉ phóng to riêng nút / ô cần xem.",
    items:[
      { type:"fix", icon:"⚡", title:"Mượt, không giật", text:"Bấm <b>Hướng dẫn</b> ▸ chọn một bài: màn hình cuộn êm tới đúng chỗ, khung vàng trượt theo, nút nhỏ được phóng to riêng. Trang không còn bị co lại hay lộ bảng tin ở mép phải trên điện thoại.", img:"updates/v17.6/mobile.jpg" }
    ],
    en:{ title:"Smoother step-by-step guides, also on phones",
      items:[
        { title:"Smooth, no lag", text:"Click Guides and pick a guide: the screen scrolls smoothly to the right place, the yellow frame glides along and small buttons are enlarged on their own. Pages no longer shrink or show the side feed on phones." }
      ] }
  },
  {
    id:"2026-10-11-v17.5", version:"v17.5", date:"2026-10-11",
    title:"Hướng dẫn từng bước cho mọi chức năng",
    summary:"Bấm <b>Hướng dẫn</b> trên thanh trên cùng, chọn chức năng muốn học: app làm tối màn hình, phóng to vào đúng chỗ cần bấm và chỉ từng bước.",
    items:[
      { type:"new", icon:"❓", title:"Nút Hướng dẫn", text:"Bấm <b>Hướng dẫn</b> (hoặc Ctrl + K ▸ Hướng dẫn sử dụng) để mở danh sách 15 bài theo chức năng: thêm việc, cập nhật tiến độ, lịch, công tác, KPI, báo cáo… Chấm vàng trên nút = có bài mới hoặc vừa cập nhật.", img:"updates/v17.5/catalog.jpg" },
      { type:"new", icon:"🔍", title:"Phóng to vào từng bước", text:"Chọn một bài: app tự mở đúng màn hình, phóng to vào ô cần điền và giải thích ngắn. Bấm <b>Tiếp</b> / <b>Quay lại</b> hoặc phím ← →, bấm <b>Thoát</b> bất cứ lúc nào.", img:"updates/v17.5/zoom.jpg" },
      { type:"imp", icon:"🔄", title:"Luôn khớp với app", text:"Mỗi khi app thêm hoặc đổi chức năng, bài hướng dẫn được sửa kèm và hiện nhãn <b>Cập nhật</b> trong 14 ngày.", img:"" }
    ],
    en:{ title:"Step-by-step guides for every feature",
      items:[
        { title:"Guides button", text:"Click Guides in the top bar (or Ctrl + K) to open 15 guides by feature: adding tasks, updating progress, calendar, trips, KPI, reports… A yellow dot means a guide is new or just updated." },
        { title:"Zooms in on each step", text:"Pick a guide: the app opens the right screen, zooms in on the field to fill and explains it briefly. Use Next / Back or the arrow keys; Exit at any time." },
        { title:"Always in sync with the app", text:"Whenever a feature is added or changed, its guide is updated with it and shows an Updated label for 14 days." }
      ] }
  },
  {
    id:"2026-10-10-v17.4", version:"v17.4", date:"2026-10-10",
    title:"Giám đốc duyệt đề xuất công tác ngay trên Report Hub",
    summary:"Email đề xuất công tác của mọi phòng ban (Sales, MKT, Back Office, CRM) nay cùng 1 mẫu chuẩn và gửi thẳng tới Giám đốc. Giám đốc duyệt được nhiều đề xuất 1 lần, mỗi người đề xuất nhận email phê duyệt riêng.",
    items:[
      { type:"new", icon:"✈️", title:"Nút Duyệt công tác + số đề xuất đang chờ",
        text:"Giám đốc thấy nút <b>Duyệt công tác</b> trên thanh trên cùng, có số đỏ là số đề xuất đang chờ. Khi còn đề xuất chờ duyệt, danh sách tự mở 1 lần mỗi ngày, sau các thông báo khác.",
        img:"updates/v17.4/btn.jpg" },
      { type:"new", icon:"✅", title:"Duyệt nhiều đề xuất cùng lúc",
        text:"Tick chọn các đề xuất (hoặc <b>Chọn tất cả</b>), ghi chú nếu cần rồi bấm <b>Duyệt</b> hoặc <b>Từ chối</b> (từ chối phải ghi lý do). Mỗi người đề xuất nhận 1 email riêng theo đúng mẫu Business Trip; chuyến được duyệt tự có folder để nộp tài liệu.",
        img:"updates/v17.4/list.jpg" },
      { type:"imp", icon:"📨", title:"Email đề xuất cùng 1 mẫu, gửi Giám đốc",
        text:"Đề xuất từ Report Hub hay MMH CRM đều dùng mẫu <b>Business Trip Approval Request</b>: To Giám đốc, CC trưởng phòng và người đề xuất. Mỗi hệ thống tự lưu nhật ký đề xuất ở tab <b>Business Trip Log</b> của riêng mình; duyệt và làm báo cáo công tác vẫn theo file Business Trip như cũ.",
        img:"" }
    ],
    en:{ title:"The Director approves business trip proposals in Report Hub",
      items:[
        { title:"Approve trips button with a pending count", text:"The Director sees an Approve trips button in the top bar, with a red badge showing how many proposals are waiting. While any proposal is waiting, the list opens once a day, after the other notices." },
        { title:"Approve several proposals at once", text:"Tick the proposals (or Select all), add a note if needed, then click Approve or Reject. A rejection needs a reason. Each proposer gets their own email in the Business Trip format, and every approved trip gets a document folder automatically." },
        { title:"One email format, sent to the Director", text:"Proposals from Report Hub and MMH CRM all use the Business Trip Approval Request format: To the Director, CC the Head of Department and the proposer. Each system keeps its own log in a Business Trip Log tab. Approval and trip reports still run on the Business Trip file." }
      ] }
  },
  {
    id:"2026-10-08-v17.3", version:"v17.3", date:"2026-10-08",
    title:"Khung ô nhập rõ ràng ở mọi hộp thoại",
    summary:"Mọi ô cần điền (thêm Key task, Sub-task, báo cáo, công tác, đào tạo…) nay có viền rõ, nhìn là biết ô nào còn trống — tránh điền sót, điền nhầm.",
    en:{ title:"Clear frames on every form field", items:[
      {title:"Every field has a clear frame", text:"All input fields, drop-downs and text boxes now have a visible frame; the field you are typing in is highlighted, and quick-edit cells in the report tables always show a dashed frame."}]},
    items:[
      {type:"fix", icon:"🔲", title:"Ô nhập luôn có viền rõ", text:"Trước đây viền ô nhập rất nhạt, có ô chỉ hiện khung khi bấm vào ⇒ dễ bỏ sót. Nay mọi ô nhập / ô chọn / ô ghi chú đều có viền rõ, ô đang gõ được tô sáng; ô sửa nhanh trong bảng báo cáo luôn có viền nét đứt.", img:"updates/v17.3/fields.jpg"}
    ]
  },
  {
    id:"2026-10-08-v17.2", version:"v17.2", date:"2026-10-08",
    title:"Phân quyền: thêm quyền sửa MMH Product Data",
    summary:"Kho dữ liệu sản phẩm <b>MMH Product Data</b> nay đăng nhập bằng cùng tài khoản email với Report Hub. Admin cấp quyền sửa / upload ngay trong trang Phân quyền.",
    en:{ title:"Permissions: Product Data editing", items:[
      {title:"Product Data permission (Admin)", text:"In User permissions, Admins can now allow a person to edit and upload in MMH Product Data. Everyone signed in can view; only Admins can delete documents."}]},
    items:[
      {type:"new", icon:"🔐", title:"Quyền Product Data (Admin)", text:"Menu tên → <b>Phân quyền người dùng</b> → chọn người → bật <b>Product Data: sửa / thêm / upload</b> → Lưu quyền. Người đó thấy nút Thêm, Sửa, Thêm tài liệu trong MMH Product Data; ai đăng nhập cũng xem được, xoá tài liệu chỉ Admin.", img:"updates/v17.2/quyen_product_data.jpg"}
    ]
  },
  {
    id:"2026-10-08-v17.1", version:"v17.1", date:"2026-10-08",
    title:"Email cập nhật: mỗi email một bản cập nhật, viết tiếng Việt",
    summary:"Admin chọn đúng <b>một</b> bản cập nhật để gửi email; email Report Hub viết bằng tiếng Việt, đính kèm hướng dẫn của bản cập nhật đó và HDSD toàn hệ thống.",
    en:{ title:"Update e-mails: one update per e-mail", items:[
      {title:"One update per e-mail", text:"Admins choose one update to announce; the e-mail includes that update's guide and the complete user guide."}]},
    items:[
      {type:"imp", icon:"✉️", title:"Gửi email theo từng bản cập nhật (Admin)", text:"Thông báo cập nhật → <b>Gửi email cập nhật</b> → chọn <b>1 bản cập nhật</b> → xem trước email tiếng Việt có hình → <b>Gửi thử cho tôi</b> → <b>Gửi email</b>. Đính kèm: hướng dẫn riêng của bản đó (nếu có) + HDSD toàn hệ thống mới nhất.", img:"updates/v17.1/email_tung_ban.jpg"}
    ]
  },
  {
    id:"2026-10-07-v17.0", version:"v17.0", date:"2026-10-07",
    title:"Gửi email thông báo cập nhật cho toàn bộ nhân sự",
    summary:"Admin gửi email báo các cập nhật mới của Report Hub cho mọi người dùng, kèm hình và file HDSD đầy đủ.",
    guide:"docs/HDSD_Report_Hub_v17.0.pdf",
    en:{ title:"Update emails and full user guide", items:[
      {title:"Update emails (Admin)", text:"Update announcements like this one are now sent directly from Report Hub to all users, with screenshots and the user guide attached."},
      {title:"Full user guide", text:"The attached PDF covers the whole system, including the latest changes: mobile sign-in, KPI, company Total KPI, private calendar and reminders. It is also available from the update notice in the app."}]},
    items:[
      {type:"new", icon:"✉️", title:"Gửi email thông báo cập nhật (Admin)", text:"Bấm badge phiên bản (Thông báo cập nhật) → <b>Gửi email cập nhật</b> → tick các phiên bản cần báo, xem trước email tiếng Anh có hình → <b>Gửi thử cho tôi</b> → <b>Gửi email</b>. Email tự động, kèm file HDSD PDF, người nhận không cần trả lời.", img:"updates/v17.0/email.jpg"},
      {type:"imp", icon:"📘", title:"HDSD đầy đủ toàn hệ thống", text:"File <b>HDSD Report Hub v17.0</b> gộp mọi hướng dẫn, thêm các trang mới nhất: đăng nhập điện thoại, KPI, Total KPI, lịch riêng tư, nhắc việc. Bấm <b>Hướng dẫn chi tiết (PDF)</b> trong thông báo này để mở."}
    ]
  },
  {
    id:"2026-10-07-v16.9", version:"v16.9", date:"2026-10-07",
    title:"Total KPI công ty, KPI dễ đọc hơn, lịch riêng tư hơn",
    summary:"Quản lý có màn <b>Total KPI</b> theo mục tiêu chiến lược FY68. Tab KPI ghi rõ đang xem của ai, màu theo đúng mã màu file KPI. Lịch chỉ hiện buổi đào tạo bạn tham gia và chuyến công tác của bạn.",
    en:{ title:"Company Total KPI, clearer KPI view, private calendar", items:[
      {title:"Company Total KPI (Admin, Director, managers)", text:"<b>KPI</b> tab ▸ <b>Total KPI</b>: company sales, scores of the four perspectives (Financial · Customer · Internal Process · Learning &amp; Growth), each strategic objective, company KPIs and every member's result — by month, year-to-date or full year."},
      {title:"Always clear whose KPI you are viewing", text:"The <b>Viewing KPI of</b> bar highlights the selected person and the comparison chart marks them (◀ viewing). Colours follow the KPI file: &lt; 90% · 90–100% · 100–120% · &gt; 120%."},
      {title:"Sales not yet closed", text:"Empty sales actuals now show <b>Not closed</b> (accounting has not closed the month in the Turnover Report), with the latest closed month and the status of each data source."},
      {title:"Calendar shows only what concerns you", text:"Training sessions are visible only to the trainer and invited attendees. Other people's business trips are hidden; Managers, Directors and Admins can show them with the <b>Other people's trips</b> button."}]},
    items:[
      {type:"new", icon:"📊", title:"Total KPI công ty (Admin, Director, quản lý)", text:"Tab <b>KPI</b> ▸ <b>Total KPI công ty</b> → xem doanh số toàn công ty, điểm 4 góc nhìn (Tài chính · Khách hàng · Quy trình · Phát triển), từng mục tiêu chiến lược, KPI công ty (bấm ▸ xem chi tiết) và % của từng thành viên. Chọn Tháng / Lũy kế / Cả năm.", img:"updates/v16.9/total_kpi.jpg"},
      {type:"imp", icon:"👤", title:"Biết rõ đang xem KPI của ai", text:"Hàng nút <b>Đang xem KPI của</b> tô đậm người đang chọn; biểu đồ so sánh làm nổi người đó (◀ đang xem), người khác mờ đi. Màu % theo mã màu file KPI: &lt; 90% · 90–100% · 100–120% · &gt; 120%.", img:"updates/v16.9/kpi_nguoi.jpg"},
      {type:"fix", icon:"💵", title:"Doanh số tháng chưa chốt", text:"Ô Actual doanh số trống nay ghi <b>Chưa chốt</b> (kế toán chưa chốt tháng trên MMH Turnover Report), kèm tháng đã chốt gần nhất và trạng thái các nguồn dữ liệu ở cuối bảng."},
      {type:"imp", icon:"🔒", title:"Lịch: chỉ thấy việc liên quan đến bạn", text:"Buổi đào tạo chỉ hiện với trainer và người được mời. Chuyến công tác của người khác luôn ẩn; Manager / Director / Admin bấm nút <b>Công tác người khác</b> trên lịch để bật xem."}
    ]
  },
  {
    id:"2026-10-07-v16.8", version:"v16.8", date:"2026-10-07",
    title:"Nhắc tự đánh giá quý đúng ngày 09, trước 17:00",
    summary:"Popup nhắc hoàn thành form tự đánh giá quý trước chỉ hiện đúng ngày 09 của tháng đầu quý, trước 17:00.",
    en:{ title:"Quarterly self-assessment reminder", items:[
      {title:"Self-assessment reminder on the 9th, before 17:00", text:"The reminder to complete the previous quarter's self-assessment now appears only on the <b>9th of the first month of each quarter</b> (Sep, Dec, Mar, Jun) before 17:00 — the submission deadline. Click <b>Open self-assessment form</b> to fill it in."}]},
    items:[
      {type:"fix", icon:"📝", title:"Nhắc tự đánh giá quý", text:"Trước đây popup hiện liên tục từ ngày 01 đến 08. Nay chỉ hiện <b>ngày 09</b> của tháng đầu quý (09, 12, 03, 06) khi đăng nhập <b>trước 17:00</b> — hạn nộp là 17:00 hôm đó. Bấm <b>Mở form tự đánh giá</b> để điền ngay, hoặc <b>Đã nộp, không nhắc nữa</b>.", img:"updates/v16.8/kpn.jpg"}
    ]
  },
  {
    id:"2026-10-07-v16.7", version:"v16.7", date:"2026-10-07",
    title:"Đăng nhập trên điện thoại không còn bị chặn",
    summary:"Điện thoại / Chrome đang đăng nhập Gmail khác vẫn nhận mã và vào app bình thường, tải nhanh hơn.",
    en:{ title:"Mobile sign-in fixed", items:[
      {title:"Sign in on phones with another Gmail account", text:"If Chrome on your phone is signed in to a personal Gmail (or several accounts), the app no longer hangs at <i>Cannot connect to the sign-in server</i>. Enter your company email → <b>Send code</b> → enter the 6-digit code."},
      {title:"Faster loading", text:"Data is read directly without the Google account-chooser redirect, so the app, departments and calendar open faster on mobile."}]},
    items:[
      {type:"fix", icon:"📱", title:"Đăng nhập khi Chrome dùng Gmail khác", text:"Trước đây nếu Chrome trên điện thoại đang đăng nhập một Gmail cá nhân (hoặc nhiều tài khoản), app chờ rất lâu rồi báo <i>Không kết nối được máy chủ đăng nhập</i>. Nay chỉ cần nhập email công ty → <b>Gửi mã đăng nhập</b> → nhập mã 6 số là vào, không phải đăng xuất Gmail.", img:"updates/v16.7/login.jpg"},
      {type:"imp", icon:"⚡", title:"Mở app nhanh hơn", text:"Dữ liệu được đọc thẳng, không còn vòng chuyển hướng qua trang chọn tài khoản Google ⇒ mở app, chuyển phòng ban, xem lịch đều nhanh hơn trên điện thoại."}
    ]
  },
  {
    id:"2026-10-07-v16.6", version:"v16.6", date:"2026-10-07",
    title:"Thanh công cụ gọn, Setting Expectation rộng hơn",
    summary:"Các nút hay dùng ra thẳng thanh trên cùng; form Setting Expectation dễ điền hơn.",
    items:[
      {type:"imp", icon:"🧭", title:"Nút ra thanh trên cùng", text:"Thông báo cập nhật, Việc đã giao, Màu giao diện và VN/EN nay nằm ngay trên thanh trên cùng. Bấm tên của bạn chỉ còn thông tin tài khoản, Phân quyền người dùng và Đăng xuất."},
      {type:"imp", icon:"📝", title:"Setting Expectation rộng hơn", text:"Phần cần điền chuyển sang bên phải, ô nhập to hơn; bản xem trước tự điền nằm bên trái. Giám đốc tự điền: Nguyen Thi Thu Ha."},
      {type:"fix", icon:"📊", title:"KPI theo nhóm quản lý", text:"Quản lý kiêm nhiều nhóm xem được KPI của tất cả các nhóm mình phụ trách (ví dụ Surgical Sales: Khang, Viet Ha)."}
    ]
  },
  {
    id: "2026-10-07-v16.5",
    version: "v16.5",
    date: "2026-10-07",
    title: "KPI: biểu đồ, email báo cáo KPI tháng, form tự đánh giá quý",
    summary: "Tab <b>KPI</b> mở nhanh hơn và có biểu đồ. Gửi <b>báo cáo KPI tháng</b> ngay trên app, tạo <b>file Setting Expectation</b> quý (Word) với KPI điền sẵn. App tự nhắc hạn ngày 2 hằng tháng và đầu mỗi quý.",
    items: [
      { type: "imp", icon: "📊", title: "Tab KPI có biểu đồ, mở là thấy ngay",
        text: "Thẻ tổng quan, biểu đồ so sánh cả đội, xu hướng theo tháng, đóng góp theo nhóm KPI và bảng chi tiết. Số liệu lần trước hiện ngay, số mới tự cập nhật ở nền." },
      { type: "new", icon: "📧", title: "Báo cáo KPI tháng",
        text: "Tab KPI hoặc <b>Gửi báo cáo ▸ Báo cáo KPI tháng</b> → chọn tháng, người nhận tự điền theo sơ đồ tổ chức → viết phân tích → xem trước đúng bản gửi → <b>Gửi thử</b> / <b>Gửi báo cáo KPI</b>." },
      { type: "new", icon: "📝", title: "Setting Expectation & tự đánh giá quý",
        text: "<b>Gửi báo cáo ▸ Setting Expectation quý</b> → KPI của quý tự điền vào mẫu → viết phần Năng lực, Tổng kết, chọn điểm → <b>Tải file Word</b>. Bản nháp tự lưu." },
      { type: "new", icon: "⏰", title: "Nhắc hạn",
        text: "Ngày 2 hằng tháng: nhắc gửi báo cáo KPI tháng trước trước 16:00. Ngày 1–8 tháng đầu quý: nhắc hoàn thành form tự đánh giá quý trước (hạn trước ngày 09). Có nút mở thẳng form." },
      { type: "fix", icon: "✏️", title: "Tên KPI dễ hiểu hơn",
        text: "Ví dụ: <b>Đào tạo khách hàng</b>, <b>Đào tạo nội bộ - sản phẩm</b>, <b>Đào tạo nội bộ - kỹ năng</b>." }
    ]
  },
  {
    id: "2026-10-07-v16.4",
    version: "v16.4",
    date: "2026-10-07",
    title: "Tab KPI real time · tải tài liệu đào tạo chạy nền",
    summary: "Tab <b>KPI</b> mới: xem KPI tháng / quý / năm của bạn và đội nhóm, cập nhật liên tục từ file MMH KPI FY68. Tải tài liệu đào tạo giờ <b>chạy nền</b> — đóng khung vẫn tải tiếp.",
    items: [
      { type: "new", icon: "📊", title: "Tab KPI",
        text: "Bấm tab <b>KPI</b> → chọn Tháng / Quý / Năm FY68: thẻ tổng % của từng người, bảng chi tiết từng KPI (tên dễ hiểu, trọng số, target, actual, % đạt, tiến độ). Director thấy tất cả, HOD cả phòng, Team Leader nhóm mình, PIC chỉ mình. Cần đăng nhập bằng email." },
      { type: "imp", icon: "⬆️", title: "Tải tài liệu đào tạo chạy nền",
        text: "Thả file vào nhiều buổi đào tạo liên tiếp, đóng khung chi tiết vẫn tải tiếp — tiến độ hiện ở góc trái dưới, lỗi thì bấm <b>Thử lại</b>. Tải song song, nhanh hơn." },
      { type: "fix", icon: "📁", title: "Nút Tạo thư mục tài liệu",
        text: "Buổi đào tạo cũ chưa có thư mục: mở buổi trên MMH Calendar → <b>📁 Tạo thư mục tài liệu</b>." }
    ]
  },
  {
    id: "2026-10-06-v16.3",
    version: "v16.3",
    date: "2026-10-06",
    title: "Email giao việc từ hộp thư của bạn · theo dõi & trao đổi",
    summary: "Email giao việc giờ gửi được từ <b>chính hộp thư của bạn</b> (Outlook / Gmail). Bạn thấy người nhận <b>đã xem</b> trên Report Hub chưa, <b>đã hoàn thành</b> chưa, và trao đổi được ngay trong việc.",
    guide: "docs/HDSD_Tim_nhanh_Phan_quyen_Email_giao_viec_v16.3.pdf",
    items: [
      { type: "new", icon: "✉️", title: "Gửi từ hộp thư của bạn",
        text: "Soạn email giao việc → hàng <b>Gửi từ</b> chọn <b>Hộp thư của bạn</b> → <b>Mở thư để gửi</b>: Outlook / Gmail mở sẵn thư đã điền đủ, bạn bấm Gửi. Thư nằm trong “Đã gửi” của bạn, người nhận trả lời thẳng cho bạn.",
        img: "updates/v16.3/gui-tu-hop-thu.jpg" },
      { type: "new", icon: "📬", title: "Theo dõi: đã xem chưa, xong chưa",
        text: "Menu tên của bạn → <b>Việc đã giao &amp; trao đổi</b> (hoặc Ctrl + K → <i>viec da giao</i>): từng việc hiện <b>Chưa xem</b> / <b>Đã xem trên Report Hub</b> (kèm giờ) / <b>✓ Hoàn thành</b>.",
        img: "updates/v16.3/theo-doi.jpg" },
      { type: "new", icon: "💬", title: "Trao đổi gắn vào việc",
        text: "Bấm vào việc trong danh sách, hoặc bấm nhãn <b>✉ Email từ …</b> trên lịch → đọc và viết trả lời. Bên kia nhận email ngay; mở app sẽ báo khi có trả lời mới.",
        img: "updates/v16.3/trao-doi.jpg" },
      { type: "fix", icon: "🔧", title: "“Việc mới được giao” chạy thật",
        text: "Popup <b>Việc mới được giao</b>, nhãn <b>✉ Email từ …</b> và email tự báo khi hoàn thành nay được máy chủ ghi nhận đầy đủ (trước đây máy chủ chưa có phần này nên có lúc không hiện)." }
    ]
  },
  {
    id: "2026-10-06-v16.2",
    version: "v16.2",
    date: "2026-10-06",
    title: "Trang Phân quyền người dùng",
    summary: "Admin, Director và HOD tự thêm người, đặt phòng ban, vai trò và bật / tắt từng chức năng ngay trên Report Hub — không cần sửa code. Thấy luôn ai <b>chưa từng đăng nhập</b> để nhắc.",
    items: [
      { type: "new", icon: "👥", title: "Mở trang Phân quyền",
        text: "Bấm <b>tên của bạn</b> ở góc phải → <b>Phân quyền người dùng</b> (hoặc <b>Ctrl + K</b> → gõ <i>phan quyen</i>). Chỉ hiện với Admin / Director / HOD đã đăng nhập bằng email.",
        img: "updates/v16.2/menu-phan-quyen.jpg" },
      { type: "new", icon: "🔐", title: "Chọn người → đặt phòng ban, vai trò, bật / tắt chức năng",
        text: "<b>＋ Thêm người</b> hoặc bấm một dòng → sửa email, tên PIC, phòng ban, vai trò → bật / tắt Giao việc, Báo cáo tuần / tháng, Đề xuất công tác, Tạo buổi đào tạo, Sửa dữ liệu MKT, Xem Management → <b>Lưu quyền</b>. Công tắc viền vàng = khác mặc định của vai trò.",
        img: "updates/v16.2/phan-quyen.jpg" },
      { type: "new", icon: "🕒", title: "Biết ai chưa từng đăng nhập · đăng xuất từ xa",
        text: "Cột <b>Đăng nhập gần nhất</b> báo đỏ <b>Chưa đăng nhập</b> để nhắc. Mất máy hoặc nghỉ việc: chọn người → <b>Đăng xuất khỏi mọi máy</b>, hoặc bỏ tick <b>Được dùng Report Hub</b>." }
    ]
  },
  {
    id: "2026-10-06-v16.1",
    version: "v16.1",
    date: "2026-10-06",
    title: "Tìm nhanh mọi thứ: Ctrl + K",
    summary: "Một ô tìm cho việc ở cả 3 phòng ban, sự kiện, bài đăng, công tác và đào tạo — <b>không cần gõ dấu</b>. Bấm <b>Ctrl + K</b> (máy Mac: <b>⌘ K</b>) hoặc nút <b>Tìm nhanh</b> trên thanh trên cùng.",
    items: [
      { type: "new", icon: "🔎", title: "Gõ vài chữ, ra ngay kết quả",
        text: "Bấm <b>Ctrl + K</b> → gõ vài chữ, ví dụ <b>jizai</b> → kết quả xếp theo nhóm: Việc · Sự kiện & bài đăng · Công tác · Đào tạo. Dùng <b>↑ ↓</b> để chọn, <b>Enter</b> để mở đúng chỗ, <b>Tab</b> để sang nhóm kế.",
        img: "updates/v16.1/tim-nhanh.jpg" },
      { type: "new", icon: "☑️", title: "Mở thẳng công việc, kể cả ở phòng ban khác",
        text: "Chọn một việc → mở ngay khung cập nhật của việc đó; việc ở phòng ban khác thì app tự chuyển phòng rồi mở. PIC thấy việc của mình; quản lý thấy cả nhóm.",
        img: "updates/v16.1/tim-viec.jpg" },
      { type: "new", icon: "⚡", title: "Lệnh nhanh",
        text: "Không có việc nào khớp? Bấm <b>Enter</b> ở dòng <b>Thêm việc mới “…”</b> để tạo việc với đúng tên vừa gõ. Gõ <b>bao cao</b>, <b>tien do</b>, <b>doi mau</b>… để mở nhanh Báo cáo tuần, Tiến độ, Màu giao diện." }
    ]
  },
  {
    id: "2026-10-06-v16.0",
    version: "v16.0",
    date: "2026-10-06",
    title: "Đăng nhập bằng email công ty + mã 6 số",
    summary: "Mỗi người một tài khoản: nhập email công ty, nhận <b>mã 6 số</b> qua email, nhập mã là vào. Máy được ghi nhớ <b>30 ngày</b>. Cách chọn tên chỉ còn dùng tạm đến hết <b>13/10</b>.",
    guide: "docs/HDSD_Dang_nhap_email_v16.0.pdf",
    items: [
      { type: "new", icon: "✉️", title: "Nhập email công ty để đăng nhập",
        text: "Màn đăng nhập: gõ email <b>@mani.inc</b> hoặc <b>@manimedicalhanoi.com</b> → <b>Gửi mã đăng nhập</b>. Mã được gửi tới đúng địa chỉ bạn vừa gõ.",
        img: "updates/v16.0/dang-nhap-email.jpg" },
      { type: "new", icon: "🔢", title: "Nhập mã 6 số — xong",
        text: "Mở email <b>“Mã đăng nhập MMH Report”</b> → gõ 6 số, app tự đăng nhập. Chưa thấy email: xem thư mục <b>Junk / Thư rác</b>, hoặc bấm <b>Gửi lại mã</b>.",
        img: "updates/v16.0/nhap-ma.jpg" },
      { type: "imp", icon: "🛡️", title: "Đang dùng bằng cách chọn tên? Xác thực một lần",
        text: "Bấm <b>Xác thực ngay</b> ở lời nhắc cuối màn hình (hoặc menu tên của bạn) → nhập email và mã. Không bị đăng xuất, không mất việc đang làm. Nên làm trước ngày <b>13/10</b>.",
        img: "updates/v16.0/xac-thuc-trong-app.jpg" },
      { type: "imp", icon: "👤", title: "“Đổi người dùng” giờ là “Đăng xuất”",
        text: "Menu tên của bạn hiện email đang đăng nhập. Dùng máy chung thì bấm <b>Đăng xuất</b> khi xong việc.",
        img: "updates/v16.0/menu-da-xac-thuc.jpg" }
    ]
  },
  {
    id: "2026-10-06-v15.9",
    version: "v15.9",
    date: "2026-10-06",
    title: "Giao diện gọn hơn: thanh trên cùng một dòng & menu tên của bạn",
    summary: "Thanh trên cùng thấp và gọn, nhường chỗ cho lịch làm việc. Các nút ít dùng được gom vào <b>menu tên của bạn</b> ở góc phải.",
    items: [
      { type: "imp", icon: "🧭", title: "Thanh trên cùng chỉ còn một dòng",
        text: "Thanh trên cùng giờ chỉ có logo, <b>MMH Calendar</b> và tên của bạn — thấp hơn khoảng một nửa nên lịch và danh sách việc hiện được nhiều hơn mà không phải cuộn.",
        img: "updates/v15.9/truoc-sau.jpg" },
      { type: "new", icon: "👤", title: "Menu tên của bạn",
        text: "Bấm vào <b>tên / ảnh đại diện</b> ở góc phải → chọn <b>Màu giao diện</b>, đổi <b>VN / EN</b>, xem <b>Có gì mới?</b> hoặc <b>Đổi người dùng</b>. Bấm ra ngoài hoặc phím Esc để đóng.",
        img: "updates/v15.9/menu-nguoi-dung.jpg" },
      { type: "imp", icon: "🔄", title: "Không cần bấm “Đồng bộ Sales tasks” nữa",
        text: "Hệ thống tự cập nhật Customer visiting & Working at office từ Field Report của Sales <b>mỗi 10 phút</b>, nên nút đồng bộ bằng tay đã được bỏ." },
      { type: "imp", icon: "✨", title: "Nút bấm nhẹ nhàng, đều nhau",
        text: "Các nút trên Lịch làm việc cùng một cỡ, chữ bớt đậm cho dễ nhìn; bỏ vệt mờ thừa ở mép phải màn hình." }
    ]
  },
  {
    id: "2026-10-06-v15.8",
    version: "v15.8",
    date: "2026-10-06",
    title: "Lưu chắc chắn xuống Google Sheet & Đề xuất công tác không phải chờ",
    summary: "Mọi thao tác hiện ngay trên app và được xếp hàng để ghi xuống Google Sheet. Mạng chậm thì tự thử lại, đóng app thì lần mở sau gửi tiếp, không mất dữ liệu.",
    items: [
      { type: "fix", icon: "✅", title: "Thêm Key task rồi Sub-task ngay, chuyển tab: không còn báo “không ghi được”",
        text: "Thêm Key task, thêm Sub-task ngay sau đó rồi sang tab / phòng ban khác: app vẫn ghi đúng vào file của phòng ban lúc bạn bấm, Sub-task tự gắn vào Key task vừa tạo." },
      { type: "imp", icon: "🔁", title: "Tự thử lại đến khi sheet xác nhận",
        text: "Mạng chập chờn hoặc Google bận: góc phải dưới báo <b>Mạng chậm — đang tự thử lại</b>, bạn cứ làm tiếp. Không lo trùng dòng vì mỗi lần ghi có mã riêng. Đóng hoặc tải lại trang khi chưa lưu xong: lần mở sau app tự gửi tiếp." },
      { type: "new", icon: "⚠️", title: "Báo rõ khi có thay đổi chưa lưu được",
        text: "Nếu sheet từ chối (ví dụ task đã bị xoá trên sheet), góc phải dưới hiện nút đỏ <b>… chưa lưu được — bấm để xem</b>. Bấm vào để xem lý do, chọn <b>Thử lại</b> hoặc <b>Bỏ</b>.",
        img: "updates/v15.8/chua-luu-duoc.jpg" },
      { type: "imp", icon: "✈️", title: "Đề xuất công tác mở ngay, gửi là xong",
        text: "Form đề xuất mở tức thì vì danh mục điểm đến, người đi cùng, thiết bị đã lưu sẵn và tự cập nhật ngầm. Bấm <b>Gửi đề xuất</b>: form đóng ngay, chuyến đi hiện “Chờ duyệt” trên lịch, email xin duyệt gửi ở phía sau. Bấm xem chuyến đi cũng hiện ngay." }
    ]
  },
  {
    id: "2026-10-06-v15.7",
    version: "v15.7",
    date: "2026-10-06",
    title: "Thao tác tức thì, chi tiết Marketing gọn đẹp & 10 tông màu giao diện",
    summary: "Thêm / xoá Key task, Sub-task và sửa dữ liệu Marketing hiện kết quả ngay, không còn màn hình chờ “Đang tải”. Chọn màu giao diện theo ý bạn bằng nút 🎨 trên thanh trên cùng.",
    items: [
      { type: "imp", icon: "⚡", title: "Thêm / xoá task hiển thị ngay lập tức",
        text: "Thêm Key task / Sub-task (trên Lịch làm việc hoặc Tiến độ công việc) là thẻ hiện <b>ngay</b>; xoá là biến mất ngay. Hệ thống lưu lên Google Sheet ở phía sau và không còn “nhảy lại” khi dữ liệu đang đồng bộ." },
      { type: "imp", icon: "📋", title: "Chi tiết sự kiện offline / bài đăng rõ ràng hơn",
        text: "Bấm vào sự kiện / bài đăng trên MMH Calendar → thông tin chia thành các ô: thời gian, địa điểm, đối tác, mục tiêu & doanh số (có thanh tiến độ), lịch on-air, link tài liệu.",
        img: "updates/v15.7/chi-tiet-mkt.jpg" },
      { type: "imp", icon: "✏️", title: "Sửa ngay trong khung chi tiết — không chờ tải",
        text: "Bấm nút nhỏ <b>✏️ Sửa</b> ở góc trên → biểu mẫu mở ngay trong khung, danh mục chọn có sẵn. Bấm <b>Lưu</b>: lịch đổi ngay, góc trên báo “Đang lưu…” → “✓ Đã lưu”; nếu lỗi, dữ liệu cũ được trả lại và giữ nguyên chữ bạn đã gõ.",
        img: "updates/v15.7/sua-mkt.jpg" },
      { type: "new", icon: "🎨", title: "10 tông màu giao diện nhã nhặn",
        text: "Bấm biểu tượng <b>bảng màu</b> cạnh nút VN / EN → chọn MMH Navy, Biển sâu, Ngọc bích, Lá xô thơm, Than chì, Oải hương, Hồng phấn, Be cát, Đất nung hoặc Rừng thông. Đổi tức thì, nhớ riêng trên máy của bạn.",
        img: "updates/v15.7/chon-mau.jpg" },
      { type: "new", icon: "🖼️", title: "Xem trước một số tông màu",
        text: "Màu theo loại lịch (công tác, đào tạo, sự kiện…) và màu trạng thái giữ nguyên ở mọi tông để dễ nhận biết.",
        img: "updates/v15.7/cac-tong-mau.jpg" }
    ]
  },
  {
    id: "2026-10-06-v15.6",
    version: "v15.6",
    date: "2026-10-06",
    title: "Nhãn việc được giao: “✉ Email từ …”",
    summary: "Việc được giao nay ghi rõ nguồn: “✉ Email từ Thuong” thay cho “Thuong giao”.",
    items: [
      { type: "imp", icon: "✉", title: "“✉ Email từ <người giao>” trên thẻ việc và popup",
        text: "Trên Lịch làm việc, Cập nhật công việc và popup việc mới, nhãn hiển thị <b>✉ Email từ Thuong</b> (nền đỏ nhạt = quan trọng); hoàn thành xong chuyển xám <b>✓ Email từ Thuong</b>.",
        img: "updates/v15.6/email-tu.jpg" }
    ]
  },
  {
    id: "2026-10-06-v15.5",
    version: "v15.5",
    date: "2026-10-06",
    title: "Giao việc rõ người giao, tự báo hoàn thành & sửa dữ liệu Marketing trên lịch",
    summary: "Việc được giao hiện popup cho người nhận và được cắm cờ trên lịch; hoàn thành là người giao tự nhận email. Sự kiện offline và bài đăng sửa / thêm / xoá thẳng từ MMH Calendar.",
    guide: "docs/HDSD_Giao_viec_va_du_lieu_MKT_v15.5.pdf",
    folder: "https://drive.google.com/drive/folders/1qrY9IGdSRSOUZnIkJSvjLaEXYJceBfY6",
    items: [
      { type: "new", icon: "✉", title: "Việc mới được giao — popup khi đăng nhập",
        text: "Khi Team Leader / Manager giao việc cho bạn, lần đăng nhập kế tiếp sẽ hiện popup ghi rõ <b>người giao</b>, Key task và <b>hạn</b> (mỗi việc chỉ hiện 1 lần). Bấm <b>Mở công việc</b> để cập nhật ngay.",
        img: "updates/v15.5/viec-duoc-giao.jpg" },
      { type: "new", icon: "✉", title: "Nhãn “✉ Email từ …” trên Lịch làm việc & Cập nhật công việc",
        text: "Việc được giao luôn có nhãn đỏ nhạt <b>✉ Email từ &lt;người giao&gt;</b> (đánh dấu quan trọng); hoàn thành xong chuyển xám <b>✓</b>.",
        img: "updates/v15.5/co-giao-viec.jpg" },
      { type: "new", icon: "📨", title: "Hoàn thành ⇒ người giao tự nhận email",
        text: "Chỉ cần chuyển việc sang <b>Completed</b> — hệ thống tự gửi email cho người giao (CC người làm) kèm kết quả và link Report Hub. Email giao việc nay cũng có <b>link MMH Report Hub</b>.",
        img: "updates/v15.5/email-hoan-thanh.jpg" },
      { type: "new", icon: "✏️", title: "Sửa / xoá sự kiện offline & bài đăng ngay trên lịch",
        text: "Nhóm Marketing: bấm vào sự kiện / bài đăng trên MMH Calendar → <b>✏️ Sửa</b>. Ghi thẳng vào file Marketing FY68; các ô chọn lấy đúng danh mục trên sheet, cột công thức giữ nguyên.",
        img: "updates/v15.5/sua-du-lieu-mkt.jpg" },
      { type: "new", icon: "＋", title: "Thêm sự kiện / bài đăng mới từ lịch",
        text: "Nhấp đúp vào ngày → <b>Sự kiện offline</b>, <b>Bài đăng sự kiện</b> hoặc <b>Bài đăng sản phẩm</b> ⇒ thêm dòng mới vào đúng sheet.",
        img: "updates/v15.5/them-moi-mkt.jpg" },
      { type: "fix", icon: "👥", title: "Bộ lọc Nhân sự đủ người (có Minh Trang)",
        text: "Bộ lọc Nhân sự ở Cập nhật công việc / Tiến độ / Báo cáo / Monthly / Hoạt động nay hiện đủ nhân sự của phòng ban, kể cả người chưa có task." }
    ]
  },
  {
    id: "2026-10-06-v15.4",
    version: "v15.4",
    date: "2026-10-06",
    title: "Nhắc hạn nộp chứng từ chi phí & lịch rõ màu hơn",
    summary: "Popup nhắc hạn nộp Phiếu công tác / Bảng kê mua hàng theo thông báo của Bộ phận Kế toán; màu MMH Calendar đậm hơn, dễ phân biệt.",
    items: [
      { type: "new", icon: "🧾", title: "Nhắc hạn nộp Phiếu công tác & Bảng kê mua hàng",
        text: "Tự hiện khi đăng nhập vào ngày <b>14, 15, 28, 29</b> hàng tháng (và đúng ngày hạn): hạn Lần 1 (17:00 ngày 15), Lần 2 (17:00 ngày làm việc liền trước ngày làm việc cuối tháng), hồ sơ cần nộp và quy định trừ điểm Behaviour. Bấm <b>Tắt thông báo</b> để không hiện lại trong đợt đó.",
        img: "updates/v15.4/nhac-han-chung-tu.jpg" },
      { type: "imp", icon: "📅", title: "MMH Calendar rõ màu hơn",
        text: "Thẻ lịch tô nền nhẹ theo từng loại, vạch màu đậm hơn; nút bật/tắt và thẻ số liệu dùng đúng màu của loại lịch để dễ phân biệt.",
        img: "updates/v15.4/lich-ro-mau.jpg" }
    ]
  },
  {
    id: "2026-10-06-v15.3",
    version: "v15.3",
    date: "2026-10-06",
    title: "Giao diện MMH Calendar & thông báo gọn gàng, nhã nhặn hơn",
    summary: "Màu sắc dịu theo nhận diện MMH, bớt biểu tượng và nền đậm — dễ nhìn, dễ đọc hơn khi làm việc cả ngày.",
    items: [
      { type: "imp", icon: "📅", title: "Lịch dịu mắt hơn",
        text: "Mỗi loại lịch chỉ còn <b>một vạch màu nhạt</b> bên trái thẻ; nền trắng, bỏ biểu tượng màu trong ô lịch. Nút bật/tắt và thẻ số liệu dùng chung một tông xanh MMH.",
        img: "updates/v15.3/lich-nha-nhan.jpg" },
      { type: "imp", icon: "📮", title: "Thư nhắc việc & thông báo dạng thẻ trắng",
        text: "Bỏ viền thư sọc, tem và nền đậm; toàn bộ chữ trong thông báo dùng font <b>Aptos</b>. Hạn &amp; quá hạn vẫn được đánh dấu bằng nhãn màu nhạt.",
        img: "updates/v15.3/thu-nhac-viec.jpg" },
      { type: "imp", icon: "🗂️", title: "Bảng chi tiết & nhãn trạng thái tinh gọn",
        text: "Nhãn trạng thái nền nhạt, chữ trầm; biểu tượng chuyển xám nhẹ. Thông báo nhỏ (toast) đổi sang thẻ trắng thay cho nền xanh đậm.",
        img: "updates/v15.3/bang-chi-tiet.jpg" }
    ]
  },
  {
    id: "2026-10-06-v15.2",
    version: "v15.2",
    date: "2026-10-06",
    title: "MMH Calendar — Công tác · Đào tạo · Sự kiện · Bài đăng trong một lịch",
    summary: "Đề xuất &amp; báo cáo công tác, tạo buổi đào tạo, gửi thư mời, chia sẻ tài liệu và nhắc việc tự động — ngay trên Report Hub. Bấm vào ảnh để phóng to.",
    guide: "docs/HDSD_MMH_Calendar_v15.2.pdf",
    folder: "https://drive.google.com/drive/folders/1qrY9IGdSRSOUZnIkJSvjLaEXYJceBfY6",
    items: [
      { type: "new", icon: "📅", title: "MMH Calendar — lịch chung của cả công ty",
        text: "Bấm nút <b>📅 MMH Calendar</b> trên thanh công cụ. Công tác, đào tạo, sự kiện offline, bài đăng online trên cùng một lịch; xem Tháng / Tuần / Danh sách, lọc theo loại, trạng thái, người.",
        img: "updates/v15.2/mmh-calendar.jpg" },
      { type: "new", icon: "🎓", title: "Tạo buổi đào tạo ngay trên lịch",
        text: "Team Leader / Manager / Director: <b>nhấp đúp vào ngày</b> → <b>Tạo kế hoạch đào tạo</b>. Chọn đối tượng theo nhóm hoặc từng người — ghi thẳng vào Training Hub.",
        img: "updates/v15.2/dao-tao-tao-buoi.jpg" },
      { type: "new", icon: "✉️", title: "Gửi thư mời — thư mục tài liệu tự tạo",
        text: "Bấm <b>📨 Gửi email</b>: hệ thống tạo thư mục tài liệu trên Drive, ghi link vào Training Hub và gửi thư kèm dòng <i>“Vui lòng truy cập và tham khảo tài liệu đào tạo tại đây”</i>.",
        img: "updates/v15.2/dao-tao-thu-moi.jpg" },
      { type: "new", icon: "📚", title: "Kéo thả tài liệu — ai cũng Xem / Tải về được",
        text: "Người tạo / trainer kéo thả file vào buổi học. Mọi người bấm <b>👁 Xem</b> hoặc <b>⬇️ Tải về</b> (Docs/Slides/Sheets tự thành .docx/.pptx/.xlsx).",
        img: "updates/v15.2/tai-lieu-xem-tai-ve.jpg" },
      { type: "new", icon: "🧳", title: "Đề xuất & báo cáo công tác trên lịch",
        text: "Đề xuất chuyến đi (ghi file Business Trip + email xin duyệt). Bấm vào chuyến để xem <b>toàn bộ nội dung báo cáo</b>; PIC bấm <b>📋 Cập nhật báo cáo công tác</b> để nộp báo cáo.",
        img: "updates/v15.2/cong-tac-bao-cao.jpg" },
      { type: "new", icon: "📮", title: "Thư nhắc việc khi đăng nhập",
        text: "Nhắc báo cáo công tác chưa nộp (hạn <b>3 ngày</b> sau ngày về) và thư mục đào tạo còn trống (hạn <b>1 ngày</b> sau buổi học) — hiện mỗi lần đăng nhập đến khi hoàn thành.",
        img: "updates/v15.2/thu-nhac-viec.jpg" },
      { type: "new", icon: "🆕", title: "Thông báo cập nhật (chính là hộp này)",
        text: "Mỗi lần Report Hub có tính năng mới / sửa lỗi, thông báo tự hiện khi đăng nhập trong <b>7 ngày</b>. Tick <b>Không hiển thị lại</b> để ẩn; bấm vào số phiên bản <b>v15.2</b> cạnh chữ MMH Report để xem lại bất cứ lúc nào." }
    ]
  }
];
