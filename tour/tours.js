/* ════════════════════════════════════════════════════════════════════════════════════════
   BÀI HƯỚNG DẪN — MMH REPORT HUB (bộ máy: tour/tour.js)
   QUY TẮC (CLAUDE.md): mỗi lần sửa / thêm chức năng người dùng nhìn thấy ⇒ sửa / thêm bài ở đây trong CÙNG PR,
   tăng `v` của bài bị đổi và đặt `d` = ngày sửa (bài hiện nhãn "Cập nhật" 14 ngày, nút Hướng dẫn có chấm vàng).
   Kiểm tra trước khi push: NODE_PATH=$(npm root -g) node tools/tour_check.js  (mọi bước phải tìm thấy phần tử).
   ════════════════════════════════════════════════════════════════════════════════════════ */
(function(){
/* điện thoại: số phiên bản ẩn ⇒ chỉ vào nút Thông báo cập nhật (mở được cả lịch sử); chọn ngôn ngữ chỉ có trên máy tính */
function ver(){ return TOUR.find("#ver-badge") || TOUR.find("#tt-news") || TOUR.find("#v215-more"); }
/* v21.5: điện thoại — nút phụ trên thanh trên cùng nằm trong nút ⋯ (#v215-more); nút phụ của Lịch nằm trong Tuỳ chọn */
function mo(s){ return function(){ return TOUR.find(s) || TOUR.find("#v215-more"); }; }
function calOpt(){ cal(); try{ if(window.V215 && V215.mob()) V215.opt(true); }catch(_){} }
function wide(){ return window.innerWidth>720; }
function q(s){ return document.querySelector(s); }
function q10(){ /* mở hộp Cập nhật nhanh của 1 việc thường (không phải công tác); đã mở thì giữ nguyên */
  if(q("#q10-st")) return;
  var bs=document.querySelectorAll(".c10-ebtn"), first=null;
  for(var i=0;i<bs.length;i++){ var m=/c10Open\('([^']+)'/.exec(bs[i].getAttribute("onclick")||""); if(!m) continue;
    try{ var s=findSub(realNo(m[1])); if(s && !(isTripRow(s) && s.vSrc==="trip") && canEditPic(s.pic) && !vIsSync(s)){ bs[i].click(); return; } }catch(_){ if(!first) first=bs[i]; } }
  if(first){ first.click(); return; }
  try{ var ks=S.keyTasks||[]; for(var a=0;a<ks.length;a++){ var ss=ks[a].subs||[]; for(var j=0;j<ss.length;j++){ var x=ss[j];
    if(!x.__isKeyRow && !isTripRow(x) && canEditPic(x.pic) && !vIsSync(x)){ c10Open(x.no); return; } } } }catch(_){}
}
function cal(){ try{ if(window.switchTab) switchTab("calendar"); }catch(_){} }
function today(){ var d=new Date(); return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); }
function trnMine(){ try{ var p=(window.S&&S.user&&S.user.pic)||""; return (window.MC&&MC.ev||[]).filter(function(e){ return e.k==="training" && e.sid && e.n && String(e.n.trainer||"").indexOf(p)>=0; })[0]||null; }catch(_){ return null; } }
function me(){ try{ return window.AUTH && AUTH.user && AUTH.user(); }catch(_){ return null; } }
/* v25.5: phần tử của trang mới (trang/trang.js, nằm trong lớp riêng nên không dùng được bộ chọn thường) */
function tr(sel){ return function(){ try{ return window.TRANG && TRANG.el(sel); }catch(_){ return null; } }; }
function tra(a,k){ return function(){ try{ if(!TRANG.state().open) TRANG.open(); if(TRANG.state().S.box!==null) TRANG.act("close"); TRANG.act(a,k); }catch(_){} }; }
function trTask(){ tra("go","home")(); try{ var s=TRANG.state(), t=s.TK.filter(function(t){ return t.st<2 && t.p===s.me && !t.ro; })[0]||s.TK.filter(function(t){ return t.st<2; })[0]; if(t) TRANG.act("open", t.id); }catch(_){} }
TOUR.add([
 { id:"trangmoi", v:5, d:"2026-12-31", g:"Bắt đầu", ic:"start", when:function(){ return !!window.TRANG; }, t:"Trang mới của Report Hub", x:"Việc theo ngày, lịch, KPI và cập nhật ngay bên cạnh.",
   steps:[
    { el:tr(".lst"), do:tra("go","home"), t:"Việc theo ngày", x:"Việc quá hạn nằm trên cùng, sau đó là từng ngày. Bấm một việc để cập nhật." },
    { el:tr(".top .kp"), when:function(){ try{ return !!TRANG.root().querySelector(".top .kp button") && TRANG.el(".top .kp button").offsetParent!==null; }catch(_){ return false; } }, t:"KPI của bạn", x:"Đủ mọi chỉ tiêu trong file KPI, gồm Key behavior. Tháng này chưa có số thì hiện tháng gần nhất. Bấm một chỉ tiêu để xem chi tiết." },
    { el:tr(".cal"), t:"Dải tuần", x:"Số dưới mỗi ngày là số việc còn mở. Bấm một ngày để xem việc của ngày đó, bấm biểu tượng để chỉ xem một loại việc, bấm Lịch lớn hoặc Cả tháng để xem cả tháng." },
    { el:tr(".rgs"), t:"Khoảng thời gian", x:"Chọn Theo ngày, Tuần này, Tháng này, Tất cả hoặc khoảng ngày tự chọn. Danh sách có đủ việc còn phải làm, việc quá hạn nằm trên cùng, việc đã xong gộp ở cuối. App nhớ lựa chọn." },
    { el:tr(".pf"), when:function(){ try{ return TRANG.state().GRP.length>0; }catch(_){ return false; } }, t:"Xem theo người", x:"Trưởng nhóm, HOD và Giám đốc chọn từng người hoặc cả nhóm để xem. Việc của ai thì người đó cập nhật; với việc của người khác chỉ có Nhắc và Giao việc." },
    { el:function(){ return tr("#mcard")() || tr(".card")(); }, do:trTask, wait:800, t:"Cập nhật một việc", x:"Đổi trạng thái, kéo tiến độ, gõ hoặc bấm micro để nói kết quả. Bên cạnh ghi việc nằm trong Key task nào, kèm các việc khác của bạn trong đó. Hạn sớm hơn đổi ngay, hạn muộn hơn hệ thống gửi xin duyệt. Buổi đào tạo của bạn cũng cập nhật ở đây, bấm Hoàn thành là Training Hub nhận luôn." },
    { el:tr(".rail .plus"), do:tra("go","home"), t:"Thêm việc", x:"Thêm việc, việc cho sự kiện, nhiều đơn hàng, việc lặp tháng, nghỉ phép hoặc giao việc cho người khác." },
    { el:tr("#lst"), do:tra("go","fu"), wait:500, zoom:false, t:"Theo dõi", x:"Giao cho bạn: việc đồng nghiệp giao, việc từ cuộc họp. Bạn đã giao: tiến độ của từng người, nhắc, đồng ý hạn mới. Xin duyệt: gia hạn và nội dung." },
    { el:tr("#mtl"), do:tra("go","mt"), wait:500, zoom:false, t:"Họp", x:"Các cuộc họp từ 01/2027. Thư ký ghi meeting note theo từng mục, thêm việc cần làm và chọn người phụ trách. Người khác xem lại note tại đây." },
    { el:tr("#mrl"), do:tra("go","mr"), wait:700, zoom:false, t:"Báo cáo tháng", x:"Chọn tháng, chọn của bạn, từng người hoặc cả nhóm. Mở một mục rồi bấm Trình bày để xem toàn màn hình, bấm bút ở từng phần để cập nhật. Mỗi người chỉ sửa mục của mình." },
    { el:tr("#main"), do:tra("go","kpi"), zoom:false, t:"KPI", x:"Mỗi phần của vòng tròn là một chỉ tiêu, độ dài theo trọng số, phần tô đậm là mức đã đạt. Bấm tháng hoặc quý để đổi kỳ." },
    { el:tr("#main .sec"), do:tra("go","more"), t:"Mọi chức năng khác", x:"Lịch theo giờ, Gantt, bảng Key task, báo cáo, đề xuất công tác, tài sản, claim và các app khác nằm ở mục Thêm." },
    { el:function(){ return tr(".swl")() || tr("#main .sec:last-child")(); }, wait:300, t:"Đổi giao diện", x:"Bấm Giao diện 1 hoặc Giao diện 2 cạnh logo để đổi qua lại, hai giao diện dùng chung dữ liệu. Trên điện thoại: vào Thêm, bấm Giao diện 2; muốn quay lại thì bấm nút Giao diện 1 ở góc dưới bên trái. App nhớ lựa chọn của bạn." }
   ]},
 { id:"start", v:5, d:"2026-12-28", g:"Bắt đầu", ic:"start", t:"Làm quen Report Hub", x:"Các khu vực chính trên màn hình và chỗ tìm mọi chức năng.",
   steps:[
    { el:ver, t:"Số phiên bản", x:"Bấm số phiên bản để xem lại mọi <b>thông báo cập nhật</b> từ trước tới nay." },
    { el:".src-tab", do:cal, t:"Chọn phòng ban", x:"Đổi giữa <b>Marketing &amp; Sales</b> và <b>Back Office</b>. Việc phòng kia giao cho bạn cũng hiện trong phần của phòng mình, có nhãn tên phòng giao; cập nhật ngay tại đó." },
    { el:function(){ var b=q(".tabbtn"); return b&&b.parentElement; }, t:"Các chức năng — 4 nhóm", x:"<b>Tổng quan</b> (Tổng quan · Tiến độ · KPI) · <b>Cập nhật</b> (Lịch làm việc · Cập nhật công việc · Họp định kỳ) · <b>Báo cáo</b> (tuần · tháng) · <b>Liên kết</b> (MMH Calendar, app khác). Bấm 1 chức năng ⇒ xem <b>toàn màn hình</b>; nhấn <b>Esc</b> hoặc <b>‹ Chức năng</b> để quay lại chọn chức năng khác." },
    { el:"#qs-btn", t:"Tìm nhanh", x:"Bấm hoặc nhấn <b>Ctrl + K</b> để tìm việc, sự kiện, bài đăng, chuyến công tác, buổi đào tạo." },
    { el:"#tb-tools", t:"Thanh công cụ", x:"Hướng dẫn, Thông báo cập nhật, Việc đã giao, Màu giao diện và đổi ngôn ngữ VN / EN." },
    { el:".tb-user", t:"Tài khoản", x:"Bấm tên của bạn để xem tài khoản hoặc đăng xuất." }
   ] },
 { id:"addtask", v:3, d:"2026-12-03", g:"Công việc", ic:"task", t:"Thêm Key task và Sub-task", x:"Tạo đầu việc chính, thêm việc phụ, chọn người làm và hạn.",
   steps:[
    { el:function(){ return innerWidth<=720 ? q("#fab-btn") : q(".c10-btn.pri"); }, do:cal, t:"Nút Thêm việc", x:"Ở <b>Lịch làm việc</b>, bấm <b>＋ Thêm việc</b> (điện thoại: nút <b>＋</b> tròn ở góc dưới). Có thể bấm dấu <b>+</b> cạnh một ngày để thêm việc cho ngày đó." },
    { el:"#ksm-key", do:function(){ try{ c10Add(today()); }catch(_){} }, t:"Key task mới", x:"Chọn <b>Key task mới</b> khi đây là một đầu việc chính (vd. một dự án, một chương trình)." },
    { el:"#ksm-sub", t:"Hoặc Sub-task", x:"Chọn <b>Sub-task</b> để thêm việc phụ vào một Key task có sẵn." },
    { el:"#c10a-name", t:"Tên công việc", x:"Viết ngắn, rõ việc cần làm. Ví dụ: <b>Chốt danh mục Key SKUs Dental FY68</b>. Gõ tên trùng / gần giống key có sẵn ⇒ app gợi ý ngay để thêm thành sub-task." },
    { el:"#c10a-type", t:"Loại việc", x:"Chọn trong danh sách hoặc gõ để lọc." },
    { el:"#c10a-pic", t:"Người làm (PIC)", x:"Chọn người phụ trách. Trưởng nhóm giao cho người khác thì người đó nhận thông báo." },
    { el:"#c10a-start", t:"Ngày bắt đầu và hạn", x:"Điền ngày bắt đầu và hạn hoàn thành. Việc quá hạn sẽ hiện màu đỏ trên lịch." },
    { el:"#c10a-save", t:"Lưu", x:"Bấm <b>Thêm</b>: việc hiện ngay trên lịch, hệ thống lưu vào Google Sheet ở nền — không phải chờ." }
   ] },
 { id:"evsync", v:4, d:"2026-12-26", g:"Công việc", ic:"task", t:"Key task sự kiện MKT · MIR quảng cáo", x:"Đặt tên key sự kiện bằng cách chọn từ danh sách sự kiện, bài đăng tự thành sub-task; tải file Ads Manager để có MIR.",
   steps:[
    { el:"#evl-pan-ak-name .evl-it", do:function(){ try{ closeModal(); openAddKey(); var t=document.getElementById("ak-type"); if(t){ t.value="Marketing-Event"; t.dispatchEvent(new Event("change",{bubbles:true})); } var i=document.getElementById("ak-name"); if(i){ i.focus(); i.value="seminar"; i.dispatchEvent(new Event("input",{bubbles:true})); } }catch(_){} }, wait:900, t:{vi:"Chọn đúng tên sự kiện",en:"Pick the exact event name"}, x:{vi:"Thêm Key Task ▸ gõ vài chữ hoặc chọn loại <b>Marketing-Event</b> ⇒ app hiện các sự kiện trong file <b>Marketing Offline</b>. Bấm <b>Chọn</b> ⇒ điền đúng tên, loại, ngày sự kiện. Hệ thống không còn tự tạo key sự kiện.",en:"Add Key Task ▸ type a few letters or pick type <b>Marketing-Event</b> ⇒ events from the <b>Marketing Offline</b> file appear. Click <b>Use</b> ⇒ the exact name, type and dates are filled in. Event key tasks are no longer created automatically."} },
    { el:".kt-panel .v-sync-chip.ev", do:function(){ try{ closeModal(); switchTab("detail"); setDetailTime("all"); S.detailPics=[]; renderDetail(); }catch(_){} }, wait:600, t:{vi:"Key task sự kiện",en:"Event key task"}, x:{vi:"Key đúng tên sự kiện có nhãn <b>SỰ KIỆN</b> và nút <b>Folder</b>. Bài đăng MKT online của sự kiện (file Digital ▸ EVENT REPORT) tự thành sub-task chỉ đọc.",en:"A key task named exactly like an event shows <b>EVENT</b> and <b>Folder</b>. Event posts (Digital file ▸ EVENT REPORT) become read-only sub-tasks automatically."} },
    { el:"#ads-drop", do:function(){ try{ ADS.open(); }catch(_){} }, wait:700, when:function(){ return !!(window.ADS && ADS.can && ADS.can()); }, t:{vi:"MIR quảng cáo Facebook",en:"Facebook Ads MIR"}, x:{vi:"Thanh bên ▸ Liên kết ▸ <b>Quảng cáo · MIR</b> ▸ chọn file xuất từ Ads Manager ⇒ mỗi chiến dịch thành 1 dòng ADS REPORT (Tiếp cận, Kết quả, MIR), tab KPI MIR report tự cập nhật.",en:"Sidebar ▸ Links ▸ <b>Facebook Ads · MIR</b> ▸ choose the Ads Manager export ⇒ each campaign becomes one ADS REPORT row (reach, results, MIR) and KPI MIR report is updated."} }
   ] },
 { id:"update", v:3, d:"2026-12-10", g:"Công việc", ic:"task", t:"Cập nhật tiến độ việc", x:"Đổi trạng thái, % hoàn thành, kết quả và file đính kèm.",
   steps:[
    { el:".c10-card", do:function(){ cal(); for(var i=0;i<6 && !q(".c10-card");i++){ try{ c10Nav(-1); }catch(_){ break; } } }, wait:400, t:"Thẻ công việc", x:"Mỗi thẻ là một việc. Viền đỏ = quá hạn. Bấm vào thẻ (hoặc biểu tượng bút) để cập nhật." },
    { el:".q10-meta .v229-klink", do:q10, wait:500, when:function(){ return !!q(".q10-meta .v229-klink"); }, t:"Thuộc Key task nào", x:"Bấm dòng 📂 tên Key task để xem cả Key task: tiến độ tổng và mọi sub-task bên trong." },
    { el:"#q10-st", do:q10, wait:500, t:"Trạng thái", x:"Chọn <b>To Do</b>, <b>Đang làm</b>, <b>Xong</b> hoặc <b>Huỷ</b>." },
    { el:"#q10-steps", do:q10, t:"Phần trăm hoàn thành", x:"Bấm nhanh 0 – 25 – 50 – 75 – 100% hoặc kéo thanh trượt phía trên." },
    { el:"#q10-due", do:q10, t:"Hạn", x:"Đổi hạn nếu kế hoạch thay đổi. Báo cáo tuần ghi nhận hạn mới." },
    { el:"#q10-res", do:q10, t:"Kết quả", x:"Ghi kết quả, ghi chú hoặc dán link tài liệu." },
    { el:".ref-btn", do:q10, t:"File tham chiếu", x:"Đính kèm file (báo giá, slide, ảnh…) để người khác mở ngay từ thẻ việc." },
    { el:"#q10-save", do:q10, t:"Lưu", x:"Bấm <b>Lưu</b>. Thẻ cập nhật ngay, mạng yếu thì app tự gửi lại." }
   ] },
 { id:"thieutt", v:1, d:"2026-12-31", g:"Công việc", ic:"task", t:"Bổ sung việc thiếu thông tin", x:"Việc chưa có PIC hoặc chưa có hạn: điền ngay trong một bảng.",
   steps:[
    { el:"#v266-box", do:function(){ try{ V266.open(); }catch(_){} }, wait:2000, t:"Việc thiếu thông tin", x:"Mở bằng nút <b>Thiếu thông tin</b> trên thanh trên cùng (điện thoại: <b>⋯</b>). Chọn PIC hoặc hạn rồi bấm <b>Lưu</b> ở từng dòng. Nút tự ẩn khi không còn việc nào thiếu." }
   ] },
 { id:"tiendo", v:3, d:"2027-01-01", g:"Công việc", ic:"task", t:"Tiến độ công việc: Tổng quan · Gantt · Theo người", x:"Biết ngay việc nào đúng tiến độ, có rủi ro, trễ; xem chi tiết từng việc; kéo thả để đổi ngày (máy tính).",
   steps:[
    { el:"#tab-gantt .v236-seg", do:function(){ try{ localStorage.removeItem("mmh_v236_off"); localStorage.setItem("mmh_v236_v","ov"); switchTab("gantt"); }catch(_){} }, wait:900, t:"3 cách xem", x:"<b>Tổng quan</b> (mỗi dòng 1 Key task) · <b>Gantt</b> (từng việc theo ngày) · <b>Theo người</b> (ai đang dồn việc)." },
    { el:"#tab-gantt .v236-cards", t:"Thẻ số", x:"Đang thực hiện · Đúng tiến độ · Có rủi ro · Trễ hạn · Đến hạn tháng này. Bấm 1 thẻ để chỉ xem nhóm đó, bấm lại để bỏ lọc." },
    { el:"#tab-gantt .v236-chips", t:"Lọc nhanh", x:"Việc của tôi · Có rủi ro / trễ · Đến hạn 2 tuần tới. Bộ lọc Loại việc / Nhân sự và thời gian ở trên vẫn dùng như cũ." },
    { el:function(){ return TOUR.find("#tab-gantt .v236-main") || TOUR.find("#tab-gantt .v236-mc"); }, t:"Đọc tình trạng", x:"Chip màu tự tính: <b>Trễ n ngày</b> (quá hạn chưa xong) · <b>Có rủi ro</b> (% thấp hơn mức đáng lẽ đạt quá 15 điểm, hoặc sắp tới hạn mà chưa đạt 80%) · <b>Đúng tiến độ</b>. Vạch đen trên thanh = mức đáng lẽ đạt hôm nay. Bấm 1 dòng để mở khung chi tiết bên phải: sửa ngay PIC, bắt đầu, hạn, kết quả và sub-task của bạn rồi bấm <b>Lưu thay đổi</b>; có nút <b>Hoàn thành Key task</b>, hoặc danh sách sub-task chưa xong của người khác kèm nút <b>Nhắc</b>." },
    { el:"#tab-gantt .v236-gt", do:function(){ try{ localStorage.setItem("mmh_v236_v","gt"); renderGantt(); }catch(_){} }, wait:700, when:function(){ return window.innerWidth>720; }, t:"Gantt · kéo thả đổi ngày", x:"Kéo cả thanh để dời ngày, kéo 2 mép để đổi ngày bắt đầu / hạn, kéo ◆ để đổi hạn Key task. Thả là lưu, có nút <b>Hoàn tác</b>. Dời hạn muộn hơn mà cần duyệt ⇒ tự mở hộp <b>Xin gia hạn</b>." },
    { el:"#tab-gantt .v236-old", when:function(){ return window.innerWidth>720; }, t:"Kiểu cũ", x:"Muốn dùng giao diện cũ: bấm <b>Kiểu cũ</b>; bấm <b>Xem Tiến độ kiểu mới</b> để quay lại." }
   ] },
 { id:"gantt", v:1, d:"2026-12-10", g:"Công việc", ic:"task", t:"Xem tiến độ dạng Gantt", x:"Thanh từ ngày bắt đầu đến hạn, phần đậm là % đã xong; xem theo ngày / tuần / tháng.",
   steps:[
    { el:".v234-gb", do:function(){ try{ switchTab("detail"); if(window.V234) V234.off(); renderDetail(); }catch(_){} }, wait:900, when:function(){ return window.innerWidth>720 || !!q(".v234-gb"); }, t:"Nút Gantt", x:"Ở <b>Cập nhật công việc</b>, bấm <b>Gantt</b> (cạnh Danh sách · Lịch tháng). Bấm <b>Danh sách</b> để quay lại." },
    { el:".v234-seg", do:function(){ try{ if(!q(".v234-gb")) switchTab("detail"); localStorage.setItem("mmh_v234_on","1"); renderDetail(); }catch(_){} }, wait:900, t:"Ngày · Tuần · Tháng", x:"Chọn thang thời gian. <b>Hôm nay</b> cuộn về ngày hiện tại; <b>Thu gọn</b> chỉ còn Key task." },
    { el:".v234-sc", t:"Đọc biểu đồ", x:"Thanh xanh đậm = Key task, bên dưới là sub-task. Phần đậm = % đã xong; xám = chưa làm, xanh dương = đang làm, xanh lá = xong; viền đỏ = quá hạn; vạch đỏ = hôm nay. Bấm thanh để cập nhật việc." }
   ] },
 { id:"keyfollow", v:1, d:"2026-12-10", g:"Công việc", ic:"task", t:"Tổng quan · Key task cần theo dõi", x:"Danh sách Key task theo loại việc, theo tuần / tháng / khoảng ngày đang chọn ở Tổng quan.",
   steps:[
    { el:".v229-ov", do:function(){ try{ switchTab("overview"); }catch(_){} }, wait:900, t:"Key task cần theo dõi", x:"Mọi Key task trong khoảng thời gian đang chọn (Tuần · Tháng · Từ ngày – Đến ngày), chia theo loại việc. Mỗi dòng có người phụ trách, hạn, tiến độ, số sub-task xong. Bấm 1 dòng để mở riêng Key task đó." },
    { el:".v229-ov .sp", when:function(){ return !!q(".v229-ov .sp"); }, t:"Hiện cả việc đã xong", x:"Mặc định ẩn Key task đã hoàn thành. Bấm để hiện lại. Bấm tên loại việc để gập / mở nhóm." }
   ] },
 { id:"teamsubs", v:9, d:"2027-01-01", g:"Công việc", ic:"task", t:"Cập nhật công việc · việc của tôi", x:"Mặc định chỉ việc của bạn trong tuần này; Key task của người khác chỉ hiện dải tiêu đề gọn; việc bạn giao nằm trong nhóm riêng.",
   steps:[
    { el:function(){ if(window.innerWidth<=720) return TOUR.find("#v217-bar .sc"); var b=[].filter.call(document.querySelectorAll("#tab-detail .detail-toolbar button"),function(x){ return /Nhân sự|Staff/.test(x.textContent); })[0]; return b||TOUR.find("#tab-detail .detail-toolbar"); }, do:function(){ try{ switchTab("detail"); if(window.V234 && V234.on()){ V234.off(); renderDetail(); } if(!q(".sub-row")){ setDetailTime("all"); renderDetail(); } }catch(_){} }, wait:900, t:"Xem việc của ai",
      x:"Mặc định chỉ hiện <b>sub-task của bạn</b> trong <b>tuần này</b>. Chọn <b>Cùng Key task với tôi</b> để thấy cả việc đồng đội trong Key task bạn tham gia; trưởng nhóm có thêm <b>Chọn nhân sự</b> và <b>Cả nhóm</b>." },
    { el:".kt-panel.v217-ctx .kt-head", when:function(){ return !!q(".kt-panel.v217-ctx"); }, t:"Key task của người khác", x:"Chỉ hiện tên và người phụ trách để biết việc của bạn thuộc đâu. Phía dưới là <b>sub-task của bạn</b>." },
    { el:".v217-grp", when:function(){ return !!q(".v217-grp"); }, t:"Việc tôi đã tạo / giao", x:"Key task bạn tạo hoặc giao cho người khác (còn mở) nằm gọn ở cuối danh sách. Bấm để xem." },
    { el:".v271-vb", when:function(){ return window.innerWidth>720; }, t:"Nút Hiển thị", x:"Đầu trang chỉ còn 1 dòng: khoảng thời gian, tìm, lọc, cách xem. Nhóm, thu gọn, sắp xếp, Tài liệu tham chiếu, Nhắc việc ưu tiên nằm trong <b>Hiển thị</b>." },
    { el:".v229-tools", do:function(){ if(window.V271) V271.pop(true); }, wait:200, when:function(){ return !!q(".v229-tools"); }, t:"Nhóm theo loại việc · thu gọn", x:"<b>Nhóm theo loại việc</b> gom Key task theo loại (Plan, Marketing-Event…), đầu nhóm có số việc quá hạn và tiến độ trung bình. <b>Thu gọn tất cả</b> chỉ còn dòng Key task; bấm tên nhóm để gập / mở riêng nhóm đó." },
    { el:".v232-sort", do:function(){ if(window.V271) V271.pop(true); }, when:function(){ return !!q(".v232-sort"); }, t:"Sắp xếp", x:"Chọn <b>Hạn gần nhất</b>, <b>Ngày bắt đầu</b> hoặc <b>Số thứ tự Key task</b> — xếp cả Key task và sub-task. Kéo ⋮⋮ để tự xếp thì app về <b>Thứ tự tự xếp</b>." },
    { el:"#detail-list .kt-title.v229-open", do:function(){ if(window.V271) V271.pop(false); }, when:function(){ return !!q("#detail-list .kt-title.v229-open"); }, t:"Mở riêng 1 Key task", x:"Bấm <b>tên Key task</b> ⇒ hộp riêng, rộng: tiến độ tổng, tên, loại việc, PIC, bắt đầu, hạn và <b>từng sub-task của bạn</b> sửa được ngay trên dòng. Sửa xong bấm <b>Lưu</b> một lần cho tất cả. Bấm mũi tên đầu dòng để mở / gập danh sách sub-task như cũ." },
    { el:".v224-kgrip", when:function(){ return window.innerWidth>720 && !!q(".v224-kgrip"); }, t:"Kéo đổi vị trí Key task", x:"Giữ biểu tượng ⋮⋮ ở đầu Key task rồi kéo lên / xuống để xếp theo ý bạn. Bấm <b>Hiển thị ▸ Bỏ thứ tự tự kéo</b> để trả lại." },
    { el:".v210-grip", when:function(){ return window.innerWidth>720 && !!q(".v210-grip"); }, t:"Kéo đổi thứ tự", x:"Giữ <b>số thứ tự</b> sub-task (hoặc biểu tượng ⋮⋮) rồi kéo lên / xuống để xếp sub-task theo ý bạn. Thứ tự lưu trên máy của bạn." },
    { el:".sub-row .sr-main", t:"Cập nhật kết quả", x:"Bấm vào dòng để mở hộp sửa (trạng thái, %, hạn, kết quả). Ô kết quả cạnh tên việc sửa thẳng được." }
   ] },
 { id:"dienthoai", v:2, d:"2026-12-02", g:"Bắt đầu", ic:"task", t:"Dùng Report Hub trên điện thoại", x:"Thanh trên cùng gọn, nút ⋯ chứa các chức năng phụ, Bộ lọc và Tuỳ chọn thu gọn để nhìn rõ công việc.",
   when:function(){ return !!(window.V215 && V215.mob()); },
   steps:[
    { el:"#v215-more", t:"Nút ⋯ (Thêm)", x:"Các chức năng phụ nằm ở đây: <b>Cài app lên điện thoại</b>, Chờ duyệt, Việc đã giao, Bảng tin hoạt động, Thông báo cập nhật, Hướng dẫn, Màu giao diện." },
    { el:"#v212-pwa", when:function(){ return !!q("#v212-pwa"); }, t:"Cài app", x:"Bấm biểu tượng tải xuống để cài <b>MMH Report</b> lên màn hình chính. Android ⇒ <b>Cài đặt</b>; iPhone ⇒ <b>Chia sẻ ▸ Thêm vào MH chính</b>." },
    { el:"#v217-bar", when:function(){ return window.innerWidth<=720; }, do:function(){ try{ switchTab("detail"); }catch(_){} }, wait:700, t:"Thanh lọc nổi", x:"Trang <b>Cập nhật công việc</b>: 1 thanh nổi gồm <b>Của tôi</b> (xem việc của ai) · <b>‹ tuần ›</b> (bấm giữa để chọn Hôm nay / Tuần / Tháng / Mọi thời gian) · <b>Tìm</b> · <b>Lọc</b>. Cuộn xuống thanh tự ẩn, cuộn lên hiện lại." },
    { el:"#v217-bar [data-a=flt]", when:function(){ return window.innerWidth<=720; }, t:"Lọc", x:"Loại việc, Nhân sự, Trạng thái, Tài liệu tham chiếu, Nhắc việc ưu tiên nằm trong nút <b>Lọc</b> (số = bộ lọc đang bật). Bấm lại để thu gọn." },
    { el:"#v215-ctl", do:function(){ try{ switchTab("calendar"); }catch(_){} }, wait:700, t:"Tuỳ chọn của Lịch", x:"Trang <b>Lịch</b>: Đề xuất công tác, Gửi email, Toàn màn hình, tiến độ và bộ lọc nằm trong nút <b>Tuỳ chọn</b>." }
   ] },
 { id:"caiapp", v:1, d:"2026-12-02", g:"Bắt đầu", ic:"task", t:"Cài Report Hub như ứng dụng", x:"Nút Cài app: máy tính Chrome / Edge, Android, iPhone.",
   steps:[
    { el:"#v212-pwa", when:function(){ return !!q("#v212-pwa"); }, t:"Cài app", x:"Bấm <b>Cài app</b>. Chrome / Edge / Android ⇒ hộp cài của trình duyệt ⇒ <b>Cài đặt</b>. iPhone ⇒ hướng dẫn <b>Chia sẻ ▸ Thêm vào MH chính</b>. Mở app từ biểu tượng <b>MMH Report</b>." }
   ] },
 { id:"quahan", v:1, d:"2026-12-02", g:"Công việc", ic:"task", t:"Hoàn thành nhanh việc quá hạn", x:"Nút đỏ Quá hạn trên thanh trên cùng mở bảng việc quá hạn của bạn; email 7:00 có link mở thẳng bảng này.",
   steps:[
    { el:"#v211-od", when:function(){ return !!q("#v211-od"); }, t:"Nút Quá hạn", x:"Có việc quá hạn ⇒ nút đỏ <b>Quá hạn</b> kèm số việc. Link <b>Mở danh sách việc quá hạn</b> trong email 7:00 cũng mở thẳng bảng này." },
    { el:"#od-modal", do:function(){ try{ V211.open(); }catch(_){} }, wait:900, t:"Bảng Việc quá hạn", x:"Mọi việc quá hạn của bạn ở phòng ban đang xem, quá hạn lâu nhất lên đầu. Việc ở phòng ban khác: bấm nút tên phòng ban đầu bảng." },
    { el:"#od-modal .od-done", when:function(){ return !!q("#od-modal .od-done"); }, t:"Hoàn thành", x:"Bấm <b>✓ Hoàn thành</b> 2 lần để xác nhận. Lỡ tay ⇒ <b>Hoàn tác</b>." },
    { el:"#od-modal .od-ext", when:function(){ return !!q("#od-modal .od-ext"); }, t:"Gia hạn · sửa chi tiết", x:"<b>📅 Gia hạn</b>: chọn hạn mới. <b>✏️</b>: mở hộp sửa để ghi kết quả, %." }
   ] },
 { id:"duyetviec", v:3, d:"2026-12-02", g:"Công việc", ic:"mail", t:"Xin gia hạn · xin duyệt nội dung", x:"Từ 04/12/2026 dời hạn muộn hơn phải được duyệt; task Thiết kế / Content gửi Giang duyệt qua email.",
   steps:[
    { el:function(){ return q(".sub-row .sr-main"); }, when:function(){ return !!(window.V211 && V211.dlxOn()); }, do:function(){ try{ switchTab("detail"); }catch(_){} }, wait:700, t:"Xin gia hạn", x:"Đổi hạn <b>muộn hơn</b> ⇒ app mở hộp <b>Xin gia hạn deadline</b>: chọn hạn mới, ghi lý do ⇒ <b>Gửi yêu cầu</b>. Người duyệt: Trưởng bộ phận; việc do Giám đốc giao hoặc của Trưởng bộ phận ⇒ Giám đốc. Hạn chỉ đổi sau khi được duyệt." },
    { el:function(){ return (window.V215 && V215.mob()) ? q("#v215-more") : q("#v210-btn"); }, when:function(){ return !!((window.V215 && V215.mob()) ? q("#v215-more") : q("#v210-btn")); }, t:"Chờ duyệt", x:"Nút <b>Chờ duyệt</b> trên thanh trên cùng (điện thoại: nút <b>⋯</b> ▸ Chờ duyệt): <b>Cần tôi duyệt</b> (Duyệt / Từ chối, ghi nhận xét) và <b>Yêu cầu của tôi</b> (xem trạng thái, huỷ yêu cầu). Email cũng có link mở thẳng yêu cầu." },
    { el:function(){ return q(".sub-row .sr-main"); }, do:function(){ try{ if(window.V210 && V210.closePanel) V210.closePanel(); switchTab("detail"); }catch(_){} }, wait:600, t:"Xin duyệt nội dung", x:"Task <b>Thiết kế / Content</b> (Marketing): mở hộp sửa ▸ <b>Xin duyệt nội dung</b> ▸ dán link bản thiết kế / bài viết ⇒ email tới <b>Giang</b>. Giang bấm <b>Duyệt</b> hoặc <b>Yêu cầu chỉnh sửa</b> kèm nhận xét; nhận xét được ghi vào cột Kết quả." }
   ] },
 { id:"svmail", v:1, d:"2026-11-18", g:"Công việc", ic:"mail", t:"Gửi email khảo sát cho Marketing", x:"Task khảo sát bác sĩ có nút gửi email + mã QR cho Team Marketing, gửi xong task tự hoàn thành.",
   when:function(){ return !!(window.SVM && SVM.find && SVM.find()); },
   steps:[
    { el:function(){ var b=[].filter.call(document.querySelectorAll(".svm-btn"), function(x){ return x.offsetParent; }); return b[0]||null; }, do:function(){ try{ SVM.show(); }catch(_){} }, wait:1200,
      t:"Nút Gửi email khảo sát", x:"Khi tạo khảo sát bác sĩ, hệ thống tự thêm task <b>Khảo sát bác sĩ · …</b> (trong Key task của sự kiện). Dòng ghi <b>Chưa gửi</b> / <b>Đã gửi</b>; bấm nút để mở hộp gửi email." },
    { el:"#svm-ov .svm-mh", do:function(){ try{ var h=SVM.find(); if(h) SVM.open(h.code); }catch(_){} }, wait:1500,
      t:"Xem trước email", x:"Mục tiêu, số câu, nhóm câu hỏi, link khảo sát, link kết quả và nguyên văn email: To <b>Thương, Trang</b> · CC <b>Tuyên, Nguyễn Hà</b>, kèm mã QR (PNG, SVG)." },
    { el:"#svm-ft", t:"Xác nhận & gửi", x:"Bấm <b>Xác nhận hoàn thành &amp; gửi email</b> ⇒ <b>Gửi email</b>. Email đi và task trên Report Hub tự chuyển <b>Completed</b>. Chỉ người tạo khảo sát hoặc Admin / Giám đốc / Trưởng bộ phận gửi được." }
   ] },
 { id:"calendar", v:6, d:"2026-12-10", g:"Công việc", ic:"cal", t:"Lịch làm việc", x:"Xem việc theo ngày / tuần (theo giờ) / tháng, giờ trống, kéo thả đổi giờ, sự kiện MKT, lọc người, việc quá hạn.",
   steps:[
    { el:function(){ var b=q("[onclick=\"c10Face('cal')\"]"); return b&&b.parentElement; }, do:cal, t:"Hôm nay và Pending", x:"<b>Today task</b> = việc theo lịch. <b>Pending</b> = việc còn tồn, chưa xong." },
    { el:"[onclick=\"c10Nav(0)\"]", t:"Chuyển tuần", x:"Dùng ‹ › để lùi / tới, bấm <b>Hôm nay</b> để quay về tuần hiện tại." },
    { el:".c10-pbtn", t:"Xem của ai", x:"Chọn <b>Chỉ tôi</b> hoặc thêm người khác (theo quyền của bạn). Danh sách có ô <b>Tìm nhân sự</b>, người có việc trong kỳ xếp trước." },
    { el:function(){ var b=q("[onclick=\"c10View('month')\"]"); return b&&b.parentElement; }, t:"Kiểu xem", x:"<b>Ngày</b> và <b>Tuần</b> = lịch theo giờ như Google Calendar: việc có giờ làm hiện đúng khung giờ (việc trước, việc sau), việc chưa có giờ ở dải <b>Cả ngày</b>; xem riêng mình thì vùng xanh nhạt là <b>giờ trống</b> (8:00–17:30). Ngoài ra có <b>Tháng</b>, <b>Danh sách</b>."  },
    { el:".v224-col", when:function(){ return !!q(".v224-col"); }, do:function(){ try{ cal(); c10View("week"); }catch(_){} }, wait:700, t:"Đặt giờ, kéo thả", x:"<b>Kéo chuột</b> trên chỗ trống để chọn khoảng giờ ⇒ thả ra là thêm việc đúng giờ đó (bấm 1 lần = 1 tiếng). <b>Kéo mép dưới</b> thẻ để kéo dài / rút ngắn. <b>Kéo thẻ</b> lên / xuống để đổi giờ, sang cột khác để dời ngày. Khi sửa việc có ô <b>Giờ làm (từ – đến)</b>, không bắt buộc." },
    { el:".v224-evtog", when:function(){ return !!q(".v224-evtog"); }, do:calOpt, wait:400, t:"Sự kiện MKT", x:"Bật để hiện lịch sự kiện (file MKT Offline + app Sự kiện MKT) trên lịch. Bấm thẻ <b>SK</b> để xem chi tiết sự kiện." },
    { el:".c10-odbtn", do:calOpt, wait:400, t:"Việc quá hạn", x:"Việc quá hạn không rải trên lịch mà gom ở nút đỏ này. Bấm để xem và xử lý." },
    { el:".v224-hd", when:function(){ return !!q(".v224-hd"); }, t:"Xem 1 ngày", x:"Bấm tên ngày trên đầu cột để xem riêng ngày đó (chế độ <b>Ngày</b>), dòng <b>Trống</b> cho biết giờ còn rảnh." }
   ] },
 { id:"mmhcal", v:1, d:"2026-10-11", g:"Lịch & sự kiện", ic:"cal", t:"MMH Calendar", x:"Lịch chung: công tác, đào tạo, sự kiện offline, bài đăng.",
   steps:[
    { el:".cal-launch", t:"Mở MMH Calendar", x:"Nút <b>MMH Calendar</b> trên thanh trên cùng mở lịch chung của công ty." },
    { el:"#mc-src", do:function(){ try{ openMMHCalendar(); }catch(_){} }, wait:700, t:"Nguồn dữ liệu", x:"Lịch gom từ Công tác, Đào tạo, Sự kiện offline và Bài đăng." },
    { el:"#mc-seg", t:"Kiểu xem", x:"Tháng, Tuần hoặc Danh sách." },
    { el:"#mc-q", t:"Tìm trong lịch", x:"Gõ tên sự kiện, địa điểm, KOL, trainer hoặc PIC." },
    { el:".mc-tg", t:"Bật / tắt loại", x:"Bấm từng loại ở cột trái để ẩn / hiện trên lịch." },
    { el:".mc-kpi", t:"Tóm tắt nhanh", x:"Số chuyến công tác, buổi đào tạo, sự kiện, bài đăng trong khoảng đang xem. Bấm để chỉ xem loại đó." },
    { el:".mc-new", t:"Tạo mới", x:"Tạo buổi đào tạo, sự kiện… ngay trên lịch. Buổi đào tạo tự có thư mục tài liệu." }
   ] },
 { id:"trnvideo", v:1, d:"2026-10-29", g:"Lịch & sự kiện", ic:"cal", t:"Thêm video từ MMH Library", x:"Gắn video đào tạo đã lưu (Sản phẩm · Kiến thức chuyên môn · Kỹ năng) vào buổi đào tạo của bạn.",
   when:function(){ return !!trnMine(); },
   steps:[
    { el:"#mc-src", do:function(){ try{ openMMHCalendar(); }catch(_){} }, wait:700, t:"Mở MMH Calendar", x:"Buổi đào tạo nằm trên MMH Calendar (màu tím)." },
    { el:"#v188-lib", do:function(){ var e=trnMine(); try{ if(e) MC.open(e.id); }catch(_){} }, wait:1500, t:"Thêm video từ MMH Library", x:"Trong buổi đào tạo <b>do bạn tạo / làm trainer</b>, dưới ô kéo thả tài liệu có nút này." },
    { el:"#v188-ov .tabs", do:function(){ try{ var e=trnMine(); V188.open(e); }catch(_){} }, wait:1500, t:"Chọn video", x:"Lọc <b>Sản phẩm · Kiến thức chuyên môn · Kỹ năng</b> hoặc gõ tên ▸ <b>Thêm vào buổi</b>. Video vào Training Hub của buổi, PIC xem ≥ 70% mỗi video là hoàn thành." },
    { el:"#v188-ov .q", do:function(){}, t:"Tìm nhanh", x:"Gõ tên sản phẩm hoặc chủ đề (không cần dấu). Đóng bằng nút × hoặc phím Esc." }
   ] },
 { id:"search", v:1, d:"2026-10-11", g:"Lịch & sự kiện", ic:"search", t:"Tìm nhanh (Ctrl + K)", x:"Tìm mọi thứ trong app, không cần gõ dấu.",
   steps:[
    { el:"#qs-btn", t:"Mở Tìm nhanh", x:"Bấm nút này hoặc nhấn <b>Ctrl + K</b> (máy Mac: ⌘ + K) ở bất kỳ màn hình nào." },
    { el:".qs-in", do:function(){ try{ QS.open(); }catch(_){} }, t:"Gõ để tìm", x:"Gõ vài chữ, không cần dấu: tên việc, sự kiện, bài đăng, chuyến công tác. Dùng ↑ ↓ và Enter để mở." }
   ] },
 { id:"claim", v:3, d:"2026-12-19", g:"Công tác", ic:"mail", t:"Claim — khiếu nại chất lượng sản phẩm", x:"Tạo hồ sơ khiếu nại, phân luồng, theo dõi 5 bước và quá hạn theo MMH-SOP-008.",
   when:function(){ return !!document.getElementById("v240-cl"); },
   steps:[
    { el:mo("#v240-cl"), t:"Nút Claim", x:"Chỉ Product Team Leader, RA MMH, MMH Sale Support, Head of Department, Director thấy. Số trên nút = hồ sơ <b>chờ bạn xử lý</b>; nền cam = có hồ sơ quá hạn." },
    { el:"#v240-ov .kp", do:function(){ try{ V240.open(); }catch(_){} }, wait:1500, t:"Tổng quan", x:"Đang mở · Quá hạn · Chờ tôi xử lý · Phát sinh / Đã đóng trong tháng — bấm ô để lọc danh sách." },
    { el:"#v240-ov .tabs", t:"Tạo Claim · Báo cáo tháng", x:"<b>Tạo Claim</b>: chỉ cần thông tin trọng yếu là phân loại được. <b>Báo cáo tháng</b>: nội dung Key task Claim hệ thống tự ghi vào Báo cáo tháng." }
   ] },
 { id:"taisan", v:1, d:"2026-12-02", g:"Công tác", ic:"trip", t:"Mang tài sản ra khỏi công ty", x:"Đề xuất mang laptop, máy chiếu, thiết bị… ra ngoài và duyệt ngay trên Report Hub — không cần mở file.",
   when:function(){ return !!document.getElementById("v216-ao"); },
   steps:[
    { el:mo("#v216-ao"), t:"Nút Tài sản", x:"Bấm để đề xuất mang tài sản ra ngoài (điện thoại: nút <b>⋯</b> ▸ Mang tài sản ra ngoài). Số đỏ = đề xuất <b>chờ bạn duyệt</b>." },
    { el:"#ao-box #ao-from", do:function(){ try{ V216.open("new"); }catch(_){} }, wait:900, t:"Đề xuất mới", x:"Chọn ngày mang ra, ngày trả lại, mục đích và từng tài sản + số lượng (bấm <b>+ Thêm tài sản</b> để thêm dòng)." },
    { el:"#ao-box .ao-info", t:"Người duyệt", x:"Nhân viên ⇒ Trưởng bộ phận duyệt (Tuyen / Hoa); Trưởng bộ phận ⇒ Giám đốc. Bấm <b>Gửi đề xuất</b> ⇒ ghi vào file theo dõi tài sản và gửi email xin duyệt như trước." },
    { el:"#ao-box .ao-tabs", t:"Theo dõi & duyệt", x:"<b>Đề xuất của tôi</b>: trạng thái từng đề xuất, huỷ khi còn chờ. <b>Chờ tôi duyệt</b> (người duyệt): Duyệt / Từ chối từng tài sản (từ chối cần lý do) ⇒ email kết quả gửi người đề xuất. <b>Đang ở ngoài</b>: tài sản đang được mang ra hôm nay." }
   ] },
 { id:"nhactoi", v:1, d:"2026-11-02", g:"Giao việc", ic:"mail", t:"Nhắc tôi — thông báo từ app Sự kiện MKT", x:"Được @nhắc tên, được giao việc hay có việc chờ duyệt ở app Sự kiện MKT ⇒ báo ngay trên Report Hub.",
   when:function(){ return !!document.getElementById("rhn-btn"); },
   steps:[
    { el:"#rhn-btn", t:"Nút Nhắc tôi", x:"Số đỏ = thông báo chưa xem: bạn được <b>@nhắc tên</b> trong thảo luận / biên bản họp, được <b>giao việc</b>, có việc <b>chờ bạn duyệt</b> hoặc bị <b>trả lại</b> ở app Sự kiện MKT." },
    { el:"#rhn-pop", do:function(){ try{ RHN.open(); }catch(_){} }, wait:600, t:"Danh sách thông báo", x:"Mới nhất ở trên, chấm xanh = chưa xem. Bấm 1 dòng ⇒ mở đúng việc / biên bản / thảo luận ở app Sự kiện MKT (tab mới)." }
   ] },
 { id:"assign", v:4, d:"2026-12-29", g:"Giao việc", ic:"mail", t:"Việc cần follow · giao việc cho nhau", x:"Việc được giao, follow-up từ cuộc họp, và giao việc cho bất kỳ ai.",
   steps:[
    { el:mo("#tt-at"), t:"Việc cần follow", x:"Mọi việc người khác giao cho bạn và việc sau cuộc họp nằm ở đây. Số đỏ = việc chưa xong (điện thoại: nút <b>⋯</b> ▸ Việc cần follow)." },
    { el:"#gv .bx", do:function(){ try{ GVIEC.open("mine"); }catch(_){} }, wait:700, t:"Việc của tôi", x:"Bấm <b>Cập nhật tiến độ</b> hoặc <b>Hoàn thành</b> kèm kết quả. Không kịp thì bấm <b>Đề xuất lại hạn</b> và ghi lý do, người giao nhận email để đồng ý." },
    { el:"#gv .bx", do:function(){ try{ GVIEC.tab("new"); }catch(_){} }, wait:500, t:"Giao việc mới", x:"Ai cũng giao việc được cho nhau: chọn người, hạn, nội dung ⇒ <b>Giao việc</b>. Người nhận có email và thấy trên Report Hub, CRM. Tab <b>Tôi đã giao</b> để theo dõi, nhắc lại." }
   ] },
 { id:"trip", v:2, d:"2026-12-02", g:"Công tác", ic:"trip", t:"Đề xuất công tác", x:"Điền đề xuất, hệ thống gửi email xin duyệt tới Giám đốc.",
   steps:[
    { el:"[onclick=\"tripProposeOpen()\"]", do:calOpt, wait:400, t:"Nút Đề xuất công tác", x:"Ở <b>Lịch làm việc</b>, bấm <b>Đề xuất công tác</b> (điện thoại: trong nút <b>Tuỳ chọn</b>)." },
    { el:"#tp-start", do:function(){ try{ tripProposeOpen(); }catch(_){} }, wait:700, t:"Ngày đi và ngày về", x:"Số ngày công tác tự tính." },
    { el:"#ms-dest", t:"Điểm đến và người đi cùng", x:"Gõ để tìm tỉnh / thành. Chọn được nhiều điểm đến và nhiều người đi cùng." },
    { el:"#tp-purpose", t:"Mục đích và kết quả mong đợi", x:"Viết rõ đi để làm gì và mong đạt được gì." },
    { el:"#tp-costs", t:"Chi phí dự kiến", x:"Mỗi khoản 1 dòng (công tác phí, vé máy bay, khách sạn…). Tổng tự cộng." },
    { el:"#tp-sched", t:"Lịch trình", x:"Ghi theo từng ngày, ví dụ <b>24/9: HN – HP – HN</b>." },
    { el:"#ms-eq", t:"Thiết bị mang theo", x:"Chọn thiết bị (Laptop, hàng mẫu…). Email đề xuất kèm cam kết bảo quản thiết bị." },
    { el:"#tp-send", t:"Gửi đề xuất", x:"Email theo mẫu <b>Business Trip Approval Request</b> gửi tới Giám đốc, CC trưởng phòng và bạn. Duyệt xong bạn nhận email phê duyệt." }
   ] },
 { id:"tripmail", v:1, d:"2026-11-17", g:"Công tác", ic:"trip", t:"Gửi email báo cáo công tác", x:"Lưu báo cáo xong, bạn tự gửi email báo cáo từ hộp thư của mình.",
   steps:[
    { el:"#tpm-ov .tpm-r", do:function(){ try{ TRIPMAIL.open({to:["nt.ha@manimedicalhanoi.com"],cc:["tt.tuyen@manimedicalhanoi.com"],subject:"Business Trip Report - Ví dụ - Da Nang",html:"<p>Dear Ha-san,</p><p>Here is my report…</p>"},{id:"__tour",row:0},{saved:true}); }catch(_){} }, wait:400,
      t:"Người nhận soạn sẵn", x:"To Giám đốc, CC trưởng phòng và người đi cùng. Bấm <b>Sao chép</b> nếu cần dán tay." },
    { el:"#tpm-ov a[data-k]", t:"Mở hộp thư của bạn", x:"Bấm <b>Outlook</b>, <b>Gmail</b> hoặc <b>Ứng dụng mail</b>: người nhận, tiêu đề điền sẵn, nội dung tự sao chép ⇒ dán (Ctrl+V) rồi gửi." },
    { el:"#tpm-ov [data-a=\"done\"]", t:"Bấm Đã gửi", x:"Gửi xong quay lại bấm <b>Đã gửi</b>. Mở lại chuyến đi sẽ thấy giờ đã gửi, có nút <b>Gửi lại email</b>." },
    { el:"#tpm-ov [data-a=\"sys\"]", t:"Không mở được hộp thư?", x:"Bấm để nhờ hệ thống gửi thay từ email MMH (người nhận trả lời về email của bạn)." }
   ] },
 { id:"report", v:4, d:"2026-12-31", g:"Báo cáo", ic:"report", t:"Gửi báo cáo tuần / tháng", x:"Gửi báo cáo bằng email ngay từ lịch.",
   steps:[
    { el:"[onclick^=\"c10RepMenu\"]", do:cal, t:"Gửi báo cáo", x:"Bấm <b>Gửi báo cáo</b> để chọn báo cáo tuần hoặc tháng. Báo cáo lấy đúng việc trên lịch của bạn. Hộp gửi chọn sẵn <b>Gửi chính thức cho team</b>; <b>Gửi thử cho chính tôi</b> chỉ để xem trước, chưa tính là đã gửi. Việc tuần này chưa cập nhật hoặc tuần sau còn ngày làm việc trống thì chưa gửi được, kể cả gửi thử: app liệt kê từng mục để bổ sung ngay." },
    { el:"[onclick=\"switchTab('report')\"]", t:"Xem trước báo cáo tuần", x:"Mục <b>Báo cáo tuần</b> ở cột trái cho xem toàn bộ nội dung trước khi gửi." },
    { el:"#v195-src", do:function(){ try{ switchTab("report"); }catch(_){} }, wait:700, t:"Phòng ban đang xem", x:"Báo cáo tuần chỉ hiện việc của <b>phòng ban đang chọn</b> (tô nổi). Tuần nào trống, bấm sang phòng khác — khung trống cũng báo việc của bạn đang nằm ở phòng nào." }
   ] },
 { id:"kpi", v:5, d:"2026-12-01", g:"Báo cáo", ic:"kpi", t:"KPI của tôi", x:"Xem KPI theo tháng / quý / năm, gửi Báo cáo KPI tháng (FM01) và Báo cáo KPI quý (FM02).",
   steps:[
    { el:"#kp-m", do:function(){ try{ switchTab("kpi"); }catch(_){} }, wait:900, t:"Chọn kỳ", x:"Chọn <b>Tháng</b>, <b>Quý</b> hoặc <b>Năm FY</b>, rồi chọn tháng cần xem." },
    { el:"#kp-person", t:"Người đang xem", x:"Quản lý chọn được từng thành viên; bảng <b>So sánh KPI</b> có chi tiết theo kỳ (tháng ⇒ quý lũy kế + FY, quý ⇒ từng tháng, FY ⇒ Q1–Q4). Màu %: xám &lt; 90% · xanh 90–100% · vàng 100–120% · xanh lá &gt; 120%." },
    { el:"[onclick=\"KR.open()\"]", t:"Báo cáo KPI tháng (FM01)", x:"Hạn <b>ngày 05</b> hằng tháng (kết quả tháng trước). Hệ thống soạn sẵn nội dung + file Word; <b>bạn tự gửi email</b> từ hộp thư của mình tới Trưởng bộ phận + Tổng Giám đốc, CC Kế toán." },
    { el:"#kr2 .ksp-k", do:function(){ try{ KR.open(); }catch(_){} }, wait:1800, t:"Lý do từng chỉ tiêu", x:"Mỗi KPI có số mục tiêu / thực tế / % lấy từ file KPI. Ghi <b>lý do đạt / chưa đạt</b> cho từng chỉ tiêu — bắt buộc trước khi gửi." },
    { el:"#kr2-next", t:"Hành động · nổi bật · khó khăn", x:"Mục 2 (hành động tháng tới) và mục 3 (điểm nổi bật, khó khăn, hỗ trợ cần thiết) của biểu mẫu. Để trống hỗ trợ = \"Không có\"." },
    { el:"#kr2-mail", t:"Soạn email để gửi", x:"Bên phải là nội dung email. Bấm <b>Soạn email để gửi</b> ⇒ nội dung được sao chép, chọn <b>Outlook / Gmail / Ứng dụng mail</b> ⇒ dán (Ctrl+V), đính kèm file Word, <b>tự gửi</b> ⇒ bấm <b>Đã gửi</b>. <b>Gửi bản sao về email của tôi</b> = bản tham khảo cho riêng bạn." },
    { el:"[onclick=\"SE.open()\"]", do:function(){ var o=document.getElementById("kr2"); if(o) o.classList.remove("show"); }, wait:300, t:"Báo cáo KPI quý (FM02)", x:"Thiết lập mục tiêu đầu quý và đánh giá kết quả cuối quý. Hạn: <b>ngày 05 tháng đầu quý kế tiếp</b>." },
    { el:"#kq .ksp-a", do:function(){ try{ SE.open(); }catch(_){} }, wait:1800, t:"A. Mục tiêu", x:"KPI quý tự điền từ file MMH KPI. Kết quả ghi nhận tối đa 130% (trừ KPI doanh số). Sửa được phần chi tiết kết quả." },
    { el:"#kq-mail", t:"Năng lực · tự đánh giá · gửi", x:"Điền 5 mục năng lực (điểm 1–5), điểm tốt, cần cải thiện, mức EE / AE / PA / NA ⇒ <b>Soạn email để gửi</b> ⇒ tự gửi từ hộp thư của bạn (đính kèm file Word) ⇒ <b>Đã gửi</b>." }
   ] },
 { id:"meet", v:4, d:"2026-12-29", g:"Báo cáo", ic:"people", t:"Họp định kỳ · meeting note", x:"Cuộc họp có sẵn mỗi tháng, một người ghi note, cả nhóm cùng xem.",
   steps:[
    { el:"[onclick=\"switchTab('meet')\"]", t:"Mục Họp định kỳ", x:"Mở ở cột trái. Cuộc họp cũng có sẵn trong <b>Cập nhật công việc</b> và <b>Lịch làm việc</b>. Không tạo Key task hay sub-task cho các cuộc họp này." },
    { el:"#hdk .bx", do:function(){ try{ HOPDK.list(); }catch(_){} }, wait:700, t:"Meeting 1 · Meeting 2 · MMH Monthly Meeting", x:"Meeting 1 giữa tháng, Meeting 2 cuối tháng của từng nhóm; MMH Monthly Meeting đầu tháng của toàn công ty. Áp dụng từ 01/2027. Thư ký bấm <b>Tạo meeting note</b> rồi ghi vào từng tab: họp công ty theo phòng ban, họp nhóm theo hạng mục công việc. Cột <b>Việc cần làm</b>: gõ tên việc, tích người phụ trách. Lưu xong bấm <b>Gửi meeting note</b> để gửi mọi người tham dự. Mỗi người được tích có ngay một Key task. Người khác chỉ xem." }
   ] },
 { id:"news", v:3, d:"2026-12-02", g:"Cá nhân hoá", ic:"help", t:"Thông báo cập nhật", x:"Xem app vừa có gì mới.",
   steps:[
    { el:mo("#tt-news"), t:"Thông báo cập nhật", x:"Mỗi lần app cập nhật, thông báo tự hiện trong 7 ngày. Bấm đây để xem lại bất cứ lúc nào (điện thoại: nút <b>⋯</b> ▸ Thông báo cập nhật)." },
    { el:ver, when:wide, t:"Lịch sử phiên bản", x:"Bấm số phiên bản để xem mọi bản cập nhật trước đây." }
   ] },
 { id:"theme", v:3, d:"2026-12-02", g:"Cá nhân hoá", ic:"gear", t:"Màu giao diện & ngôn ngữ", x:"Chọn 1 trong 10 tông màu, đổi VN / EN.",
   steps:[
    { el:mo("#th-btn"), t:"Màu giao diện", x:"Chọn tông màu bạn thích. Lựa chọn lưu trên máy này (điện thoại: nút <b>⋯</b> ▸ Màu giao diện)." },
    { el:"#lang-switch", when:wide, t:"Ngôn ngữ", x:"Đổi giữa tiếng Việt và tiếng Anh." }
   ] },
 { id:"admin", v:1, d:"2026-10-11", g:"Quản trị", ic:"user", t:"Phân quyền người dùng", x:"Dành cho Admin: bật / tắt chức năng cho từng người.",
   when:function(){ var u=me(); return !!u && (u.admin || u.level==="director" || u.level==="hod"); },
   steps:[
    { el:".tb-user", t:"Mở menu tên", x:"Bấm tên của bạn ▸ <b>Phân quyền người dùng</b>." },
    { el:"#adm", do:function(){ try{ if(window.ADM&&ADM.open) ADM.open(); }catch(_){} }, wait:1000, t:"Danh sách người dùng", x:"Bấm một người để sửa email, phòng ban, vai trò. Cột đăng nhập gần nhất màu đỏ = chưa từng đăng nhập." },
    { el:"#adm .tg", do:function(){ var r=q("#adm tr.r"); if(r && !q("#adm .tg")) r.click(); }, wait:500, t:"Bật / tắt chức năng", x:"Công tắc viền vàng = khác quyền mặc định của vai trò." },
    { el:"#af-save", t:"Lưu", x:"Lưu quyền. Có nút <b>Đăng xuất khỏi mọi máy</b> cho từng người." }
   ] },
 { id:"rpstat", v:4, d:"2026-12-02", g:"Quản trị", ic:"doc", t:"Thống kê gửi báo cáo", x:"Ai gửi báo cáo tuần đúng hạn / sớm / muộn — xuất Excel.",
   when:function(){ return !!(window.RPSTAT && RPSTAT.can()); },
   steps:[
    { el:mo("#rps-btn"), t:"Thống kê báo cáo", x:"Nút trên thanh trên cùng, điện thoại: nút <b>⋯</b> (Admin, Director, HOD hoặc người được cấp quyền). Ctrl+K gõ \"thống kê\" cũng mở được." },
    { el:"#rps-ov .rps-row", do:function(){ try{ RPSTAT.open(); }catch(_){} }, wait:800, t:"Chọn tháng", x:"Chọn từ tháng – đến tháng. Mỗi PIC · tuần lấy <b>email gần nhất</b>: phải gửi <b>trong ngày làm việc cuối của tuần</b> (lịch MMH VN / Thái Lan 2026–2027). Sớm hơn = Gửi sớm, sau 23:59 = Muộn. Báo cáo KPI tháng / quý không tính." },
    { el:"#rps-xls", t:"Xuất Excel", x:"File gồm: theo tháng, theo quý, chi tiết từng tuần, lịch làm việc VN / Thái Lan." }
   ] },
 { id:"testmode", v:1, d:"2026-10-13", g:"Quản trị", ic:"gear", t:"Chế độ TEST · Luồng dữ liệu", x:"Admin thử mọi chức năng dưới tên TEST, ghi thật, xem dữ liệu đi đâu.",
   when:function(){ var u=me(); return !!u && u.admin && !!window.TESTFLOW; },
   steps:[
    { el:".tb-user", when:function(){ return !TESTFLOW.on(); }, t:"Mở menu tên", x:"Bấm tên của bạn ▸ <b>Chế độ TEST · luồng dữ liệu</b> (hoặc Ctrl+K gõ \"test\"). Chỉ Admin thấy." },
    { el:"#tf-pk .tf-scopes", do:function(){ try{ TESTFLOW.pick(); }catch(_){} }, wait:500, when:function(){ return !TESTFLOW.on(); }, t:"Chọn phòng", x:"File công việc của phòng nào nhận dữ liệu TEST (Sales & Marketing hoặc Back Office)." },
    { el:"#tf-pk .tf-roles", when:function(){ return !TESTFLOW.on(); }, t:"Chọn vai", x:"<b>Nhân viên</b>: việc, báo cáo, công tác, KPI · <b>Quản lý</b>: giao việc · <b>Giám đốc</b>: duyệt công tác — chỉ hồ sơ TEST." },
    { el:"#tf-pk [data-go]", when:function(){ return !TESTFLOW.on(); }, t:"Bắt đầu", x:"Dữ liệu lưu thật dưới tên TEST, email chỉ về Admin, người khác không thấy, không tính KPI." },
    { el:"#tf-fab", when:function(){ return TESTFLOW.on(); }, t:"Nút TEST", x:"Góc trái dưới: vai đang dùng + số thao tác. Bấm để mở bảng Luồng dữ liệu." },
    { el:"#tf-pn .tf-roles", do:function(){ try{ TESTFLOW.open(); }catch(_){} }, wait:400, when:function(){ return TESTFLOW.on(); }, t:"Đổi vai", x:"Đổi sang <b>Giám đốc</b> để duyệt công tác của TEST." },
    { el:"#tf-pn .tf-tl", when:function(){ return TESTFLOW.on(); }, t:"Luồng dữ liệu", x:"Mỗi lần lưu: ① thao tác → ② backend → ③ file ▸ tab ▸ dòng → ④ email lẽ ra gửi tới ai. Xong thì bấm <b>Xoá dữ liệu test</b>." }
   ] }
]);
/* lệnh nhanh trong Ctrl+K: mở danh mục hướng dẫn */
try{ (window.QS_EXTRA_CMDS=window.QS_EXTRA_CMDS||[]).push({ ic:"❓", title:"Hướng dẫn sử dụng (tour từng bước)", hay:"huong dan tutorial tour cach dung "+TOUR.list().map(function(t){ return t.t; }).join(" "),
  run:function(){ try{ QS.close(); }catch(_){} setTimeout(function(){ TOUR.open(); },120); } }); }catch(_){}
})();
