/* Kiểm thử v22.3 — nút báo cáo tháng cho nhân viên + việc app Sự kiện / bài đăng (E: · H:) không tính quá hạn.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t223.js */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
const http=require('http'), root=path.resolve(__dirname,'../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const PORT=8816;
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
  console.log('Minh Trang (nhân viên) mở Báo cáo tháng');
  let p=await open(b,'Minh Trang','mmh.admin','marketing','');
  await p.evaluate(()=>switchTab('month')); await p.waitForTimeout(1500);
  let n=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>/openSendMonth/.test(x.getAttribute('onclick')||'')&&x.offsetParent).length);
  n?pass('thấy nút Xuất PDF báo cáo tháng'):fail('không thấy nút');
  await p.evaluate(()=>openSendMonth()); await p.waitForTimeout(500);
  let o=await p.evaluate(()=>[...document.querySelectorAll('input[name=mopt]')].map(x=>x.value).join(','));
  o==='self,dept,download'?pass('hộp gửi: '+o):fail('hộp gửi '+o);
  let r=await p.evaluate(()=>{ const old='2026-09-01';
    return { e:isOverdue({vSrc:'E:abc',planned:old,status:'To Do',pic:'Minh Trang'}), h:isOverdue({vSrc:'H:x',planned:old,status:'To Do',pic:'Minh Trang'}),
             m:isOverdue({vMeta:{s:'eventhub'},planned:old,status:'To Do',pic:'Minh Trang'}), n:isOverdue({planned:old,status:'To Do',pic:'Minh Trang'}) }; });
  (!r.e&&!r.h&&!r.m&&r.n)?pass('E: / H: / eventhub không quá hạn, việc thường vẫn quá hạn'):fail(JSON.stringify(r));
  p._errs.length?fail('lỗi trang: '+p._errs.slice(0,3).join(' | ')):pass('không lỗi trang');
  await b.close(); srv.close(); console.log(ok?'TẤT CẢ ĐẠT':'CÓ LỖI'); process.exit(ok?0:1);
})();
