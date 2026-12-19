/* Kiểm thử v24.0 / v24.2 (5 bước, nhánh MMHSOP_002 ⇒ Purchasing & Sales Support Executive) — Claim (khiếu nại chất lượng, MMHSOP_008 R7). Máy chủ giả = CHÍNH RH_Claim.gs (kho mmh-backend cạnh repo) chạy trong vm
   với Sheet / Drive / email giả. Luồng: Giang tạo ⇒ phân loại ⇒ Tuyen xác nhận ⇒ điều tra ⇒ chuyển RA MMH; điện thoại ⋯; báo cáo tháng.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t240.js [--shots]  (ảnh ⇒ updates/v24.2/) */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), vm=require('vm'), M=require('./mock.js');
const http=require('http'), root=path.resolve(__dirname,'../..'), SHOTS=process.argv.includes('--shots');
const BK=path.resolve(root,'../mmh-backend/backends/training');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const PORT=8824;
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(PORT);
let ok=true; const fail=m=>{ ok=false; console.log('  FAIL:',m); }, pass=m=>console.log('  ok —',m);
/* ---- máy chủ Claim giả ---- */
function Sheet(n){ this.n=n; this.d=[]; }
Sheet.prototype={getName(){return this.n},getLastRow(){return this.d.length},getMaxRows(){return 1000},
 getRange(r,c,nr,nc){const sh=this;nr=nr||1;nc=nc||1;const rg={setValues(v){v.forEach((row,i)=>{while(sh.d.length<r+i)sh.d.push([]);row.forEach((x,j)=>sh.d[r+i-1][c+j-1]=x)});return rg},
  getValues(){const o=[];for(let i=0;i<nr;i++){const row=[];for(let j=0;j<nc;j++)row.push(((sh.d[r+i-1]||[])[c+j-1])??'');o.push(row)}return o},
  getDisplayValues(){return rg.getValues().map(x=>x.map(y=>String(y).replace(/^'/,'')))},getRichTextValues(){return rg.getValues().map(x=>x.map(()=>({getLinkUrl(){return ''}})))},
  merge(){return rg},setBackground(){return rg},setFontColor(){return rg},setFontWeight(){return rg},setHorizontalAlignment(){return rg},setWrap(){return rg},setVerticalAlignment(){return rg}};return rg},
 appendRow(v){this.d.push(v)},setFrozenRows(){},setFrozenColumns(){},setColumnWidths(){},setColumnWidth(){},hideColumns(){}};
const sheets={}, book={getName(){return 'CLAIM DATA'},getSheetByName(n){return sheets[n]||null},insertSheet(n){return sheets[n]=new Sheet(n)},getSheets(){return Object.values(sheets)}};
let fid=0; function Folder(n){ this.n=n; this.kids={}; this.id='F'+(++fid); }
Folder.prototype={getFoldersByName(n){const f=this.kids[n];return{hasNext:()=>!!f,next:()=>f}},createFolder(n){return this.kids[n]=new Folder(n)},getId(){return this.id},getUrl(){return 'https://drive.google.com/drive/folders/'+this.id},getName(){return this.n},moveTo(){},createFile(b){return{getUrl:()=>'https://drive.google.com/file/d/'+b.name,getId:()=>'X'}}};
const rootF=new Folder('CLAIM DATA'), findF=(f,id)=>{ if(f.id===id) return f; for(const k in f.kids){ const r=findF(f.kids[k],id); if(r) return r; } };
const props={}, cache={}, MAILS=[], NOTES=[];
const USERS=[{pic:'Giang',local:'mmh.product',level:'lead',admin:true,active:true,session:1},{pic:'Dam Ha',local:'mmh.backoffice',level:'lead',active:true,session:1},{pic:'Tuyen',local:'tt.tuyen',level:'hod',active:true,session:1},{pic:'Nguyen Ha',local:'nt.ha',level:'director',active:true,session:1},{pic:'Dam Viet',local:'dam.viet',level:'staff',active:true,session:1}];
let NOW=new Date('2026-12-18T09:00:00+07:00');
const ctx={console,JSON,Math,Date:class extends Date{constructor(...a){a.length?super(...a):super(NOW)} static now(){return +NOW}},
 SpreadsheetApp:{openById:()=>book},DriveApp:{getFolderById:id=>id==='1cxjMripSspyVtcrOVmUxteJHN-7dgQMO'?rootF:findF(rootF,id)},
 PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]??null,setProperty:(k,v)=>props[k]=v})},
 CacheService:{getScriptCache:()=>({get:k=>cache[k]??null,put:(k,v)=>cache[k]=v,remove:k=>delete cache[k]})},ScriptApp:{getScriptId:()=>'xxxxXIk_fdQ-'},
 Utilities:{formatDate:(d,tz,f)=>{const x=new Date(+d+7*3600e3),p=n=>String(n).padStart(2,'0');return f.replace('yyyy',x.getUTCFullYear()).replace('MM',p(x.getUTCMonth()+1)).replace('dd',p(x.getUTCDate())).replace('HH',p(x.getUTCHours())).replace('mm',p(x.getUTCMinutes())).replace(/^H$/,String(x.getUTCHours()))},
  computeHmacSha256Signature:()=>[1],base64Decode:s=>Buffer.from(s,'base64'),newBlob:(b,m,n)=>({name:n})},HUB:{SEND_DOMAIN:'manimedicalhanoi.com'},
 hubNorm:s=>String(s??'').trim(),hubKeyV:s=>String(s||'').toLowerCase().replace(/\s+/g,''),hubLog:()=>{},hubWithLock:fn=>fn(),hubRhKeyOk:()=>true,
 rhUsers:()=>USERS,rhCheck:tk=>{ const u=USERS.find(x=>'mocktk.'+x.local===tk); return u?{u}:{err:'Chưa đăng nhập.'}; },rhSecret:()=>'s',rhB64:()=>'eyJlIjoieCJ9',
 rhnSheet_:()=>({appendRow:r=>NOTES.push(r)}),mmhAutoRun_:(s,fn)=>fn(),mmhMail_:o=>MAILS.push(o)};
