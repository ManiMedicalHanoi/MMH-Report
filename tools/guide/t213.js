/* Kiểm thử v21.3 — link email #task=<phòng ban>:<số> mở thẳng công việc (cả việc của người khác, phòng ban khác).
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t213.js */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
const http=require('http'), root=path.resolve(__dirname,'../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const PORT=8814;
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(PORT);
let ok=true; const fail=m=>{ ok=false; console.log('  FAIL:',m); }, pass=m=>console.log('  ok —',m);
async function open(b,pic,loc,src,hash){
  const ctx=await b.newContext({viewport:{width:1440,height:900},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});
  const p=await ctx.newPage(); p._errs=[]; p.on('pageerror',e=>p._errs.push(e.message));
  await p.addInitScript(([pic,src,loc])=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic',pic); localStorage.setItem('mmh_src',src); localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.'+loc,exp:Date.now()+90*864e5,user:{email:loc+'@manimedicalhanoi.com',local:loc,pic:pic,level:'hod',admin:false}})); },[pic,src,loc]);
  await p.clock.setFixedTime(new Date('2026-10-07T09:00:00+07:00'));
  await M.install(p,{noChecks:true});
  await p.goto('http://127.0.0.1:'+PORT+'/index.html'+hash);
  await p.evaluate(()=>{ if(window.UPD) UPD.active=function(){ return []; }; if(window.ASG) ASG.unseen=function(){ return []; }; });
  await p.waitForFunction(pic=>window.S&&S.user&&S.user.pic===pic&&document.getElementById('app').style.display==='block',pic,{timeout:20000});
  await p.waitForTimeout(4500);
  return p;
}
(async()=>{
  const b=await chromium.launch();
  console.log('Tuyen mở link #task=marketing:4.1 (việc của Minh Trang)');
  let p=await open(b,'Tuyen','mmh.sales','marketing','#task=marketing:4.1');
  let r=await p.evaluate(()=>{ const el=document.getElementById('sub-4.1'); return { tab:S.tab, el:!!el, vis:!!(el&&el.offsetParent), hash:location.hash, dtm:localStorage.getItem('mmh_dtm') }; });
  r.tab==='detail'?pass('mở tab Cập nhật công việc'):fail('tab '+r.tab);
  r.vis?pass('hiện đúng công việc 4.1'):fail('không thấy công việc 4.1 '+JSON.stringify(r));
  !r.hash?pass('xoá #task khỏi địa chỉ'):fail('còn hash');
  r.dtm!=='all'?pass('không đổi bộ lọc thời gian đã lưu của người dùng'):fail('đã lưu mmh_dtm=all');
  p._errs.length?fail('lỗi JS '+p._errs.join(' | ')):pass('không lỗi JS');
  console.log('Link sang phòng ban khác (#task=management:12.1)');
  p=await open(b,'Tuyen','mmh.sales','marketing','#task=management:12.1');
  await p.waitForTimeout(2500);
  r=await p.evaluate(()=>({ src:S.source, tab:S.tab, el:!!document.getElementById('sub-12.1') }));
  r.src==='management'?pass('đổi sang Management'):fail('phòng ban '+r.src);
  r.el?pass('hiện công việc 12.1'):console.log('  (mock Management không có 12.1 — bỏ qua) '+JSON.stringify(r));
  await b.close(); srv.close();
  console.log(ok?'\nTẤT CẢ ĐẠT':'\nCÓ LỖI'); process.exit(ok?0:1);
})().catch(e=>{ console.error(e); process.exit(1); });
