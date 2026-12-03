/* v21.9 — Tổng quan: thanh thời gian 1 dòng + dải 5 con số; Lịch: dấu + từng ngày, ＋ nổi thêm việc vào ngày đang xem.  Chạy: NODE_PATH=$(npm root -g) node tools/guide/t219.js */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs');
const root=path.join(__dirname,'..','..'), M=require(root+'/tools/guide/mock.js'), DATA=require(root+'/tools/guide/rv_data.js');
const http=require('http'), PORT=8862;
const T={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end();} else {r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(d);} }); }).listen(PORT);
let fail=0; const ok=(c,m)=>{ console.log((c?'✓ ':'✗ ')+m); if(!c) fail++; };
(async()=>{ const b=await chromium.launch(); const errs=[];
 for(const mob of [1,0]){
  const ctx=await b.newContext(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}:{viewport:{width:1440,height:900},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}); const p=await ctx.newPage();
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Giang'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1');
   localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.mmh.product',exp:Date.now()+90*864e5,user:{email:'mmh.product@x.com',local:'mmh.product',pic:'Giang',level:'lead',admin:true}})); });
  await p.clock.setFixedTime(new Date('2026-12-09T09:00:00+07:00')); await M.install(p,{noChecks:true,mkt:DATA});
  await p.goto('http://127.0.0.1:'+PORT+'/index.html'); await p.evaluate(()=>{ if(window.UPD) UPD.active=()=>[]; if(window.ASG) ASG.unseen=()=>[]; });
  await p.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block',null,{timeout:20000}); await p.waitForTimeout(3000);
  await p.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast{display:none!important}'});
  await p.evaluate(()=>{ try{closeModal();}catch(_){} switchTab('overview'); }); await p.waitForTimeout(800);
  const tag=mob?'[điện thoại] ':'[máy tính] ';
  let r=await p.evaluate(()=>{ const c=[...document.querySelectorAll('.v219-c')]; return {n:c.length, vis:c.every(x=>{const b=x.getBoundingClientRect();return b.width>40&&b.right<=innerWidth;}), on:(document.querySelector('.v219-c.on')||{}).dataset, over:+document.querySelector('.v219-c.over b').textContent, lst:document.querySelectorAll('.v219-li').length, tf:document.querySelectorAll('#tab-overview .tf-range').length}; });
  ok(r.n===5 && r.vis, tag+'5 con số đều thấy đủ'); ok(r.over>0 && r.on.k==='over', tag+'có việc quá hạn ⇒ mặc định chọn Quá hạn ('+r.over+')'); ok(r.lst===r.over, tag+'danh sách = số quá hạn'); ok(r.tf===0, tag+'không có ô Từ/Đến khi xem tuần');
  await p.click('.v219-c.total'); await p.waitForTimeout(300);
  r=await p.evaluate(()=>({tot:+document.querySelector('.v219-c.total b').textContent, lst:document.querySelectorAll('.v219-li').length, on:document.querySelector('.v219-c.on').dataset.k}));
  ok(r.on==='total' && r.lst===Math.min(r.tot,30), tag+'bấm Tổng việc ⇒ danh sách đổi ('+r.lst+')');
  await p.selectOption('.v219-md','range'); await p.waitForTimeout(400);
  ok(await p.evaluate(()=>document.querySelectorAll('#tab-overview .tf-range input').length===2), tag+'chọn Khoảng ngày ⇒ hiện ô Từ/Đến');
  await p.selectOption('.v219-md','month'); await p.waitForTimeout(400);
  ok(await p.evaluate(()=>S.dateMode==='month' && /Tháng/.test(document.querySelector('#tab-overview .tf-label').textContent)), tag+'chọn Tháng ⇒ nhãn "Tháng …"');
  ok(await p.evaluate(()=>document.querySelector('.v219-c.on').dataset.k==='total'), tag+'giữ con số đang chọn khi đổi thời gian');
  await p.evaluate(()=>switchTab('calendar')); await p.waitForTimeout(800);
  r=await p.evaluate(()=>({dadd:document.querySelectorAll('.v219-dadd').length, wadd:[...document.querySelectorAll('.c10-wadd')].filter(x=>x.offsetParent).length, pri:!!(document.querySelector('.c10-head .c10-btn.pri')||{}).offsetParent, ctl:!!(document.getElementById('v215-ctl')||{}).offsetParent}));
  ok(r.dadd===7 && r.wadd===0, tag+'lịch tuần: 7 dấu +, không còn ô Thêm việc dưới ngày');
  ok(mob? (!r.pri && r.ctl) : (r.pri && !r.ctl), tag+(mob?'ẩn nút + Thêm việc trên đầu (dùng ＋ nổi)':'giữ nút + Thêm việc, ẩn nút Tuỳ chọn hỏng'));
  await p.click('.v219-dadd >> nth=2'); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>/09\/12\/2026|9\/12\/2026/.test((document.querySelector('.modal-head h3')||{}).textContent||'')), tag+'bấm + ngày T4 ⇒ mở Thêm việc đúng ngày 09/12');
  await p.evaluate(()=>closeModal()); await p.waitForTimeout(300);
  await p.evaluate(()=>{ C10.ref=new Date('2026-12-21T00:00:00'); renderCalendarTab(); }); await p.waitForTimeout(300);
  await p.click('#fab-btn'); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>/21\/12\/2026/.test((document.querySelector('.modal-head h3')||{}).textContent||'') && S.tab==='calendar'), tag+'＋ nổi trên Lịch (tuần khác) ⇒ thêm việc ngày đầu tuần đang xem');
  await p.evaluate(()=>closeModal());
  if(mob){ await p.evaluate(()=>{ setLang('en'); switchTab('overview'); }); await p.waitForTimeout(800);
    r=await p.evaluate(()=>[...document.querySelectorAll('.v219-c span')].map(x=>x.textContent).join('|')+' / '+[...document.querySelector('.v219-md').options].map(o=>o.text).join(','));
    ok(/Overdue/.test(r)&&/Week/.test(r), tag+'tiếng Anh: '+r);  }
  await ctx.close(); }
 ok(!errs.length,'không lỗi JS '+errs.join(' | ')); console.log(fail?'CÓ LỖI '+fail:'TẤT CẢ ĐẠT'); await b.close(); srv.close(); process.exit(fail?1:0); })();
