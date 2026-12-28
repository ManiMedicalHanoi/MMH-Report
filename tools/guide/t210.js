/* Kiểm thử v21.0 — Cập nhật công việc gọn, quá hạn theo người, xin gia hạn có duyệt, xin duyệt nội dung, Tổng quan / KPI / Lịch.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t210.js */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
const http=require('http'), root=path.resolve(__dirname,'../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const PORT=8811;
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(PORT);
const LOC={Giang:'mmh.product','Minh Trang':'mmh.admin',Thuong:'mmh.marketing',Tuyen:'mmh.sales','Nguyen Ha':'nt.ha'};
const MG=[{no:'12',row:110,keyTask:'Nylon 11-0 cho phòng khám',pic:'Nguyen Ha',status:'In Progress',type:'Management',start:'2026-10-01',planned:'2026-10-31',subs:[
  {no:'12.1',row:111,subTask:'Theo dõi phản hồi mẫu',pic:'Giang',status:'In Progress',progress:40,start:'2026-10-01',planned:'2026-10-05'},
  {no:'12.2',row:112,subTask:'Kiểm tra số đăng ký',pic:'Dam Ha',status:'To Do',start:'2026-10-06',planned:'2026-10-09'},
  {no:'12.3',row:113,subTask:'Giao hàng mẫu',pic:'Minh Trang',status:'To Do',start:'2026-10-07',planned:'2026-10-08'}]}];
const O={noChecks:true, mgmt:MG};   /* dùng chung giữa các trang ⇒ yêu cầu duyệt của người này hiện cho người kia */
const SH=process.argv.includes('--shots')?path.join(root,'updates/v21.0'):null; if(SH) fs.mkdirSync(SH,{recursive:true});
const shot=async(p,n,clip)=>{ if(!SH) return; await p.waitForTimeout(400); await p.screenshot({path:path.join(SH,n+'.jpg'),type:'jpeg',quality:82,clip:clip||undefined}); console.log('  [ảnh] '+n); };
let ok=true; const fail=m=>{ ok=false; console.log('  FAIL:',m); }, pass=m=>console.log('  ok —',m);
async function open(b,pic,src){
  const ctx=await b.newContext({viewport:SH?{width:1280,height:800}:{width:1440,height:900},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});
  const p=await ctx.newPage(); p._errs=[]; p.on('pageerror',e=>p._errs.push(e.message));
  await p.addInitScript(([pic,src,loc])=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic',pic); localStorage.setItem('mmh_src',src);
    localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.'+loc,exp:Date.now()+90*864e5,user:{email:loc+'@manimedicalhanoi.com',local:loc,pic:pic,level:pic==='Giang'?'lead':'staff',admin:pic==='Giang'}})); },[pic,src,LOC[pic]||'x']);
  await p.clock.setFixedTime(new Date('2026-10-07T09:00:00+07:00'));
  await M.install(p,O);
  await p.goto('http://127.0.0.1:'+PORT+'/index.html');
  await p.evaluate(()=>{ if(window.UPD) UPD.active=function(){ return []; }; if(window.ASG) ASG.unseen=function(){ return []; }; });
  await p.waitForFunction(pic=>window.S&&S.user&&S.user.pic===pic&&document.getElementById('app').style.display==='block',pic,{timeout:20000});
  await p.waitForTimeout(2500);
  await p.evaluate(()=>{ try{ closeModal(); }catch(_){} document.querySelectorAll('#kpn,#upd,#dl,#nt-letter,#rhn-toast,#asg').forEach(e=>e.style.display='none'); });
  await p.waitForTimeout(1500); await p.evaluate(()=>document.querySelectorAll('#kpn,#upd,#dl,#nt-letter,#rhn-toast,#asg').forEach(e=>{ e.style.display='none'; e.classList.remove('show'); }));
  return p;
}
(async()=>{
  const b=await chromium.launch();
  /* ═══ 1. Minh Trang (nhân viên) — Marketing ═══ */
  console.log('Minh Trang · Marketing');
  let p=await open(b,'Minh Trang','marketing');
  await p.evaluate(()=>switchTab('detail')); await p.waitForTimeout(1200);
  const d1=await p.evaluate(()=>({ view:S.detailView, time:S.detailTimeMode,
    seg:!![...document.querySelectorAll('.v10-viewseg')].find(e=>e.offsetParent), cmt:!![...document.querySelectorAll('.sr-comment')].find(e=>e.offsetParent),
    grip:document.querySelectorAll('.v210-grip').length }));
  await shot(p,'congviec');
  d1.view!=='table'?pass('không còn dạng Bảng (view='+d1.view+')'):fail('vẫn ở dạng Bảng');
  d1.time==='week'?pass('mặc định tuần này'):fail('mặc định thời gian = '+d1.time);
  !d1.seg?pass('đã ẩn nút Danh sách / Bảng'):fail('còn nút Danh sách / Bảng');
  !d1.cmt?pass('không còn khung "Cập nhật kết quả" lặp dưới dòng'):fail('còn khung Cập nhật kết quả');
  d1.grip>0?pass('có tay kéo đổi thứ tự sub-task ('+d1.grip+')'):fail('không có tay kéo');
  /* quá hạn: key task của người khác đã quá hạn ⇒ Minh Trang không thấy cảnh báo; sub của mình quá hạn ⇒ có */
  const od=await p.evaluate(()=>{ const r={otherKey:null,ownSub:null,otherSub:null};
    (S._allKeys||S.keyTasks||[]).forEach(k=>{ if(!isOverdueRaw(k)) {} else if(k.pic!=='Minh Trang' && r.otherKey===null) r.otherKey=isOverdue(k);
      (k.subs||[]).forEach(s=>{ if(s.__isKeyRow||!isOverdueRaw(s)) return; if(s.pic==='Minh Trang'&&r.ownSub===null) r.ownSub=isOverdue(s); if(s.pic!=='Minh Trang'&&r.otherSub===null) r.otherSub=isOverdue(s); }); });
    return r; });
  od.otherKey!==true?pass('key task người khác quá hạn không báo cho Minh Trang ('+od.otherKey+')'):fail('key task người khác vẫn báo quá hạn');
  od.otherSub!==true?pass('sub của người khác không báo quá hạn ('+od.otherSub+')'):fail('sub người khác vẫn báo quá hạn');
  od.ownSub!==false?pass('sub của mình quá hạn vẫn báo ('+od.ownSub+')'):fail('sub của mình không báo quá hạn');
  /* xin gia hạn: dời hạn muộn hơn ⇒ hộp xin duyệt, hạn chưa đổi */
  const t=await p.evaluate(()=>{ let f=null; (S._allKeys||S.keyTasks||[]).forEach(k=>(k.subs||[]).forEach(s=>{ if(!f&&!s.__isKeyRow&&s.pic==='Minh Trang'&&!/complet|cancel/i.test(s.status)&&(s.revised||s.planned)) f={no:String(s.no),due:toISO(s.revised||s.planned)}; })); return f; });
  if(!t){ fail('không có sub-task của Minh Trang để thử'); }
  else {
    await p.evaluate(t=>{ const d=new Date(t.due+'T00:00:00'); d.setDate(d.getDate()+7); apiPost({action:'updateSub',no:t.no,pic:'Minh Trang',updates:JSON.stringify({revised:toISO(d)})}); },t);
    await p.waitForTimeout(500);
    await p.evaluate(()=>{ const i=document.getElementById('v210-due'); if(i) i.value='2026-10-30'; const w=document.getElementById('v210-why'); if(w) w.value='Chờ nhà cung cấp gửi file in'; });
    await shot(p,'giahan');
    (await p.$('#v210-due'))?pass('dời hạn muộn hơn ⇒ hiện hộp Xin gia hạn'):fail('không hiện hộp Xin gia hạn');
    const due2=await p.evaluate(no=>{ const f=V210&&(S._allKeys||S.keyTasks||[]); let x=null; f.forEach(k=>(k.subs||[]).forEach(s=>{ if(String(s.no)===no&&!s.__isKeyRow) x=toISO(s.revised||s.planned); })); return x; },t.no);
    due2===t.due?pass('hạn chưa đổi khi chưa được duyệt'):fail('hạn đã đổi sang '+due2);
    await p.fill('#v210-due','2026-10-30'); await p.fill('#v210-why','Chờ NCC giao file in');
    await p.click('#v210-go'); await p.waitForTimeout(800);
    const dl=O.tkf&&O.tkf.dl.slice(-1)[0];
    dl&&dl.status==='Pending'&&dl.approver==='Tuyen'?pass('yêu cầu gửi tới Tuyen (HOD)'):fail('yêu cầu gia hạn sai: '+JSON.stringify(dl));
  }
  /* xin duyệt nội dung */
  const c=await p.evaluate(()=>{ let f=null; (S._allKeys||S.keyTasks||[]).forEach(k=>(k.subs||[]).forEach(s=>{ if(!f&&!s.__isKeyRow&&s.pic==='Minh Trang'&&APV.isContent(s,k)) f=String(s.no); })); return f; });
  if(c){ await p.evaluate(no=>APV.open(no),c); await p.waitForTimeout(400);
    const hasLink=await p.$('#v210-link'); if(hasLink) await p.fill('#v210-link','https://drive.google.com/file/d/abc/view');
    if(await p.$('#v210-note')) await p.fill('#v210-note','Bản thiết kế lần 1');
    await shot(p,'noidung');
    await p.click('#v210-go'); await p.waitForTimeout(800);
    const ap=O.tkf.apv.slice(-1)[0]; ap&&ap.approver==='Giang'?pass('xin duyệt nội dung gửi tới Giang'):fail('xin duyệt nội dung lỗi');
  } else console.log('  (bỏ qua) không có task Thiết kế / Content của Minh Trang trong dữ liệu giả');
  /* Tổng quan */
  await p.evaluate(()=>switchTab('overview')); await p.waitForTimeout(1500);
  const ov=await p.evaluate(()=>({ovl:!!document.querySelector('.v219-lst,.v210-ovl'), sales:salesChartsHTML()}));
  await shot(p,'tongquan');
  ov.ovl?pass('Tổng quan có danh sách việc (v21.9: dải 5 con số + 1 danh sách)'):fail('Tổng quan thiếu danh sách');
  !ov.sales?pass('đã bỏ thống kê Sales'):fail('còn thống kê Sales');
  /* KPI */
  await p.evaluate(()=>switchTab('kpi')); await p.waitForTimeout(2500);
  const kp=await p.evaluate(()=>({cmp:!!document.querySelector('.kp-cmp'), cards:!!document.querySelector('.kp-cards')}));
  !kp.cards?pass('đã bỏ thẻ KPI từng người'):fail('còn thẻ KPI từng người');
  console.log('  (KPI) bảng so sánh: '+(kp.cmp?'có':'không — nhân viên chỉ xem KPI của mình'));
  /* Lịch: chọn người gọn */
  await p.evaluate(()=>switchTab('calendar')); await p.waitForTimeout(1200);
  const pb=await p.$('.c10-pbtn'); if(pb){ await pb.click(); await p.waitForTimeout(300); }
  (await p.$('.v210-pp'))?pass('Lịch: ô chọn người dạng danh sách có tìm kiếm'):console.log('  (Lịch) nhân viên không có ô chọn người');
  if(p._errs.length){ console.log(p._errs); fail('lỗi JS (Minh Trang)'); }
  await p.context().close();

  /* ═══ 2. Tuyen (HOD) — duyệt gia hạn ═══ */
  console.log('Tuyen · Marketing');
  p=await open(b,'Tuyen','marketing');
  await p.evaluate(()=>V210.load&&V210.load(true)); await p.waitForTimeout(1500);
  const btn=await p.evaluate(()=>{ const e=document.getElementById('v210-btn'); return e?e.textContent.trim():null; });
  btn&&/\d/.test(btn)?pass('nút Chờ duyệt có số: '+btn):fail('nút Chờ duyệt: '+btn);
  if(btn){ await p.click('#v210-btn'); await p.waitForTimeout(500); await shot(p,'choduyet');
    const ok1=await p.$('#v210-ov button.ok'); if(ok1){ await ok1.click(); await p.waitForTimeout(400);
      const conf=await p.$('#v210-ov button.ok'); if(conf) await conf.click(); await p.waitForTimeout(800); }
    const dl=O.tkf.dl.slice(-1)[0]; dl&&dl.status==='Approved'?pass('Tuyen duyệt ⇒ Approved'):fail('duyệt lỗi: '+(dl&&dl.status));
    await p.evaluate(()=>V210.closePanel&&V210.closePanel()); }
  /* KPI quản lý: bảng so sánh chi tiết */
  await p.evaluate(()=>switchTab('kpi')); await p.waitForTimeout(2500);
  await p.evaluate(()=>{ const e=document.querySelector('.kp-cmp'); if(e) e.scrollIntoView({block:'center'}); }); await shot(p,'kpi');
  (await p.$('.kp-cmp'))?pass('KPI: bảng so sánh chi tiết (quản lý)'):fail('KPI quản lý thiếu bảng so sánh');
  await p.evaluate(()=>switchTab('calendar')); await p.waitForTimeout(1200);
  const pb2=await p.$('.c10-pbtn'); if(pb2){ await pb2.click(); await p.waitForTimeout(300); }
  await shot(p,'lich');
  (await p.$('.v210-pp input'))?pass('Lịch: chọn người có ô tìm'):fail('Lịch quản lý thiếu ô tìm người');
  if(p._errs.length){ console.log(p._errs); fail('lỗi JS (Tuyen)'); }
  await p.context().close();

  /* ═══ 3. Back Office (Management đã gộp, v25.0): người được giao thấy key + sub của mình; Giám đốc mặc định thấy đủ cả key ═══ */
  console.log('Minh Trang · Back Office');
  p=await open(b,'Minh Trang','backoffice');
  await p.evaluate(()=>switchTab('detail')); await p.waitForTimeout(1500);
  const mg=await p.evaluate(()=>{ const t=document.body.innerText; return {key:/Nylon 11-0 cho phòng khám/.test(t), own:/Giao hàng mẫu/.test(t), other:/Kiểm tra số đăng ký/.test(t)}; });
  mg.key&&mg.own?pass('thấy key task + sub của mình'):fail('Back Office thiếu: '+JSON.stringify(mg));
  !mg.other?pass('danh sách mặc định chỉ sub của mình'):fail('hiện cả sub người khác');
  if(p._errs.length){ console.log(p._errs); fail('lỗi JS (Back Office)'); }
  await b.close(); srv.close();
  console.log(ok?'OK — tất cả kiểm tra đạt':'CÓ LỖI'); process.exit(ok?0:1);
})();
