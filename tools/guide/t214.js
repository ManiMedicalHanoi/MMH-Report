/* Kiểm thử v21.4 — Key task mình TẠO / GIAO cho người khác không biến mất khỏi Cập nhật công việc (lỗi Giám đốc báo 02/12/2026).
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t214.js */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
const http=require('http'), root=path.resolve(__dirname,'../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const PORT=8815;
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(PORT);
const MG=[
 {no:'11',row:100,keyTask:'Kiểm tra tình trạng đăng ký giấy tờ cho các mã chỉ khâu bổ sung',pic:'Dam Ha',status:'To Do',type:'Management',start:'2026-12-02',planned:'2026-12-31',subs:[
   {no:'11.2',row:102,subTask:'Gửi mẫu và nhận phản hồi về chỉ khâu Nylon 11-0 cho Dr. Chau',pic:'Giang',status:'To Do',start:'2026-12-02',planned:'2026-12-31'}]},
 {no:'13',row:120,keyTask:'Việc người khác (không liên quan)',pic:'Hoa',status:'To Do',type:'Management',start:'2026-12-02',planned:'2026-12-05',subs:[
   {no:'13.1',row:121,subTask:'Sub của Hoa',pic:'Hoa',status:'To Do',start:'2026-12-02',planned:'2026-12-05'}]},
 {no:'14',row:130,keyTask:'Việc của Giám đốc',pic:'Nguyen Ha',status:'To Do',type:'Management',start:'2026-12-01',planned:'2026-12-03',subs:[
   {no:'14.1',row:131,subTask:'Sub của Giám đốc',pic:'Nguyen Ha',status:'To Do',start:'2026-12-01',planned:'2026-12-03'}]}];
let ok=true; const fail=m=>{ ok=false; console.log('  FAIL:',m); }, pass=m=>console.log('  ok —',m);
(async()=>{
  const b=await chromium.launch();
  const ctx=await b.newContext({viewport:{width:1440,height:900},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Nguyen Ha'); localStorage.setItem('mmh_src','management'); localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.nt.ha',exp:Date.now()+90*864e5,user:{email:'nt.ha@manimedicalhanoi.com',local:'nt.ha',pic:'Nguyen Ha',level:'director',admin:false}})); });
  await p.clock.setFixedTime(new Date('2026-12-02T09:00:00+07:00'));
  await M.install(p,{noChecks:true,mgmt:MG});
  await p.goto('http://127.0.0.1:'+PORT+'/index.html');
  await p.evaluate(()=>{ if(window.UPD) UPD.active=function(){ return []; }; if(window.ASG) ASG.unseen=function(){ return []; }; });
  await p.waitForFunction(()=>window.S&&S.user&&S.user.pic==='Nguyen Ha'&&document.getElementById('app').style.display==='block',null,{timeout:20000});
  await p.waitForTimeout(3500);
  await p.evaluate(()=>{ try{ closeModal(); }catch(_){} switchTab('detail'); S.detailPics=[S.user.pic]; S.detailTimeMode='week'; v10DefaultTime(); renderDetail(); });
  await p.waitForTimeout(800);
  const vis=()=>p.evaluate(()=>({ k11:!!document.querySelector('#sub-11\\.2')||[...document.querySelectorAll('#detail-list *')].some(e=>/Kiểm tra tình trạng đăng ký/.test(e.textContent)&&e.children.length===0),
    s112:!!document.getElementById('sub-11.2'), k13:[...document.querySelectorAll('#detail-list *')].some(e=>/Việc người khác/.test(e.textContent)&&e.children.length===0), pics:S.detailPics, src:S.source }));
  let r=await vis();
  console.log('  trước khi đánh dấu:', JSON.stringify(r));
  !r.k11?pass('(tái hiện lỗi) Key task giao người khác bị lọc mất khi chưa có dấu "do mình tạo"'):console.log('  (Key 11 đã hiện sẵn)');
  /* Giám đốc vừa tạo key + thêm sub (apiPost addKey / addSub ⇒ bộ nhớ "do mình tạo") */
  await p.evaluate(()=>{ V214.mark('Kiểm tra tình trạng đăng ký giấy tờ cho các mã chỉ khâu bổ sung'); V214.index(); renderDetail(); });
  await p.waitForTimeout(600);
  r=await vis();
  r.k11?pass('Key task do mình tạo vẫn hiện (giao Dam Ha / Giang)'):fail('Key task do mình tạo vẫn bị ẩn '+JSON.stringify(r));
  r.s112?pass('hiện cả sub-task 11.2 của Giang'):fail('không thấy sub 11.2');
  !r.k13?pass('việc không liên quan của người khác vẫn ẩn'):fail('lộ việc không liên quan');
  /* qua ActivityLog (máy khác, không có bộ nhớ) */
  await p.evaluate(()=>{ localStorage.removeItem('mmh_mine_management_nguyen ha'); S.activityLog=(S.activityLog||[]).concat([{ts:'2026-12-02T08:10:00Z',pic:'Nguyen Ha',type:'add',detail:'thêm sub-task',keyTask:'Kiểm tra tình trạng đăng ký giấy tờ cho các mã chỉ khâu bổ sung',subNo:'11.2'}]); V214.index(); renderDetail(); });
  await p.waitForTimeout(600); r=await vis();
  r.k11&&r.s112?pass('máy khác: nhận ra qua nhật ký (ActivityLog) ⇒ vẫn hiện'):fail('ActivityLog không giữ được key '+JSON.stringify(r));
  /* lưu kết quả sub ⇒ vẽ lại ⇒ vẫn còn */
  await p.evaluate(()=>{ try{ v10SaveFields('11.2',{result:'Đã gửi mẫu'}); }catch(e){} }); await p.waitForTimeout(1500);
  await p.evaluate(()=>renderDetail()); r=await vis();
  r.k11?pass('điền kết quả sub-task xong Key task vẫn còn'):fail('điền kết quả xong Key task mất');
  errs.length?fail('lỗi JS '+errs.join(' | ')):pass('không lỗi JS');
  await b.close(); srv.close();
  console.log(ok?'\nTẤT CẢ ĐẠT':'\nCÓ LỖI'); process.exit(ok?0:1);
})().catch(e=>{ console.error(e); process.exit(1); });
