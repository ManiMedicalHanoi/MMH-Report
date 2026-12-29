/* Dữ liệu GIẢ + máy chủ giả có trạng thái (2 phòng ban) cho trang mới (trang/trang.js) — dùng trong t255.js và ảnh cập nhật. Đồng hồ thử: Thứ Ba 29/12/2026. */
const D = (m, d) => `202${m > 8 ? 6 : 7}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
let row = 10; const sub = (name, pic, d, st = 'To Do', o = {}) => ({ row: row++, subTask: name, name, pic, start: o.b || d, planned: d, revised: o.rv || '', status: st, progress: st === 'Completed' ? 1 : st === 'In Progress' ? (o.q || 50) / 100 : 0, result: o.r || '', vSrc: o.vSrc || '', vMeta: o.vMeta || null, wk: o.wk || '' });
const key = (name, type, pic, a, b, subs, o = {}) => ({ row: row++, keyTask: name, type, pic, start: a, planned: b, revised: '', status: o.st || 'In Progress', progress: 0, result: o.r || '', subs, fy: 'FY68', month: '202612' });
function make() {
  row = 10; const T = 'To Do', P = 'In Progress', X = 'Completed';
  const mkt = [
    key('20270115 Composite_Workshop_Dr. Demo A_Ha Noi', 'Marketing-Event', 'Thuong', D(12, 1), D(1, 15), [
      sub('Thiết kế ấn phẩm: Backdrop', 'Duc Anh', D(12, 29), P, { b: D(12, 22), q: 60 }), sub('Thiết kế ấn phẩm: Standee', 'Duc Anh', D(1, 4)), sub('Agenda_Design post_Before event', 'Minh Trang', D(12, 29)), sub('Remind đăng ký_Design post_Before event', 'Minh Trang', D(1, 8)), sub('Video trailer sự kiện', 'Minh Trang', D(12, 24), P, { b: D(12, 14), q: 40, r: 'Đã quay xong phần 1, https://drive.google.com/file/d/demo1' }), sub('Chuẩn bị đồ thực hành', 'Trang', D(1, 6)), sub('Chuẩn bị quà tặng, folder', 'Trang', D(12, 30)), sub('Đặt phòng hội thảo', 'Thuong', D(12, 15), X, { r: 'Đã ký hợp đồng phòng' }), sub('Tuyển sinh bác sĩ', 'Thuong', D(1, 10), P, { b: D(12, 20), q: 30, r: '18/40 bác sĩ đăng ký' }), sub('Khảo sát bác sĩ', 'Giang', D(1, 15)), sub('Kịch bản MC', 'Thuong', D(1, 7))]),
    key('20270122-24 Ophthalmic Products_Exhibition_Hội nghị Demo_Da Nang', 'Marketing-Event', 'Thuong', D(12, 10), D(1, 24), [sub('Thiết kế gian hàng', 'Duc Anh', D(12, 31), P, { b: D(12, 21), q: 50 }), sub('Danh sách khách mời', 'Trang', D(1, 12)), sub('Gửi đồ vào Đà Nẵng', 'Trang', D(1, 18)), sub('Slide giới thiệu dao phẫu thuật', 'Giang', D(1, 13))]),
    key('202612_Bài đăng fanpage MANI Dental', 'Marketing-Digital Marketing', 'Minh Trang', D(12, 1), D(12, 31), [sub('Bài đăng IPR-01EF', 'Minh Trang', D(12, 28), X, { r: 'Đã up bài ngày 28/12 đúng hạn' }), sub('Bài đăng JIZAI Q&A', 'Minh Trang', D(12, 30)), sub('Bài đăng chúc mừng năm mới', 'Minh Trang', D(12, 31)), sub('Recap_Photo_After event', 'Minh Trang', D(12, 23), T, { vSrc: 'E:9x2', vMeta: { s: 'eventpost' }, r: 'Status: (chưa có)' })]),
    key('202611_Bài đăng fanpage MANI Dental', 'Marketing-Digital Marketing', 'Minh Trang', D(11, 1), D(11, 30), [sub('Bài đăng DIA-BURS', 'Minh Trang', D(11, 12), X, { r: 'ok' }), sub('Bài đăng JIZAI Q&A', 'Minh Trang', D(11, 20), X, { r: 'ok' })], { st: X }),
    key('Catalogue nha khoa 2027 bản tiếng Việt', 'Marketing-Material', 'Giang', D(12, 1), D(1, 30), [sub('Rà soát thuật ngữ', 'Giang', D(12, 29), P, { b: D(12, 7), q: 70, r: 'Đã rà 40 trang' }), sub('Dàn trang catalogue', 'Duc Anh', D(1, 20)), sub('Duyệt bản in thử', 'Tuyen', D(1, 25))]),
    key('Đào tạo sản phẩm Composite cho Sales', 'Product-Training & Presentation', 'Giang', D(12, 20), D(1, 5), [sub('Soạn slide', 'Giang', D(12, 31), P, { q: 50 }), sub('Đào tạo tại văn phòng', 'Giang', D(1, 5))]),
    key('Báo cáo ngân sách Marketing quý 2', 'Management-Budgeting', 'Tuyen', D(12, 15), D(12, 30), []),
    key('Kế hoạch quà Tết khách hàng', 'Marketing-Merchandise', 'Trang', D(12, 10), D(1, 20), [sub('Chốt mẫu quà', 'Trang', D(12, 22)), sub('Đặt hàng quà Tết', 'Trang', D(12, 29), P, { q: 25 }), sub('Danh sách nhận quà', 'Tuyen', D(1, 6))]),
    key('Lịch công tác 012027', 'Trip', 'Thuong', D(1, 1), D(1, 31), [sub('Công tác Đà Nẵng', 'Thuong', D(1, 8), T, { b: D(1, 6), vSrc: 'trip', vMeta: { s: 'trip', r: 605 } })]),
    key('Nghỉ phép', 'Management-Organization', 'Duc Anh', D(1, 5), D(1, 5), [])
  ];
  const ords = (m, a, n, st) => Array.from({ length: n }, (_, i) => sub(['NPA ', 'NPB ', 'NPC ', 'NPD '][i % 4] + (a + i), i % 3 ? 'Dam Viet' : 'Hau', D(m, Math.min(28, 2 + i * 3)), st, { r: 'Đã xuất hàng' }));
  const bo = [
    key('202612_Theo dõi đơn hàng bán', 'Sales Support', 'Dam Viet', D(12, 1), D(12, 31), ords(12, 26120, 8, X).concat([sub('NPA 26131', 'Hau', D(12, 29)), sub('NPB 26132', 'Dam Viet', D(12, 29), P, { q: 50 })])),
    key('202611_Theo dõi đơn hàng bán', 'Sales Support', 'Dam Viet', D(11, 1), D(11, 30), ords(11, 26100, 9, X), { st: X }),
    key('202610_Theo dõi đơn hàng bán', 'Sales Support', 'Dam Viet', D(10, 1), D(10, 31), ords(10, 26080, 9, X), { st: X }),
    key('202612_Kiểm kê kho', 'Inventory', 'Hau', D(12, 1), D(12, 31), [sub('Kiểm kê tuần 1', 'Hau', D(12, 5), X, { r: 'ok' }), sub('Kiểm kê cuối tháng', 'Hau', D(12, 30)), sub('Đối chiếu lot sắp hết hạn', 'Dam Ha', D(12, 26))]),
    key('202611_Kiểm kê kho', 'Inventory', 'Hau', D(11, 1), D(11, 30), [sub('Kiểm kê tuần 1', 'Hau', D(11, 5), X, { r: 'ok' }), sub('Kiểm kê cuối tháng', 'Hau', D(11, 29), X, { r: 'ok' })], { st: X }),
    key('202612_Hồ sơ thầu NPP', 'Legal', 'Dam Viet', D(12, 1), D(12, 31), [sub('Nhà phân phối A, Bệnh viện Demo 1', 'Dam Viet', D(12, 30)), sub('Nhà phân phối B, Bệnh viện Demo 2', 'Dam Viet', D(12, 21), X, { r: 'Đã hoàn thành và gửi NPP' })]),
    key('Nhập khẩu lô hàng tháng 12', 'Logistics', 'Dam Ha', D(12, 10), D(12, 31), [sub('Kiểm tra thủ tục nhập khẩu', 'Dam Ha', D(12, 28), P, { b: D(12, 14), q: 60, r: 'Chờ C/O từ Mani' }), sub('Hàng về kho', 'Dam Ha', D(12, 31))]),
    key('Quyết toán thuế quý 4', 'Financial', 'Mai', D(12, 20), D(1, 20), [sub('Tờ khai thuế GTGT tháng 12', 'Mai', D(1, 18)), sub('Đối chiếu công nợ NPP', 'Mai', D(12, 29)), sub('Duyệt tờ khai', 'Hoa', D(1, 19))]),
    key('Rà soát quy trình nội bộ 2027', 'SOP, Workflow', 'Hoa', D(12, 15), D(1, 15), [sub('SOP kho và giao hàng', 'Dam Ha', D(1, 8)), sub('Góp ý quy trình sự kiện', 'Thuong', D(12, 30)), sub('Phê duyệt kế hoạch năm', 'Nguyen Ha', D(12, 30))]),
    key('Kế hoạch kinh doanh 2027', 'Planning', 'Nguyen Ha', D(12, 20), D(1, 10), [])
  ];
  const num = L => L.forEach((k, i) => { k.no = String(i + 1); k.subs.forEach((s, j) => { s.no = k.no + '.' + (j + 1); }); }); num(mkt); num(bo); return { marketing: mkt, backoffice: bo };
}
/* KPI giả: [mã, tên, đơn vị, cách cộng, trọng số, chỉ tiêu, thực hiện T9..T12] */
const KP = {
  'Minh Trang': [['C17-03', 'On-time Social Media Publishing Rate', '%', 'AVG', .25, .95, [.93, .96, .97, .98]], ['C17-04', 'Number of Digital Content Items', 'posts', 'SUM', .25, 40, [38, 43, 41, 30]], ['C17-01', 'Message rate, events', '%', 'AVG', .2, .0035, [.0031, .004, .0042, .0039]], ['C15-01', 'Event participants, Dental', 'Persons', 'SUM', .15, 45, [20, 52, 61, 34]], ['L3-02', 'Key Behavioural Indicator Score', 'Point', 'AVG', .15, 100, [100, 98, 100, 100]]],
  Thuong: [['F6-01', 'NPP Composite', 'USD', 'LAST', .3, [20, 41, 63, 84, 106, 128, 149, 171, 192, 214, 236, 258].map(x => x * 1e3), [18e3, 39e3, 66e3, 91e3]], ['C12-01', 'Events, Dental', 'Times', 'SUM', .3, 2, [1, 3, 2, 2]], ['C15-01', 'Event participants, Dental', 'Persons', 'SUM', .25, 45, [20, 52, 61, 34]], ['L3-01', 'Key Behavioural Indicator Score', 'Point', 'AVG', .15, 100, [100, 100, 97, 100]]],
  'Dam Viet': [['P2-04', 'Order processing', '%', 'AVG', .35, .95, [.97, .93, .98, .96]], ['P2-07', 'Tender documents', 'Point', 'AVG', .3, 100, [100, 96, 100, 92]], ['P2-03', 'Order confirmation', '%', 'AVG', .2, .95, [.9, .97, .99, .97]], ['L3-05', 'Key Behavioural Indicator Score', 'Point', 'AVG', .15, 100, [100, 100, 100, 99]]]
};
const PER = ['FY68', 'Q1', 'Q2', 'Q3', 'Q4', '202609', '202610', '202611', '202612', '202701', '202702', '202703', '202704', '202705', '202706', '202707', '202708'];
function kpi(who) {
  const rows = [], per = (t, a, w) => { const p = a == null ? null : a / t; return [t, a, w, p, p == null ? null : Math.min(1.3, p) * w]; };
  Object.entries(KP).forEach(([m, L]) => L.forEach(([code, name, unit, agg, w, tg, ac]) => { const T = i => Array.isArray(tg) ? tg[i] : tg, sum = (a, b, f) => { const x = []; for (let i = a; i < b; i++) if (f(i) != null) x.push(f(i)); return !x.length ? null : agg === 'LAST' ? x[x.length - 1] : agg === 'AVG' ? x.reduce((p, q) => p + q, 0) / x.length : x.reduce((p, q) => p + q, 0); }; rows.push({ member: m, code, name, unit, agg, group: '', v: PER.map((p, i) => { if (i >= 5) return per(T(i - 5), ac[i - 5] ?? null, w); const [a, b] = i ? [(i - 1) * 3, i * 3] : [0, 12], n = ac.length; return per(sum(a, agg === 'LAST' ? b : Math.min(b, Math.max(a + 1, i ? b : 12)), T), sum(a, Math.min(b, n), j => ac[j]), w); }) }); }));
  const mg = /^(Tuyen|Hoa|Nguyen Ha)$/.test(who); return { ok: true, me: who, scope: 'all', periods: PER, rows: rows.filter(r => mg || r.member === who), staff: {}, org: [], sync: [], total: true, at: '2026-12-29T08:00:00', v: '1.4' };
}
const SRC = u => /AKfycbzn/.test(u.pathname) ? 'marketing' : /AKfycbxWT/.test(u.pathname) ? 'backoffice' : '';
const MK = /marketing|product|sales & marketing/i, BO = p => /^(Hoa|Dam Ha|Dam Viet|Hau|Mai|Nguyen Ha)$/.test(p);
/* gắn vào trang SAU mock.install: lệnh công việc chạy ở đây, lệnh khác về mock.js */
async function serve(page, db, o = {}) {
  const LOG = [], RID = {}, T = { dl: [], apv: [] }; let v = 1; const J = x => JSON.parse(JSON.stringify(x));
  await page.route(/script\.google\.com/, async r => {
    const q = r.request(), u = new URL(q.url()), src = SRC(u), b = Object.fromEntries(u.searchParams); if (q.method() === 'POST') { const raw = q.postData() || ''; try { Object.assign(b, /^\s*\{/.test(raw) ? JSON.parse(raw) : JSON.parse(new URLSearchParams(raw).get('payload') || '{}')); if (!/^\s*\{/.test(raw)) b.action = b.action || new URLSearchParams(raw).get('action'); } catch (e) { } }
    const a = b.action || '', cb = u.searchParams.get('callback'), out = async j => { if (o.lag) await new Promise(z => setTimeout(z, o.lag)); return r.fulfill(cb ? { contentType: 'application/javascript', body: cb + '(' + JSON.stringify(j) + ');' } : { contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(j) }); };
    if (a === 'rhKpi') return out(kpi(o.pic || '')); if (/^rhAuth(Me|Renew)$/.test(a)) return out({ ok: true, hasPw: true, user: { email: 'x@mani.inc', local: 'x', pic: o.pic || '', level: o.level || 'pic', admin: false, perms: {} } });
    if (a === 'crmAssign') { const op = b.op; LOG.push([a, op, b]); return out({ ok: true, me: {}, people: [], mine: o.gvMine || [], byMe: o.gvBy || [] }); }
    if (a === 'rhSessions') return out({ ok: true, sessions: o.sess || [] }); if (a === 'evList') return out({ ok: true, events: o.ev || [] });
    if (!src || !db[src]) return r.fallback(); const L = db[src], who = b.actor || b.pic || '', find = no => { for (const k of L) { if (k.no === String(no)) return [k, k]; const s = k.subs.find(x => x.no === String(no)); if (s) return [s, k]; } return []; }, full = () => ({ ok: true, source: src, picList: require('./roster.json'), keyTasks: J(L), monthly: [], activityLog: [], v: src + v });
    if (o.down && /^(add|update)/.test(a)) return r.abort();
    if (a === 'boot' || a === 'weekly') return out(full()); if (a === 'version') return out({ ok: true, v: src + v }); if (a === 'myTasks') return out({ ok: true, tasks: [] }); if (a === 'roster') return out({ ok: true, picList: require('./roster.json') });
    if (a === 'crossTasks') { const isB = src === 'marketing'; return out({ ok: true, source: src, v: 'x' + v, keyTasks: J(L).map(k => ({ ...k, subs: k.subs.filter(s => BO(s.pic) === isB) })).filter(k => k.subs.length || (BO(k.pic) === isB && !L.find(x => x.no === k.no).subs.length)) }); }
    if (b.rid && RID[b.rid]) return out(RID[b.rid]); const done = j => { if (b.rid) RID[b.rid] = j; v++; return out(j); };
    if (a === 'addKey') { const k = key(b.keyTask, b.type, b.pic, b.start, b.planned, [], { st: b.status, r: b.result }); k.wk = b.wk || ''; k.no = String(Math.max(...L.map(x => +x.no)) + 1); L.push(k); LOG.push([a, src, b]); return done({ ok: true, no: k.no, row: k.row, task: {} }); }
    if (a === 'addSub') { const k = L.find(x => x.no === String(b.keyNo || b.parentNo)); LOG.push([a, src, b]); if (!k) return out({ ok: false, error: 'Không tìm thấy Key Task' }); const s = sub(b.name, b.pic, b.planned, b.status, { b: b.start, r: b.result, wk: b.wk }); s.no = k.no + '.' + (k.subs.length + 1); k.subs.push(s); return done({ ok: true, no: s.no, row: s.row, task: {} }); }
    if (/^update(Sub|Key|Result|Progress|Status)$/.test(a)) { const [s, k] = find(b.no); LOG.push([a, src, b]); if (!s) return out({ ok: false, error: 'Không tìm thấy task ' + b.no }); if (b.expect && (s.subTask || s.keyTask) !== b.expect && s.keyTask !== b.expect) return out({ ok: false, error: 'Tên không khớp: ' + b.expect }); ['status', 'start', 'revised', 'planned', 'result', 'pic', 'type', 'wk'].forEach(f => { if (b[f] !== undefined) s[f] = b[f]; }); if (b.progress !== undefined && b.progress !== '') s.progress = +b.progress / 100; if (b.name) s.name = s.subTask = b.name; if (b.keyTask) s.keyTask = b.keyTask; return done({ ok: true, no: b.no }); }
    if (a === 'weeklyReport') { LOG.push([a, src, b]); return out(o.rep ? o.rep(b) : { ok: true, message: 'Đã gửi báo cáo tuần tới nhóm' }); }
    if (a === 'tkfBoard') { const S = x => x.src === src; return out({ ok: true, src, me: who, dueOn: o.dueOn !== false, approver: 'Giang', dl: { mine: T.dl.filter(S).filter(x => x.by === who), todo: T.dl.filter(S).filter(x => x.status === 'Pending' && x.approver === who).concat(who === 'Tuyen' && src === 'marketing' && o.todo ? o.todo : []), pend: T.dl.filter(S).filter(x => x.status === 'Pending') }, apv: { mine: T.apv.filter(S), todo: [], last: T.apv.filter(S) } }); }
    if (a === 'tkfDlReq') { const [s, k] = find(b.no); LOG.push([a, src, b]); const x = { id: 'DL' + (T.dl.length + 1), src, at: '2026-12-29T09:00:00', no: b.no, task: s.subTask || s.keyTask, key: k.keyTask, by: who, pic: s.pic, oldDue: s.planned, newDue: b.newDue, reason: b.reason, approver: BO(who) ? 'Hoa' : 'Tuyen', status: 'Pending' }; T.dl.push(x); return done({ ok: true, pending: true, id: x.id, approver: x.approver }); }
    return r.fallback();
  });
  return { LOG, T, db };
}
module.exports = { make, serve, D, kpi };
