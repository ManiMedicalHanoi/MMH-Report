/* v26.9 — ① bấm vào Key task (Tiến độ / hộp Key task) hoàn thành được, hoặc thấy rõ còn sub-task nào của ai + Nhắc; ② cột trái không bị thanh trên cùng / nút Hoạt động che.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t269.js [--shots]   (hôm nay giả: 01/01/2027, màn 1333×665 như máy Giám đốc) */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), http=require('http');
const root=path.join(__dirname,'..','..'), M=require('./mock.js'), SHOTS=process.argv.includes('--shots'), OUT=root+'/updates/v26.9'; if(SHOTS) fs.mkdirSync(OUT,{recursive:true});
const K=(no,keyTask,pic,start,planned,subs,ex)=>Object.assign({no:String(no),row:no*10,keyTask,pic,status:'In Progress',type:'KPI',start,planned,subs:subs.map((s,i)=>({no:no+'.'+(i+1),row:no*10+i+1,subTask:s[0],name:s[0],pic:s[1],status:s[2],start,planned:s[3],progress:s[4],result:s[5]||''}))},ex||{});
const DATA=[
 K(41,'Rà soát mục tiêu quý (mẫu)','Nguyen Ha','2026-12-28','2026-12-31',[['Rà soát mục tiêu Back Office','Hoa','In Progress','2026-12-30',25],['Rà soát mục tiêu Marketing','Tuyen','Completed','2026-12-31',100]]),
 K(42,'Chuẩn bị họp đầu năm (mẫu)','Nguyen Ha','2026-08-28','2027-01-08',[['Chương trình họp','Nguyen Ha','In Progress','2027-01-05',50],['Phòng họp','Hoa','Completed','2026-12-30',100]]),
 K(43,'Ký hợp đồng thuê kho (mẫu)','Nguyen Ha','2026-12-20','2027-01-10',[]),
 K(44,'Việc của người khác (mẫu)','Hoa','2026-12-20','2027-03-30',[['Bước 1','Hoa','Completed','2026-12-30',100]])];
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{ r.writeHead(e?404:200,{'Content-Type':TY[path.extname(q.url.split('?')[0])]||'application/octet-stream'}); r.end(e?'':d); })).listen(0);
let fail=0; const ok=(c,m)=>{ console.log((c?'✓ ':'✗ ')+m); if(!c) fail++; };
(async()=>{ const b=await chromium.launch(), errs=[], ctx=await b.newContext({serviceWorkers:'block',viewport:{width:1333,height:665},deviceScaleFactor:SHOTS?1.5:1/* < 200 KB mỗi ảnh */,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}), p=await ctx.newPage();
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{ if(sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Nguyen Ha'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.nt.ha',exp:Date.now()+90*864e5,user:{email:'nt.ha@x.com',local:'nt.ha',pic:'Nguyen Ha',level:'director'}})); });
  await p.clock.setFixedTime(new Date('2027-01-01T15:08:00+07:00')); await M.install(p,{noChecks:true,mkt:DATA});
  await p.goto('http://127.0.0.1:'+srv.address().port+'/index.html'); await p.waitForTimeout(8000);
  await p.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block'&&S.keyTasks.length>3,null,{timeout:20000});
  await p.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast,#upd,#asg-pop,#v266-toast,#v268-toast{display:none!important}'});
  await p.evaluate(()=>{ if(window.UPD) UPD.active=()=>[]; switchTab('overview'); }); await p.waitForTimeout(900);
  /* ② cột trái */
  let r=await p.evaluate(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), T=document.getElementById('topbar'), sd=document.getElementById('side'), o={};
    const d=T.style.display; T.style.display='none'; window.dispatchEvent(new Event('resize')); await w(200); o.hid=getComputedStyle(document.documentElement).getPropertyValue('--tb-h'); T.style.display=d; await w(300);   /* màn đăng nhập: thanh chưa hiện */
    o.top=sd.getBoundingClientRect().top; o.tb=T.getBoundingClientRect().bottom;
    T.style.minHeight='90px'; await w(300); o.grow=sd.getBoundingClientRect().top; T.style.minHeight=''; await w(300);
    const t=document.querySelector('#sourcetabs .src-tab').getBoundingClientRect(); const e=document.elementFromPoint(t.left+40,t.top+4); o.src=!!(e&&e.closest('.src-tab'));
    sd.scrollTop=9999; await w(200); const L=[...sd.querySelectorAll('a,button')].filter(x=>x.offsetParent), q=L[L.length-1].getBoundingClientRect(), a=document.querySelector('.act-toggle').getBoundingClientRect(); o.last=q.bottom<=a.top; sd.scrollTop=0;
    o.side=document.querySelector('#sd-me .od,#sd-me .ok').textContent; o.btn=(document.querySelector('#v211-od .n')||{}).textContent; return o; });
  ok(r.hid!=='0px'&&Math.abs(r.top-r.tb)<1.5&&r.grow>=89,'cột trái luôn nằm dưới thanh trên cùng, kể cả khi đo lúc đang đăng nhập '+JSON.stringify(r)); ok(r.src,'ô Marketing & Sales không bị che'); ok(r.last,'cuộn hết cột trái: mục cuối không bị nút Hoạt động che');
  ok(r.side.includes(r.btn+' việc quá hạn'),'cột trái và nút Quá hạn cùng một số: '+r.side+' / '+r.btn);
  if(SHOTS) await p.screenshot({path:OUT+'/cot-trai.jpg',type:'jpeg',quality:82,clip:{x:0,y:0,width:760,height:665}});
  /* ① hoàn thành Key task */
  await p.evaluate(()=>{ window.__sent=[]; const ap=window.apiPost; window.apiPost=b=>{ __sent.push([b.action,String(b.no),b.status||(b.updates&&JSON.parse(typeof b.updates==='string'?b.updates:JSON.stringify(b.updates)).status)||'',b.result||'']); return ap.apply(this,[b]); }; S.ganttPics=[]; S.ganttTypes=[]; localStorage.removeItem('mmh_v236_v'); setDateMode('week'); switchTab('gantt'); }); await p.waitForTimeout(900);
  const sel=t=>p.evaluate(t=>{ [...document.querySelectorAll('.v236-ov .r')].find(e=>e.textContent.includes(t)).click(); return new Promise(r=>setTimeout(()=>{ const n=document.getElementById('v236-pn'); r({nd:(n.querySelector('.v269-nd')||{}).textContent||'',ok:!!n.querySelector('.v269-ok')}); },300)); },t);
  const head=()=>p.evaluate(()=>{ const a=[...document.querySelectorAll('.v236-ov .v236-mo')].map(e=>{ const r=e.getBoundingClientRect(); return [r.left,r.right,e.textContent]; }); return {n:a.length,bad:a.filter((x,i)=>i&&x[0]<a[i-1][1]).map(x=>x[2]),t:a.map(x=>x[2]).join(' ')}; });
  r=await sel('Rà soát mục tiêu quý'); ok(!r.ok&&/Còn 1 sub-task của người khác/.test(r.nd)&&/Hoa · 25% · hạn 30\/12/.test(r.nd),'còn việc của người khác ⇒ nói rõ việc nào, của ai: '+r.nd);
  for(const md of ['week','month','all']){ await p.evaluate(m=>{ setDateMode(m); },md); await p.waitForTimeout(500); const h=await head(); ok(h.n>1&&!h.bad.length,'tên tháng không đè nhau ('+md+'): '+h.t+' '+h.bad); }
  await p.evaluate(()=>setDateMode('week')); await p.waitForTimeout(400);
  ok(await p.evaluate(()=>{ const a=[...document.querySelectorAll('.v236-wlx span')].filter(e=>e.textContent).map(e=>{ const g=document.createRange(); g.selectNodeContents(e); const r=g.getBoundingClientRect(); return [r.left,r.right]; }); return a.length>2&&a.every((x,i)=>!i||x[0]>=a[i-1][1]+2)&&!!document.querySelector('.v236-wlx .now').textContent; }),'ngày dưới biểu đồ tuần không đè nhau, có tuần này');
  if(SHOTS){ await p.evaluate(()=>window.scrollTo(0,170)); await p.waitForTimeout(300); await p.screenshot({path:OUT+'/con-viec.jpg',type:'jpeg',quality:82}); await p.evaluate(()=>window.scrollTo(0,0)); }
  await p.click('.v269-nd button'); await p.waitForTimeout(600); r=await p.evaluate(()=>{ const m=document.querySelector('.modal-box'); return m?[...m.querySelectorAll('input,textarea')].map(e=>e.value).join(' | ')+m.textContent:''; }); ok(/Rà soát mục tiêu Back Office/.test(r)&&/Chào Hoa/.test(r),'Nhắc ⇒ mở thư soạn sẵn cho Hoa'); await p.evaluate(()=>closeModal()); await p.waitForTimeout(300);
  r=await sel('Việc của người khác'); ok(!r.ok&&!r.nd,'Key task của người khác: không có nút');
  const ST=no=>p.evaluate(n=>{ const k=S.keyTasks.find(x=>String(x.no)===n); return ktStatus(k)+' '+ktProgress(k); },no);
  r=await sel('Chuẩn bị họp đầu năm'); ok(r.ok,'chỉ còn việc của mình ⇒ có nút Hoàn thành');
  if(SHOTS){ await p.evaluate(()=>window.scrollTo(0,170)); await p.waitForTimeout(300); await p.screenshot({path:OUT+'/hoan-thanh.jpg',type:'jpeg',quality:82}); await p.evaluate(()=>window.scrollTo(0,0)); }
  await p.click('#v236-pn .v269-ok'); r=await p.evaluate(()=>[__sent.length,document.querySelector('#v236-pn .v269-ok').textContent]); ok(r[0]===0&&/xong cả 1 sub-task/.test(r[1]),'bấm lần 1 chỉ hỏi lại: '+r[1]);
  await p.click('#v236-pn .v269-ok'); await p.waitForTimeout(700); r=await ST('42'); ok(r==='Completed 100','bấm lần 2: Key task Completed 100% ('+r+')');
  r=await p.evaluate(()=>({s:__sent,pn:document.getElementById('v236-pn').textContent})); ok(r.s.some(x=>x[1]==='42.1'&&x[2]==='Completed')&&!r.s.some(x=>/^41|^44/.test(x[1]))&&/✓ Xong/.test(r.pn),'ghi đúng sub-task của mình, khung chi tiết đổi sang Xong '+JSON.stringify(r.s));
  /* hộp Key task + key không có sub-task */
  await p.evaluate(()=>V229.key('41')); await p.waitForTimeout(400); ok(await p.evaluate(()=>!!document.querySelector('.v229-kbox .v269-nd')&&!document.querySelector('.v229-kbox .v269-ok')),'hộp Key task cũng nói rõ còn việc của ai'); await p.evaluate(()=>closeModal());
  await p.evaluate(()=>V229.key('43')); await p.waitForTimeout(400); await p.fill('#v229-res','Đã ký hợp đồng'); await p.click('.v229-kbox .v269-ok'); await p.click('.v229-kbox .v269-ok'); await p.waitForTimeout(700);
  r=await p.evaluate(()=>({s:__sent.filter(x=>x[1]==='43'),m:!!document.querySelector('.v229-kbox'),r:S.keyTasks.find(x=>String(x.no)==='43').result})); ok(!r.m&&r.r==='Đã ký hợp đồng'&&r.s.some(x=>x[2]==='Completed')&&r.s.some(x=>x[3]==='Đã ký hợp đồng'),'hộp Key task: Hoàn thành lưu cả kết quả đang gõ '+JSON.stringify(r)); ok(await ST('43')==='Completed 100','Key task không có sub-task ⇒ Completed');
  await p.setViewportSize({width:390,height:780}); await p.evaluate(()=>{ V229.key('41'); }); await p.waitForTimeout(500); ok(await p.evaluate(()=>{ const b=document.querySelector('.v229-kbox .v269-nd button').getBoundingClientRect(); return b.right<=390&&b.height>=40; }),'điện thoại: nút Nhắc vừa màn hình');
  ok(!errs.length,'không lỗi JS '+errs.slice(0,3)); console.log(fail?'SAI '+fail:'ĐẠT');
  await b.close(); srv.close(); process.exit(fail?1:0); })();
