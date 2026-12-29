/* v22.0 — máy tính không có nút "Bộ lọc" to; key task chưa có sub-task không lặp dòng.  Chạy: NODE_PATH=$(npm root -g) node tools/guide/t220.js [--shots] */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs');
const root=path.join(__dirname,'..','..'), M=require(root+'/tools/guide/mock.js'), DATA=require(root+'/tools/guide/rv_data.js').concat([
 {no:'30',row:300,keyTask:'Follow-up công tác Nhật Bản 11/2026',pic:'Giang',status:'In Progress',type:'Internal',start:'2026-12-01',planned:'2026-12-05',progress:30,subs:[]},
 {no:'31',row:310,keyTask:'Internal meeting',pic:'Giang',status:'In Progress',type:'Internal',start:'2026-10-01',planned:'2026-10-28',progress:25,subs:[
   {no:'31.1',row:311,subTask:'Họp tháng 10',pic:'Duc Anh',status:'Completed',start:'2026-10-20',planned:'2026-10-20',progress:100},
   {no:'31.2',row:312,subTask:'Họp tháng 12',pic:'Trang',status:'In Progress',start:'2026-12-08',planned:'2026-12-10',progress:20}]},
 {no:'32',row:320,keyTask:'Bảng giá Q4',pic:'Thuong',status:'In Progress',type:'Plan',start:'2026-11-01',planned:'2026-12-20',subs:[
   {no:'32.1',row:321,subTask:'Rà giá đối thủ tháng 11',pic:'Giang',status:'In Progress',start:'2026-11-10',planned:'2026-11-20',progress:50}]},
 {no:'33',row:330,keyTask:'202607_Meeting',pic:'Giang',status:'In Progress',type:'Internal',start:'2026-07-01',planned:'2026-07-28',progress:25,subs:[
   {no:'33.1',row:331,subTask:'Họp tháng 7',pic:'Giang',status:'Completed',start:'2026-07-20',planned:'2026-07-20',progress:100},
   {no:'33.2',row:332,subTask:'Họp tháng 7 b',pic:'Duc Anh',status:'Completed',start:'2026-07-21',planned:'2026-07-21',progress:100}]}]);
