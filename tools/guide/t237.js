/* Kiểm thử v23.7 — link email duyệt có vé &lk= ⇒ tự đăng nhập đúng người, giữ #dlr= (không phải nhập mã).
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t237.js */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
const http=require('http'), root=path.resolve(__dirname,'../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const PORT=8837;
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(PORT);
let ok=true; const fail=m=>{ ok=false; console.log('  FAIL:',m); }, pass=m=>console.log('  ok —',m);
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function run(b, session, linkOk){
  const ctx=await b.newContext({viewport:{width:1440,height:900},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});
  const p=await ctx.newPage(); p._errs=[]; p.on('pageerror',e=>p._errs.push(e.message));
  await p.addInitScript(([session])=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_upd_seen_all','1');
    if(session) localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.'+session,exp:Date.now()+90*864e5,user:{email:session+'@manimedicalhanoi.com',local:session,pic:session==='nt.ha'?'Nguyen Ha':'Giang',level:'pic',admin:false}})); },[session]);
  await M.install(p,{noChecks:true});
  const calls=[];
  await p.route(/script\.google\.com.*action=rhAuthLink/, async rt=>{
    const u=new URL(rt.request().url()), cb=u.searchParams.get('callback'); calls.push(u.searchParams.get('lk'));
    const d=linkOk?{ok:true,token:'mocktk.nt.ha',exp:Date.now()+365*864e5,user:{email:'nt.ha@manimedicalhanoi.com',local:'nt.ha',pic:'Nguyen Ha',level:'director',admin:false}}:{ok:false,code:'EXPIRED',error:'Link đăng nhập trong email đã hết hạn (7 ngày).'};
    await rt.fulfill({status:200,contentType:'application/javascript',body:cb+'('+JSON.stringify(d)+')'});
  });
  const lk=b64({k:'lk',e:'nt.ha',s:1,i:1,x:2})+'.sig';
  await p.goto('http://127.0.0.1:'+PORT+'/index.html#dlr=management:DL2612140001&lk='+encodeURIComponent(lk));
  await p.waitForTimeout(9000);
  const r=await p.evaluate(()=>{ let t=null; try{ t=JSON.parse(localStorage.getItem('mmh_tk')||'null'); }catch(_){}
    return { hash:location.hash, who:t&&t.user&&t.user.pic, pic:localStorage.getItem('mmh_pic'), cover:!!document.getElementById('v237-lk'), gate:!!document.querySelector('#au-email'), pan:!!document.querySelector('#v210-ov.show'), hl:window.V210&&V210.hl||'' }; });
  return {p,ctx,r,calls};
}
(async()=>{
  const b=await chromium.launch();
  console.log('① Giám đốc chưa đăng nhập, bấm link có vé');
  let x=await run(b,null,true);
  x.calls.length===1?pass('gọi rhAuthLink 1 lần'):fail('rhAuthLink '+x.calls.length);
  x.r.who==='Nguyen Ha'?pass('đăng nhập Nguyen Ha'):fail('phiên '+JSON.stringify(x.r));
  (x.r.pan&&x.r.hl==='management:DL2612140001'&&!/lk=/.test(x.r.hash))?pass('mở hộp Chờ duyệt đúng yêu cầu, bỏ vé khỏi địa chỉ'):fail(JSON.stringify(x.r));
  !x.r.cover?pass('màn chờ đã tắt'):fail('màn chờ còn');
  x.p._errs.length?fail('lỗi JS '+x.p._errs.join(' | ')):pass('không lỗi JS'); await x.ctx.close();
  console.log('② Đã đăng nhập đúng người');
  x=await run(b,'nt.ha',true);
  !x.calls.length?pass('không gọi rhAuthLink'):fail('vẫn gọi'); (x.r.pan&&!/lk=/.test(x.r.hash))?pass('bỏ vé, mở hộp Chờ duyệt'):fail(JSON.stringify(x.r)); await x.ctx.close();
  console.log('③ Máy đang đăng nhập người khác (Giang) ⇒ đổi sang người duyệt');
  x=await run(b,'mmh.product',true);
  x.calls.length===1&&x.r.who==='Nguyen Ha'?pass('đổi phiên sang Nguyen Ha'):fail(JSON.stringify(x.r)); await x.ctx.close();
  console.log('④ Vé hết hạn');
  x=await run(b,null,false);
  !x.r.cover&&!/lk=/.test(x.r.hash)?pass('bỏ vé, về đăng nhập email'):fail(JSON.stringify(x.r));
  x.r.gate?pass('hiện màn đăng nhập email'):fail('không thấy màn đăng nhập'); await x.ctx.close();
  await b.close(); srv.close(); console.log(ok?'TẤT CẢ ĐẠT':'CÓ LỖI'); process.exit(ok?0:1);
})();