vm.createContext(ctx); vm.runInContext(fs.readFileSync(BK+'/RH_Claim.gs','utf8')+fs.readFileSync(BK+'/MMH_MailStyle.gs','utf8'),ctx);
const clm=(a,p)=>vm.runInContext('clmRoute_',ctx)(a,p);
/* dữ liệu cũ + vài hồ sơ mẫu */
sheets['CUSTOMER FEED BACK']=new Sheet('CUSTOMER FEED BACK'); sheets['CUSTOMER FEED BACK'].d=[[],[],[],[],['','1','Hùng Vĩ','202407','30/07/2024','Hospital','Bệnh viện mẫu A','','Sutures','1406','Z230046100','','Đứt chỉ khi ghép giác mạc','Giang','Yes','','26/09/2024','','','','']];
clm('clmSetup',{key:'XIk_fdQ-',op:'run'});
const mk=(c,steps)=>{ let x=clm('clmCreate',{tk:'mocktk.mmh.product',c:JSON.stringify(c)}).case; (steps||[]).forEach(s=>{ const r=clm('clmAct',Object.assign({tk:'mocktk.'+s[0],id:x.id,op:s[1]},s[2]||{})); if(!r.ok) console.log('seed',r); x=r.case||x; }); return x; };
NOW=new Date('2026-12-08T09:00:00+07:00');
mk({cust:'Phòng khám nha khoa mẫu D',ptype:'Endo file',code:'JIZAI 25/.06',iss:'Gãy trâm trong ống tủy',npp:'Nam Dũng',ct:'Private'},[['mmh.product','classify',{sev:'Trung bình',route:'prod'}],['tt.tuyen','decide',{res:'ok'}]]);
mk({cust:'Nha khoa mẫu C',ptype:'Composite',code:'A2',iss:'Composite đổi màu sau 2 tuần',npp:'Meci',ct:'Private'},[['mmh.product','classify',{sev:'Thấp',route:'prod'}],['tt.tuyen','decide',{res:'ok'}],['mmh.product','investigate',{cause:'user',note:'Bảo quản gần nguồn nhiệt'}],['mmh.product','propose',{note:'Đổi 3 tuýp, hướng dẫn lại bảo quản',swap:'1'}],['tt.tuyen','decide',{res:'ok'}]]);
NOW=new Date('2026-12-18T09:00:00+07:00');
async function open(b,pic,loc,lv,admin,mobile,hash){
  const ctxB=await b.newContext(mobile?{viewport:{width:390,height:844},deviceScaleFactor:SHOTS?2:1,isMobile:true,hasTouch:true,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}:{viewport:{width:1440,height:900},deviceScaleFactor:SHOTS?2:1,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});
  const p=await ctxB.newPage(); p._errs=[]; p.on('pageerror',e=>p._errs.push(e.message));
  await p.addInitScript(([pic,loc,lv,admin])=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic',pic); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.'+loc,exp:Date.now()+90*864e5,user:{email:loc+'@manimedicalhanoi.com',local:loc,pic:pic,level:lv,admin:admin}})); },[pic,loc,lv,admin]);
  await p.clock.setFixedTime(new Date('2026-12-18T09:00:00+07:00'));
  await M.install(p,{noChecks:true});
  await p.route(/script\.google\.com/, async route=>{
    const req=route.request(), u=new URL(req.url()); let a=u.searchParams.get('action')||'', body;
    if(req.method()==='POST'){ const pd=new URLSearchParams(req.postData()||''); a=pd.get('action')||a; body=JSON.parse(pd.get('payload')||'{}'); } else body=Object.fromEntries(u.searchParams.entries());
    if(!/^clm[A-Z]/.test(a)) return route.fallback();
    const d=clm(a,body), cb=u.searchParams.get('callback');
    if(req.method()==='POST') return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(d)});
    return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify(d)+');'});
  });
  await p.goto('http://127.0.0.1:'+PORT+'/index.html'+(hash||''));
  await p.evaluate(()=>{ if(window.UPD) UPD.active=function(){ return []; }; if(window.ASG) ASG.unseen=function(){ return []; }; });
  await p.waitForFunction(pic=>window.S&&S.user&&S.user.pic===pic&&document.getElementById('app').style.display==='block',pic,{timeout:20000});
  await p.waitForTimeout(3500);
  await p.evaluate(()=>{ ['kpn','dl'].forEach(id=>{ const e=document.getElementById(id); if(e) e.remove(); }); if(typeof closeModal==='function') closeModal(); });
  return p;
}
const shot=async(p,f,sel)=>{ if(!SHOTS) return; fs.mkdirSync(path.join(root,'updates/v24.2'),{recursive:true}); const el=sel?await p.$(sel):null; await (el||p).screenshot({path:path.join(root,'updates/v24.2',f),type:'jpeg',quality:82}); console.log('  ảnh',f); };
(async()=>{
  const b=await chromium.launch();
  console.log('Giang (Product Team Leader) tạo Claim mới');
  let p=await open(b,'Giang','mmh.product','lead',true);
  let r=await p.evaluate(()=>!!document.getElementById('v240-cl'));
  r?pass('có nút Claim trên thanh trên cùng'):fail('không có nút Claim');
  await p.click('#v240-cl'); await p.waitForSelector('#v240-ov .kp');
  r=await p.evaluate(()=>document.querySelectorAll('#v240-ov .rw').length);
  r===3?pass('danh sách 3 hồ sơ (1 cũ + 2 mẫu)'):fail('số hồ sơ '+r);
  await p.click('#v240-ov [data-tab=new]'); await p.waitForSelector('#v240-form');
  await p.fill('#cf-cust','Bệnh viện Mắt mẫu E'); await p.selectOption('#cf-pt','Sutures'); await p.fill('#cf-code','1406'); await p.fill('#cf-iss','Đứt chỉ khi khâu ghép giác mạc, 2 sợi'); await p.selectOption('#cf-npp','Hùng Vĩ');
  await shot(p,'tao-claim.jpg','#v240-ov');
  await p.click('#v240-form button[type=submit]'); await p.waitForSelector('#v240-ov .ac #v240-sev',{timeout:10000});
  r=await p.evaluate(()=>document.querySelector('#v240-det h3').textContent);
  /CCF-2026-004/.test(r)?pass('tạo xong, mở hồ sơ '+r):fail(r);
  await p.selectOption('#v240-sev','Trung bình'); await p.selectOption('#v240-lt','Chức năng, độ an toàn khi sử dụng');
  await shot(p,'phan-loai.jpg','#v240-ov');
  await p.click('#v240-ov [data-a=classify]'); await p.waitForTimeout(1200);
  r=MAILS.find(m=>/Xin xác nhận phân loại/.test(m.subject)&&/tt\.tuyen/.test(m.to)); r?pass('email xin xác nhận gửi Head of Department'):fail(JSON.stringify(r&&r.subject));
  p._errs.length?fail('lỗi JS '+p._errs.join(' | ')):pass('không lỗi JS');
  await p.context().close();

  console.log('Tuyen (Head of Department) mở link email #claim=CCF-2026-004');
  p=await open(b,'Tuyen','tt.tuyen','hod',false,false,'#claim=CCF-2026-004');
  await p.waitForSelector('#v240-ov #v240-det .ac',{timeout:10000});
  r=await p.evaluate(()=>({n:document.querySelector('#v240-cl .n').textContent,t:document.querySelector('#v240-det .ac').textContent}));
  /Xác nhận phân loại/.test(r.t)?pass('mở thẳng hồ sơ, có nút xác nhận · số chờ '+r.n):fail(JSON.stringify(r));
  await shot(p,'xac-nhan.jpg','#v240-ov');
  await p.click('#v240-ov [data-a=ok]'); await p.waitForTimeout(1200);
  r=await p.evaluate(()=>V240.state.one.case.step);
  r===3?pass('chuyển Bước 3 Điều tra nội bộ'):fail('bước '+r);
  await p.click('#v240-ov [data-tab=month]'); await p.waitForSelector('#v240-ov pre.mt',{timeout:10000});
  r=await p.evaluate(()=>document.querySelector('#v240-ov pre.mt').textContent);
  /tiếp nhận 3 khiếu nại mới/.test(r)?pass('báo cáo tháng: '+r.split('\n')[0].slice(0,90)):fail(r.slice(0,200));
  await shot(p,'bao-cao-thang.jpg','#v240-ov');
  p._errs.length?fail('lỗi JS '+p._errs.join(' | ')):pass('không lỗi JS');
  await p.context().close();

  console.log('Giang chuyển RA MMH; Dam Ha báo kết quả (điện thoại)');
  const c5=clm('clmCreate',{tk:'mocktk.mmh.product',c:JSON.stringify({cust:'Bệnh viện mẫu F',ptype:'Sutures',iss:'Kim gãy, mảnh kim còn trong mô',harm:1})}).case;
  clm('clmAct',{tk:'mocktk.mmh.product',id:c5.id,op:'classify',sev:'Cao',route:'ra'});
  p=await open(b,'Dam Ha','mmh.backoffice','lead',false,true);
  r=await p.evaluate(()=>!!document.getElementById('v240-cl'));
  await p.evaluate(()=>V240.open('CCF-2026-005')); await p.waitForSelector('#v240-ov [data-a=report]',{timeout:10000});
  pass('Đàm Hà thấy hồ sơ chuyển RA MMH'+(r?'':' (nút ẩn trên điện thoại, vào qua ⋯)'));
  await p.fill('#v240-note','Đã báo MANI HQ, Bộ Y tế theo RA-SOP-001');
  await shot(p,'ra-mmh-dien-thoai.jpg');
  await p.click('#v240-ov [data-a=report]'); await p.waitForTimeout(1200);
  r=await p.evaluate(()=>V240.state.one.case.wait);
  r==='done'?pass('hồ sơ đóng sau khi Đàm Hà báo kết quả'):fail(r);
  r=await p.evaluate(()=>document.documentElement.scrollWidth); r<=392?pass('điện thoại không tràn ngang'):fail('tràn '+r);
  p._errs.length?fail('lỗi JS '+p._errs.join(' | ')):pass('không lỗi JS');
  await p.context().close();

  console.log('Máy chủ: luồng 5 bước (điều tra ⇒ MANI HQ ⇒ phương án ⇒ đóng)');
  const c6=clm('clmCreate',{tk:'mocktk.mmh.product',c:JSON.stringify({cust:'Bệnh viện mẫu G',ptype:'Ophthalmic knife',iss:'Mũi dao cùn'})}).case;
  const A=(tk,op,x)=>{ const r=clm('clmAct',Object.assign({tk:'mocktk.'+tk,id:c6.id,op:op},x||{})); if(!r.ok) fail(op+': '+r.error); return r.case||{}; };
  A('mmh.product','classify',{sev:'Trung bình',route:'prod'}); let x=A('tt.tuyen','decide',{res:'ok'});
  x.step===3&&x.wait==='ptl'?pass('Bước 3 Điều tra'):fail(x.step+'/'+x.wait);
  x=A('mmh.product','investigate',{cause:'hq',note:'Nghi lỗi sản xuất'}); x.step===3&&x.wait==='hd'?pass('đề xuất MANI HQ vẫn ở Bước 3, chờ HoD + Director'):fail(x.step+'/'+x.wait);
  A('tt.tuyen','decide',{res:'ok'}); x=A('nt.ha','decide',{res:'ok'}); x.step===3&&x.wait==='hq'?pass('MANI HQ điều tra (Bước 3)'):fail(x.step+'/'+x.wait);
  x=A('mmh.product','hqdone',{note:'Lỗi mài mũi dao, lô Z1'}); x.step===4&&x.wait==='ptl'?pass('nhận kết luận ⇒ Bước 4 Phương án'):fail(x.step+'/'+x.wait);
  x=A('mmh.product','propose',{note:'Đổi 1 hộp',swap:1}); A('tt.tuyen','decide',{res:'ok'}); x=A('nt.ha','decide',{res:'ok'});
  x.step===4&&x.wait==='ptl'?pass('phương án đã duyệt, về PTL gửi kết quả'):fail(x.step+'/'+x.wait);
  x=A('mmh.product','respond',{note:'Khách đồng ý'}); x.step===5&&x.wait==='hod'?pass('Bước 5 Đóng hồ sơ, chờ HoD'):fail(x.step+'/'+x.wait);
  x=A('tt.tuyen','decide',{res:'ok'}); x.wait==='done'&&x.step===6?pass('đã đóng (6)'):fail(x.step+'/'+x.wait);
  /* hồ sơ cũ 6 bước tự đổi số bước */
  const cs=sheets['CLAIM CASES'], jc=vm.runInContext('CL.COLS.length',ctx)-2;
  const old=cs.d.findIndex(r=>r[0]===c6.id);
  const o=JSON.parse(cs.d[old][jc]); delete o.sv; o.step=7; o.wait='done'; cs.d[old][jc]=JSON.stringify(o);
  const o2=Object.assign({},o,{id:'CCF-OLD-9',no:99,step:5,wait:'ptl',closed:''}); cs.d.push(cs.d[old].slice()); cs.d[cs.d.length-1][0]='CCF-OLD-9'; cs.d[cs.d.length-1][jc]=JSON.stringify(o2);
  for(const k in cache) delete cache[k]; vm.runInContext('CL_MEM={}',ctx);
  const L=clm('clmBoot',{tk:'mocktk.mmh.product'}).cases, g=id=>L.find(z=>z.id===id)||{};
  g(c6.id).step===6&&g('CCF-OLD-9').step===4?pass('hồ sơ 6 bước cũ: 7 ⇒ 6, 5 ⇒ 4'):fail(JSON.stringify([g(c6.id).step,g('CCF-OLD-9').step]));
  cs.d.pop(); vm.runInContext('CL_MEM={}',ctx);

  console.log('Dam Viet (Purchasing & Sales Support Executive) nhận nhánh MMHSOP_002');
  const c7=clm('clmCreate',{tk:'mocktk.mmh.product',c:JSON.stringify({cust:'Nha khoa mẫu H',ptype:'Endo file',iss:'Thiếu 1 vỉ trong hộp'})}).case;
  r=clm('clmAct',{tk:'mocktk.mmh.product',id:c7.id,op:'classify',sev:'Thấp',route:'ops'});
  r.case&&r.case.wait==='ops'?pass('phân loại ⇒ chờ Purchasing & Sales Support Executive'):fail(JSON.stringify(r).slice(0,200));
  r=MAILS.slice().reverse().find(m=>/dam\.viet/.test(m.to||'')); r?pass('email giao việc tới Dam Viet'):fail('không có email tới Dam Viet');
  p=await open(b,'Dam Viet','dam.viet','staff',false,false);
  r=await p.evaluate(()=>!!document.getElementById('v240-cl')); r?pass('Dam Viet thấy nút Claim'):fail('không có nút Claim');
  await p.evaluate(id=>V240.open(id),c7.id); await p.waitForSelector('#v240-ov [data-a=report]',{timeout:10000});
  r=await p.evaluate(()=>document.querySelector('#v240-det').textContent);
  /MMHSOP_002/.test(r)&&/Purchasing & Sales Support/.test(r)?pass('hồ sơ ghi đúng luồng'):fail(r.slice(0,200));
  r=await p.evaluate(()=>document.querySelectorAll('#v240-det .tl li').length); r===5?pass('tiến độ 5 bước'):fail('số bước '+r);
  await p.fill('#v240-note','Đã gửi bù 1 vỉ cho NPP theo MMHSOP_002');
  await shot(p,'pss-mmhsop002.jpg','#v240-ov');
  await p.click('#v240-ov [data-a=report]'); await p.waitForTimeout(1200);
  r=await p.evaluate(()=>V240.state.one.case.wait); r==='done'?pass('báo kết quả ⇒ đóng hồ sơ'):fail(r);
  p._errs.length?fail('lỗi JS '+p._errs.join(' | ')):pass('không lỗi JS');
  await b.close(); srv.close();
  console.log(ok?'TẤT CẢ ĐẠT':'CÓ LỖI'); process.exit(ok?0:1);
})().catch(e=>{ console.error(e); process.exit(1); });