const http=require('http'), PORT=8863, SHOTS=process.argv.includes('--shots');
const T={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end();} else {r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(d);} }); }).listen(PORT);
let fail=0; const ok=(c,m)=>{ console.log((c?'✓ ':'✗ ')+m); if(!c) fail++; };
(async()=>{ const b=await chromium.launch(); const errs=[];
 for(const mob of [0,1]){
  const ctx=await b.newContext(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}:{viewport:{width:1440,height:900},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}); const p=await ctx.newPage();
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Giang'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1'); localStorage.setItem('mmh_v215_fo','1');
   localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.mmh.product',exp:Date.now()+90*864e5,user:{email:'mmh.product@x.com',local:'mmh.product',pic:'Giang',level:'lead',admin:true}})); });
  await p.clock.setFixedTime(new Date('2026-12-03T09:00:00+07:00')); await M.install(p,{noChecks:true,mkt:DATA});
  await p.goto('http://127.0.0.1:'+PORT+'/index.html'); await p.evaluate(()=>{ if(window.UPD) UPD.active=()=>[]; if(window.ASG) ASG.unseen=()=>[]; });
  await p.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block',null,{timeout:20000}); await p.waitForTimeout(3000);
  await p.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast{display:none!important}'});
  const tag=mob?'[điện thoại] ':'[máy tính] ';
  const self=await p.evaluate(()=>{ const k=(S.keyTasks||[]).find(x=>x.selfTask && x.pic==='Giang'); if(!k) return null; S.detailOpen[k.no]=true; switchTab('detail'); return k.no; });
  await p.waitForTimeout(900);
  ok(!!self, tag+'có key task chưa có sub-task trong dữ liệu ('+self+')');
  let r=await p.evaluate(no=>{ const pn=document.querySelector('.kt-panel[data-kno="'+no+'"]'); const f=document.getElementById('v215-flt');
    return {pn:!!pn, rows:pn?pn.querySelectorAll('.sub-row').length:-1, chip:pn?pn.querySelectorAll('.key-self-chip').length:-1, self:pn?(pn.classList.contains('v221-self')?1:0):-1,
      btn:pn?[...pn.querySelectorAll('.kt-head .v221-ka button')].map(b=>b.textContent.trim()).join('|'):'', bodyVis:pn?!!pn.querySelector('.kt-body').offsetHeight:true, flt:!!(f&&f.offsetParent), fltH:f&&f.offsetParent?f.getBoundingClientRect().height:0}; }, self);
  ok(r.pn && r.rows===0 && r.chip===0 && r.self===1, tag+'key task chưa có sub: không còn dòng lặp "KẾT QUẢ CHUNG"');
  ok(/Hoàn thành/.test(r.btn) && /Cập nhật/.test(r.btn) && /Sub-task/.test(r.btn) && !r.bodyVis, tag+'key chưa có sub = 1 dòng, nút trên dòng key: '+r.btn);
  ok(!r.flt, tag+(mob?'điện thoại dùng thanh lọc nổi (v21.7), không có nút Bộ lọc riêng':'máy tính không còn nút Bộ lọc to'));
  if(r.btn){ await p.click('.kt-panel[data-kno="'+self+'"] .v221-ka button:nth-child(2)'); await p.waitForTimeout(500);
    ok(await p.evaluate(()=>!!document.querySelector('.modal-box')), tag+'bấm nút ⇒ mở hộp cập nhật'); await p.evaluate(()=>closeModal()); }
  r=await p.evaluate(()=>{ const k=(S.keyTasks||[]).find(x=>!x.selfTask && (x.subs||[]).length); if(!k) return null; S.detailOpen[k.no]=true; renderDetail(); const pn=document.querySelector('.kt-panel[data-kno="'+k.no+'"]'); return pn?pn.querySelectorAll('.sub-row').length:-1; });
  ok(r===null || r>0, tag+'key task có sub vẫn hiện dòng sub ('+r+')');
  /* Key task quá hạn của Owner: có trong nút Quá hạn + bảng (khớp email 7:00) */
  r=await p.evaluate(()=>{ const b=document.getElementById('v211-od'); return {n:b?+b.querySelector('.n').textContent:0, k:V220.odKeys(['Giang']).map(k=>k.no)}; });
  ok(r.k.indexOf('31')>=0 && r.n>=2, tag+'nút Quá hạn đếm cả Key task quá hạn của Owner ('+r.n+')');
  await p.evaluate(()=>V211.open()); await p.waitForTimeout(900);
  r=await p.evaluate(()=>{ const row=document.querySelector('#od-modal .od-row[data-tno="31"]'); const s=document.querySelector('#od-modal .od-row[data-tno="32.1"]');
    return {row:!!row, txt:row?row.textContent:'', ext:!!(row&&row.querySelector('.od-ext input')), xem:!!(row&&[...row.querySelectorAll('button')].some(b=>/Xem sub-task/.test(b.textContent))), done:!!(row&&row.querySelector('.od-done')), sub:!!s}; });
  ok(r.row && /Internal meeting \(Key task\)/.test(r.txt) && /1\/2/.test(r.txt), tag+'bảng Việc quá hạn có dòng Key task (sub-task xong 1/2)');
  ok(r.ext && r.xem && !r.done, tag+'dòng Key task: Gia hạn + Xem sub-task, không Hoàn thành thay người khác (sub-task còn mở là của Trang)');
  ok(await p.evaluate(()=>!document.querySelector('#od-modal .od-row[data-tno="33"]') && V220.odKeys(['Giang']).every(k=>k.no!=='33')), tag+'Key task đã xong hết sub-task không bị báo quá hạn');
  ok(r.sub, tag+'bảng vẫn có sub-task quá hạn của tháng trước');
  const posts=[]; p.on('request',q=>{ if(q.method()==='POST' && /script\.google\.com/.test(q.url())) posts.push(q.postData()||''); });
  const dbg=await p.evaluate(()=>{ const i=document.querySelector('#od-modal .od-row[data-tno="31"] .od-ext input'); i.value='2026-12-15'; let e=null; window.__posts=[]; var _ap=window.apiPost; window.apiPost=function(b){ window.__posts.push(JSON.stringify(b)); return _ap.apply(this,arguments); }; try{ if(window.V210) V210.board={}; c10OdExtend('31','2026-12-15'); }catch(x){ e=x.message; } return [e, V220.keyOf('31')&&V220.keyOf('31').revised]; });
  await p.waitForTimeout(1500);
  r=await p.evaluate(()=>({rv:S.keyTasks.find(k=>k.no==='31').revised})); posts.push(...await p.evaluate(()=>window.__posts));
  ok(r.rv==='2026-12-15' && posts.some(x=>/updateSub/.test(decodeURIComponent(x)) && /2026-12-15/.test(decodeURIComponent(x))), tag+'Gia hạn Key task ⇒ gửi updateSub hạn mới');
  await p.evaluate(()=>{ try{closeModal();}catch(_){} });
  /* Cập nhật công việc (tuần này): sub-task quá hạn tháng trước vẫn hiện */
  await p.evaluate(()=>{ switchTab('detail'); }); await p.waitForTimeout(800);
  ok(await p.evaluate(()=>!!document.getElementById('sub-32.1')), tag+'Cập nhật công việc (tuần này) vẫn hiện sub-task quá hạn tháng trước');
  /* Hoàn thành key chưa có sub: bấm 2 lần */
  await p.evaluate(()=>{ window.__posts=[]; var _ap=window.apiPost; window.apiPost=function(b){ window.__posts.push(JSON.stringify(b)); return _ap.apply(this,arguments); }; });
  await p.evaluate(()=>{ switchTab('detail'); S.detailOpen['30']=true; renderDetail(); }); await p.waitForTimeout(500);
  await p.click('.kt-panel[data-kno="30"] .v221-ka button.ok'); await p.waitForTimeout(200);
  r=await p.evaluate(()=>({st:S.keyTasks.find(k=>k.no==='30').status, arm:!!document.querySelector('.kt-panel[data-kno="30"] .v221-ka button.arm')}));
  ok(r.st!=='Completed' && r.arm, tag+'bấm Hoàn thành lần 1 ⇒ chỉ hỏi xác nhận');
  await p.click('.kt-panel[data-kno="30"] .v221-ka button.ok'); await p.waitForTimeout(800);
  r=await p.evaluate(()=>({st:S.keyTasks.find(k=>k.no==='30').status, posts:window.__posts}));
  ok(r.st==='Completed' && r.posts.some(x=>/updateSub/.test(x)&&/Completed/.test(x)), tag+'bấm lần 2 ⇒ Key task Completed, gửi updateSub');
  /* v22.2: Tài liệu tham chiếu có dải báo + nút về danh sách; Lịch tháng */
  await p.evaluate(()=>{ switchTab('detail'); if(!S.docTab) toggleDocTab(); }); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!!document.querySelector('.v222-docban') && !document.querySelector('#detail-list .kt-panel')), tag+'Tài liệu tham chiếu: có dải báo đang xem');
  await p.evaluate(()=>{ const b=document.querySelector('.v222-docban button'); b.click(); }); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!S.docTab && !!document.querySelector('#detail-list .kt-panel')), tag+'bấm Về danh sách công việc ⇒ hiện lại Key task');
  await p.evaluate(()=>{ toggleDocTab(); switchTab('calendar'); switchTab('detail'); }); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!S.docTab), tag+'rời trang ⇒ tự tắt Tài liệu tham chiếu');
  if(!mob){ await p.evaluate(()=>{ [...document.querySelectorAll('.v222-vw button')].find(b=>/Lịch tháng/.test(b.textContent)).click(); }); await p.waitForTimeout(600);
    ok(await p.evaluate(()=>S.tab==='calendar' && C10.view==='month'), tag+'Lịch tháng ⇒ Lịch làm việc dạng Tháng'); }
  if(SHOTS){ fs.mkdirSync(root+'/tools/guide/shots',{recursive:true}); await p.evaluate(no=>{ const e=document.querySelector('.kt-panel[data-kno="'+no+'"]'); if(e) e.scrollIntoView({block:'center'}); },self); await p.waitForTimeout(300); await p.screenshot({path:root+'/tools/guide/shots/t220_'+(mob?'m':'d')+'.png'}); }
  await ctx.close();
 }
 ok(errs.length===0,'không có lỗi trang '+(errs.length?JSON.stringify(errs.slice(0,3)):''));
 await b.close(); srv.close(); console.log(fail?'CÓ LỖI':'TẤT CẢ ĐẠT'); process.exit(fail?1:0);
})();
