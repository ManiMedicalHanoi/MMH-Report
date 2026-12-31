/* v26.6 — đủ thông tin mới được tạo việc + nút / bảng / thẻ nhắc "Thiếu thông tin" (chưa có PIC, chưa có hạn). CHỈ Giao diện 2.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t266.js [--shots]   (hôm nay giả: 31/12/2026) */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), http=require('http');
const root=path.join(__dirname,'..','..'), M=require('./mock.js'), SHOTS=process.argv.includes('--shots');
const K=(no,keyTask,pic,start,planned,subs)=>({no:String(no),row:no*10,keyTask,pic,status:'In Progress',type:'Plan',start,planned,subs:subs.map((s,i)=>({no:no+'.'+(i+1),row:no*10+i+1,subTask:s[0],pic:s[1],status:s[2],start:'2026-12-01',planned:s[3],progress:30,result:''}))});
const DATA=[
 K(26,'Hồ sơ sản phẩm A','Thuong','2026-12-01','2027-01-31',[['Đủ thông tin','Giang','In Progress','2027-01-15'],['Tôi chưa điền hạn','Giang','In Progress',''],['Thuong chưa điền hạn','Thuong','In Progress',''],['Xong rồi','Giang','Completed','']]),
 K(27,'Hướng dẫn dùng AI','','2026-12-01','2027-01-31',[['Soạn thảo','','In Progress','']]),
 K(28,'Quy định mới chưa gán ai','','2026-12-05','',[]),
 K(29,'Việc của tôi','Giang','2026-12-01','2027-01-31',[])];
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{ r.writeHead(e?404:200,{'Content-Type':TY[path.extname(q.url.split('?')[0])]||'application/octet-stream'}); r.end(e?'':d); })).listen(0);
let fail=0; const ok=(c,m)=>{ console.log((c?'✓ ':'✗ ')+m); if(!c) fail++; };
(async()=>{ const b=await chromium.launch(), errs=[], ctx=await b.newContext({serviceWorkers:'block',viewport:{width:1440,height:900},deviceScaleFactor:SHOTS?2:1,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}), p=await ctx.newPage();
  p.setDefaultTimeout(6000); p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{ if(sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Giang'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.mmh.product',exp:Date.now()+90*864e5,user:{email:'mmh.product@x.com',local:'mmh.product',pic:'Giang',level:'lead',admin:true}})); });
  await p.clock.setFixedTime(new Date('2026-12-31T15:50:00+07:00')); await M.install(p,{noChecks:true,mkt:DATA});
  await p.goto('http://127.0.0.1:'+srv.address().port+'/index.html'); await p.waitForTimeout(8000);
  await p.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block'&&S.keyTasks.length>3,null,{timeout:20000});
  await p.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast,#upd,#asg-pop{display:none!important}'});
  const ev=(f,a)=>p.evaluate(f,a), w=t=>p.waitForTimeout(t), dir=root+'/updates/v26.6/';
  await ev(()=>{ if(window.UPD) UPD.active=()=>[]; window.__posts=[]; const a=window.apiPost; window.apiPost=function(b){ __posts.push(JSON.parse(JSON.stringify(b))); return a.apply(this,arguments); }; closeModal(); document.querySelectorAll('#rhn-toast,.show#kpn,.show#nt-letter,.show#asg,.show#upd,.show#dl').forEach(e=>{e.classList.remove('show'); if(e.id==='rhn-toast') e.remove();}); localStorage.removeItem('mmh_v266_d:Giang'); const t=document.getElementById('v266-toast'); if(t) t.remove(); V266.paint(); V266.notice(); });
  let r=await ev(()=>V266.scan().map(x=>[x.no,x.isK?1:0,x.p?1:0,x.d?1:0,x.can?1:0].join(':')).join(' '));
  ok(r==='26.2:0:0:1:1 26.3:0:0:1:0 27:1:1:0:1 27.1:0:1:1:1 28:0:1:1:1','quét đúng việc thiếu, bỏ việc xong: '+r);
  r=await ev(()=>[document.getElementById('v266-btn').textContent,(document.getElementById('v266-toast')||{}).textContent]); ok(/4$/.test(r[0])&&/3 việc chưa có PIC, 3 việc chưa có hạn/.test(r[1]),'nút + thẻ nhắc: '+r.join(' | '));
  await ev(()=>{ document.getElementById('v266-toast').remove(); V266.notice(); }); ok(await ev(()=>!document.getElementById('v266-toast')),'thẻ nhắc 1 lần / ngày');
  for(const W of [1280,1366,1440]){ await p.setViewportSize({width:W,height:900}); await w(300); r=await ev(()=>Math.round([...document.querySelectorAll('#topbar *')].filter(e=>e.offsetParent).reduce((a,e)=>Math.max(a,e.getBoundingClientRect().right),0))); ok(r<=W,'thanh trên cùng vừa màn '+W+': '+r); }
  await p.click('#v266-btn'); await w(300);
  if(SHOTS){ fs.mkdirSync(dir,{recursive:true}); await p.locator('#v266-box').screenshot({path:dir+'thieu-thong-tin.jpg',type:'jpeg',quality:82}); }
  await p.fill('.r[data-no="26.2"] input','2027-01-20');
  await p.click('.r[data-no="27.1"] button'); ok(await ev(()=>!isRealPic(findSub('27.1').pic)&&document.querySelectorAll('.r[data-no="27.1"] .v266-bad').length===2),'chưa điền đủ thì không lưu');
  await p.selectOption('.r[data-no="27.1"] select',{label:'Thuong'}); await p.fill('.r[data-no="27.1"] input','2027-01-10'); await p.click('.r[data-no="27.1"] button'); await w(500);
  ok(await ev(()=>{ const b=__posts.find(x=>x.no==='27.1'); return b&&b.pic==='Thuong'&&b.revised==='2027-01-10'&&!document.querySelector('.r[data-no="27.1"]'); }),'gán PIC + hạn sub-task: '+await ev(()=>JSON.stringify(__posts)));
  ok(await ev(()=>document.querySelector('.r[data-no="26.2"] input').value==='2027-01-20'),'ô đang điền dở ở dòng khác còn nguyên');
  await p.selectOption('.r[data-no="27"] select',{label:'Thuong'}); await p.click('.r[data-no="27"] button'); await w(400);
  ok(await ev(()=>{ const b=__posts.find(x=>x.no==='27'); return b&&b.action==='updateKey'&&b.pic==='Thuong'&&!('planned' in b)&&b.keyTask==='Hướng dẫn dùng AI'; }),'gán PIC Key task, không đụng hạn');
  await p.selectOption('.r[data-no="28"] select',{label:'Giang'}); await p.fill('.r[data-no="28"] input','2026-11-01'); await p.click('.r[data-no="28"] button'); ok(await ev(()=>!__posts.find(x=>x.no==='28')),'hạn trước ngày bắt đầu bị chặn');
  await p.fill('.r[data-no="28"] input','2027-02-01'); await p.click('.r[data-no="28"] button'); await p.click('.r[data-no="26.2"] button'); await w(500);
  r=await ev(()=>[V266.scan().map(x=>x.no).join(),!!document.getElementById('v266-btn')]); ok(r[0]==='26.3'&&!r[1],'điền xong ⇒ nút biến mất, còn việc của Thuong: '+r);
  await ev(()=>V266.open()); await w(200); await ev(()=>V266.remind('Thuong')); await w(300); ok(await ev(()=>/Thuong chưa điền hạn/.test(document.getElementById('m11-body').value)),'soạn email nhắc');
  /* tạo việc thiếu thông tin */
  const n0=await ev(()=>{ closeModal(); __posts=[]; return S.keyTasks.length; });
  await ev(()=>openAddKey()); await w(200); await ev(()=>{ document.getElementById('ak-name').value='Việc thử ABC'; document.getElementById('ak-planned').value=''; saveAddKey(); }); await w(200);
  r=await ev(()=>(document.getElementById('v266-msg')||{}).textContent||''); ok(/loại việc, hạn/.test(r)&&await ev(()=>document.getElementById('ak-name').value==='Việc thử ABC')&&!await ev(()=>__posts.length),'Key task thiếu loại + hạn: '+r);
  if(SHOTS) await p.locator('.modal-box').screenshot({path:dir+'chan-tao.jpg',type:'jpeg',quality:82});
  await ev(()=>{ document.getElementById('ak-type').value='Plan'; document.getElementById('ak-planned').value='2027-01-05'; saveAddKey(); }); await w(500); ok(await ev(n=>S.keyTasks.length===n+1&&__posts.some(x=>x.action==='addKey'),n0),'điền đủ ⇒ tạo được');
  await ev(()=>{ closeModal(); __posts=[]; openAddSub('26'); }); await w(200); await ev(()=>{ document.getElementById('as-name').value='Sub thử'; document.getElementById('as-planned').value=''; saveAddSub(); }); ok(await ev(()=>/hạn/.test(document.getElementById('v266-msg').textContent)&&!__posts.length),'sub-task thiếu hạn');
  await ev(()=>{ document.getElementById('as-planned').value='2027-01-05'; saveAddSub(); }); await w(400); ok(await ev(()=>__posts.some(x=>x.action==='addSub')),'sub-task đủ ⇒ tạo được');
  await ev(()=>{ closeModal(); __posts=[]; c10Add('2026-12-31'); }); await w(300); await ev(()=>{ ksMode('key'); document.getElementById('c10a-name').value='Việc lịch thử'; document.getElementById('c10a-due').value=''; c10AddSave(); }); ok(await ev(()=>/loại việc, hạn/.test(document.getElementById('v266-msg').textContent)&&!__posts.length),'Thêm việc từ lịch thiếu loại + hạn');
  await ev(()=>{ closeModal(); __posts=[]; doAddSub({kno:'26',name:'x',pic:'',start:'2026-12-31',planned:''}); }); ok(await ev(()=>!__posts.length),'lớp cuối doAddSub chặn');
  /* sửa: không xoá trống hạn; PIC trống không tự lấy người đầu */
  await ev(()=>{ const k=S.keyTasks.find(x=>x.no==='29'); openEditKey('29'); document.getElementById('ek-planned').value=''; saveEditKey('29'); }); ok(await ev(()=>!__posts.length&&!!document.getElementById('v266-msg')),'sửa Key task: không cho xoá trống hạn');
  await ev(()=>{ closeModal(); S.keyTasks.find(x=>x.no==='29').pic=''; openEditKey('29'); }); ok(await ev(()=>document.getElementById('ek-pic').value===''),'PIC trống ⇒ phải chọn');
  /* điện thoại */
  await ev(()=>{ closeModal(); V266.paint(); }); await p.setViewportSize({width:390,height:844}); await w(600);
  ok(await ev(()=>getComputedStyle(document.getElementById('v266-btn')).display==='none'&&document.documentElement.scrollWidth<=391),'điện thoại: nút nằm trong ⋯'); await ev(()=>V215.open()); await w(300); ok(await ev(()=>/Việc thiếu thông tin/.test(document.getElementById('v215-sheet').textContent)),'mục trong ⋯');
  await ev(()=>{ closeModal(); V266.open(); }); await w(300); ok(await ev(()=>{ const b=document.getElementById('v266-box'); return b.scrollWidth<=b.clientWidth+1; }),'bảng vừa màn điện thoại'); if(SHOTS) await p.screenshot({path:root+'/tools/guide/shots/v266_m.png'});
  await p.setViewportSize({width:1440,height:900}); await ev(()=>{ closeModal(); }); await w(400); if(SHOTS) await p.screenshot({path:root+'/tools/guide/shots/v266_top.png'});
  ok(!errs.length,'không lỗi JS '+errs.join(' | ')); await b.close(); srv.close(); process.exit(fail?1:0);
})().catch(e=>{ console.error(e); process.exit(2); });
