/* v26.4 — Tiến độ: sub-task CHƯA CÓ HẠN không bị tính trễ từ ngày bắt đầu; ngày trễ luôn so với hạn thật.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t264.js [--shots]   (hôm nay giả: 31/12/2026) */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), http=require('http');
const root=path.join(__dirname,'..','..'), M=require('./mock.js'), SHOTS=process.argv.includes('--shots');
const K=(no,keyTask,start,planned,subs)=>({no:String(no),row:no*10,keyTask,pic:'Giang',status:'In Progress',type:'Plan',start,planned,subs:subs.map((s,i)=>({no:no+'.'+(i+1),row:no*10+i+1,subTask:s[0],pic:'Giang',status:s[1],start:s[2],planned:s[3],progress:s[4],result:s[5]||''}))});
const DATA=[
 K(26,'202607 Rà soát hồ sơ sản phẩm A','2026-07-01','2027-03-31',[['Rà soát bản gốc','Completed','2026-07-01','2026-07-31',100],['In lưu trữ bổ sung','In Progress','2026-11-01','2027-03-31',25],['Nộp công văn','In Progress','2026-08-04','',93,'Đã nộp 14 hồ sơ']]),
 K(27,'Việc có sub trễ thật','2026-12-01','2027-01-31',[['Gửi báo giá','In Progress','2026-12-01','2026-12-21',50]]),
 K(28,'Việc điền hạn trước ngày bắt đầu','2026-12-03','2026-11-10',[['Chuẩn bị','In Progress','2026-12-10','2026-12-20',50]]),
 K(29,'Việc không có hạn nào','2026-10-01','',[['Theo dõi','In Progress','2026-10-01','',30]]),
 K(31,'Hạn key đã cũ','2026-08-04','2026-09-24',[['Soạn thảo','Completed','2026-08-04','2026-08-20',100],['Triển khai','In Progress','2026-12-29','2027-01-30',25]]),
 K(30,'Key đã quá hạn, sub chưa có hạn','2026-11-01','2026-12-25',[['Tổng hợp','In Progress','2026-11-01','',50]])];
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{ r.writeHead(e?404:200,{'Content-Type':TY[path.extname(q.url.split('?')[0])]||'application/octet-stream'}); r.end(e?'':d); })).listen(0);
let fail=0; const ok=(c,m)=>{ console.log((c?'✓ ':'✗ ')+m); if(!c) fail++; };
(async()=>{ const b=await chromium.launch(), errs=[], ctx=await b.newContext({serviceWorkers:'block',viewport:{width:1440,height:900},deviceScaleFactor:SHOTS?2:1,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}), p=await ctx.newPage();
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{ if(sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Thuong'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.mmh.product',exp:Date.now()+90*864e5,user:{email:'mmh.product@x.com',local:'mmh.product',pic:'Thuong',level:'lead',admin:true}})); });
  await p.clock.setFixedTime(new Date('2026-12-31T15:50:00+07:00')); await M.install(p,{noChecks:true,mkt:DATA});
  await p.goto('http://127.0.0.1:'+srv.address().port+'/index.html'); await p.waitForTimeout(8000);
  await p.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block'&&S.keyTasks.length>4,null,{timeout:20000});
  await p.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast,#upd,#asg-pop{display:none!important}'});
  await p.evaluate(()=>{ if(window.UPD) UPD.active=()=>[]; S.ganttPics=[]; S.ganttTypes=[]; localStorage.removeItem('mmh_v236_v'); setDateMode('month'); window.canEditPic=()=>false; /* phần đầu: xem việc người khác */ switchTab('gantt'); }); await p.waitForTimeout(1000);
  const row=t=>p.evaluate(t=>{ const r=[...document.querySelectorAll('.v236-ov .r')].find(e=>e.textContent.includes(t)); return r?r.querySelector('.v236-st').textContent+' | '+[...r.querySelectorAll('.v236-tlb')].map(e=>e.textContent).join(' '):''; },t);
  const open=t=>p.evaluate(t=>{ [...document.querySelectorAll('.v236-ov .r')].find(e=>e.textContent.includes(t)).click(); return new Promise(r=>setTimeout(()=>{ const n=document.getElementById('v236-pn'); r({w:(n.querySelector('.warn')||{}).textContent||'',b:(n.querySelector('.b3')||{}).textContent||''}); },300)); },t);
  let r=await row('Rà soát hồ sơ'); ok(!/Trễ/.test(r)&&!/trễ/.test(r)&&/31\/03/.test(r),'sub chưa có hạn ⇒ Key task không còn báo trễ: '+r);
  r=await open('Rà soát hồ sơ'); ok(!/[Tt]rễ/.test(r.w)&&/1 sub-task chưa có hạn/.test(r.w),'khung chi tiết: '+JSON.stringify(r));
  if(SHOTS) await p.screenshot({path:root+'/tools/guide/shots/v264_a.png'});
  await p.evaluate(()=>{ [...document.querySelectorAll('.v236-ov .r')].find(e=>/Rà soát hồ sơ/.test(e.textContent)).querySelector('[data-a="tg"]').click(); }); await p.waitForTimeout(300);
  r=await open('Nộp công văn'); ok(/Hạn(Chưa có)/.test(r.b)&&/chưa có hạn/.test(r.w),'sub chưa có hạn: cảnh báo trong khung chi tiết: '+JSON.stringify(r));
  r=await row('sub trễ thật'); ok(/Trễ 10 ngày/.test(r),'sub trễ thật vẫn báo: '+r);
  r=await open('sub trễ thật'); ok(/Gửi báo giá.*10 ngày so với hạn 21\/12/.test(r.w),'nêu đúng sub và hạn của sub: '+r.w);
  if(SHOTS) await p.screenshot({path:root+'/tools/guide/shots/v264_b.png'});
  r=await row('hạn trước ngày'); ok(/Trễ 51 ngày/.test(r)&&/\+51/.test(r),'nhãn và thanh cùng một số ngày trễ: '+r);
  r=await row('không có hạn nào'); ok(r&&!/[Tt]rễ|rủi ro/.test(r)&&/chưa có hạn/.test(r),'không có hạn ⇒ không báo trễ / rủi ro: '+r);
  r=await row('Key đã quá hạn'); ok(/Trễ 6 ngày/.test(r),'Key task quá hạn vẫn báo: '+r);
  r=await row('Hạn key đã cũ'); ok(/Cần sửa hạn/.test(r)&&/30\/01/.test(r)&&/24\/09 cần sửa/.test(r)&&!/[Tt]rễ/.test(r),'hạn key cũ, sub còn hạn ⇒ không báo đỏ: '+r);
  r=await open('Hạn key đã cũ'); ok(/24\/09 đã qua/.test(r.w)&&/Hạn Key task24\/09/.test(r.b),'khung nhắc sửa hạn Key task: '+JSON.stringify(r));
  if(SHOTS) await p.screenshot({path:root+'/tools/guide/shots/v265_k.png'});
  for(const v of ['gt','pp']){ await p.evaluate(v=>document.querySelector('[data-a="vw"][data-v="'+v+'"]').click(),v); await p.waitForTimeout(300); ok(await p.evaluate(()=>!V236.err&&!!document.querySelector('.v236-gr')&&!/NaN|undefined/.test(document.getElementById('v236-body').innerHTML)),'màn '+v+' vẽ được'); }
  /* v26.5: PIC điền hạn ngay trong khung ⇒ hết cảnh báo */
  await p.evaluate(()=>{ window.canEditPic=()=>true; V236.sel=null; document.querySelector('[data-a="vw"][data-v="ov"]').click(); }); await p.waitForTimeout(300);
  await p.evaluate(()=>document.querySelector('[data-a="qf"][data-v="nd"]').click()); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>document.querySelectorAll('.v236-ov .r:not(.sub)').length>=3&&![...document.querySelectorAll('.v236-ov .r')].some(e=>/sub trễ thật/.test(e.textContent))),'lọc nhanh Chưa có hạn');
  await open('Rà soát hồ sơ'); await p.evaluate(()=>document.querySelector('.ndl').click()); await p.waitForTimeout(300);
  if(SHOTS) await p.screenshot({path:root+'/tools/guide/shots/v265_g2.png'});
  ok(await p.evaluate(()=>!effDate(findSub('26.3'))&&/chưa có hạn/.test(document.querySelector('#v236-pn .warn').textContent)),'việc chưa có hạn: khung nhắc điền');
  await p.fill('#v236-pn [data-f=due]','2027-01-15'); await p.click('#v236-pn .v270-sv .p'); await p.waitForTimeout(400);
  ok(await p.evaluate(()=>toISO(effDate(findSub('26.3')))==='2027-01-15'&&!/chưa có hạn/.test((document.getElementById('v236-pn')||{}).textContent||'')),'lưu hạn ⇒ hết cảnh báo');
  await p.evaluate(()=>document.querySelector('[data-a="qf"][data-v=""]').click()); await p.waitForTimeout(300); await open('Hạn key đã cũ');
  /* máy chủ giả không lưu hạn Key task ⇒ kiểm ngay sau khi bấm */ r=await p.evaluate(()=>{ const c=DLX.check; DLX.check=()=>null; /* xin gia hạn đang tắt ở bản thật */ document.querySelector('[data-a=kfix]').click(); DLX.check=c; return toISO(effDate(S.keyTasks.find(k=>String(k.no)==='31')))+(document.querySelector('[data-a=kfix]')?' còn nhắc':''); }); ok(r==='2027-01-30','một nút đổi hạn Key task: '+r);
  await p.evaluate(()=>{ S.detailPics=[]; setDateMode('month'); switchTab('detail'); }); await p.waitForTimeout(1200); ok(await p.evaluate(()=>document.querySelectorAll('#tab-detail .nodue').length>0),'Cập nhật công việc ghi Chưa có hạn');
  await p.evaluate(()=>V229.key('30')); await p.waitForTimeout(300); ok(await p.evaluate(()=>!!document.querySelector('.v229-kbox .nodue,.v229-kbox [data-f=due]')),'hộp Key task: thấy thiếu hạn hoặc có ô điền hạn');
  ok(!errs.length,'không lỗi JS '+errs.join(' | ')); await b.close(); srv.close(); process.exit(fail?1:0);
})();
