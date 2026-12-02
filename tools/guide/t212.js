/* Kiểm thử v21.2 — cài Report Hub như ứng dụng (PWA): Chrome xác nhận cài được, service worker, nút Cài app (máy tính + điện thoại), hướng dẫn iPhone.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t212.js [--shots] */
const {chromium,devices}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
const http=require('http'), root=path.resolve(__dirname,'../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.jpg':'image/jpeg'};
const PORT=8813;
const srv=http.createServer((q,r)=>{ let u=decodeURIComponent(q.url.split('?')[0]); if(u.endsWith('/')) u+='index.html'; const f=path.join(root,u); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(PORT);
const SHOTS=process.argv.includes('--shots'), SH=path.join(root,'updates/v21.2'); if(SHOTS) fs.mkdirSync(SH,{recursive:true});
let ok=true; const fail=m=>{ ok=false; console.log('  FAIL:',m); }, pass=m=>console.log('  ok —',m);
async function open(b,opt){
  const ctx=await b.newContext(Object.assign({locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'},opt||{viewport:{width:1440,height:900}}));
  const p=await ctx.newPage(); p._errs=[]; p.on('pageerror',e=>p._errs.push(e.message));
  await p.addInitScript(()=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Giang'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.mmh.product',exp:Date.now()+90*864e5,user:{email:'mmh.product@manimedicalhanoi.com',local:'mmh.product',pic:'Giang',level:'staff',admin:false}})); });
  await p.clock.setFixedTime(new Date('2026-10-15T09:00:00+07:00'));   /* tránh popup hạn KPI (ngày 01–10) che nút */
  await M.install(p,{noChecks:true});
  await p.goto('http://localhost:'+PORT+'/');
  await p.evaluate(()=>{ if(window.UPD) UPD.active=function(){ return []; }; if(window.ASG) ASG.unseen=function(){ return []; }; });
  await p.waitForFunction(()=>window.S&&S.user&&S.user.pic==='Giang'&&document.getElementById('app').style.display==='block',null,{timeout:20000});
  await p.waitForTimeout(2500);
  await p.evaluate(()=>{ try{ closeModal(); }catch(_){} document.querySelectorAll('#kpn,#upd,#dl,#nt-letter,#rhn-toast,#asg').forEach(e=>{ e.style.display='none'; e.classList.remove('show'); }); });
  return p;
}
(async()=>{
  const b=await chromium.launch();
  console.log('Máy tính (Chrome)');
  let p=await open(b);
  const sw=await p.evaluate(async()=>{ const r=await navigator.serviceWorker.ready; return !!(r&&r.active); });
  sw?pass('service worker chạy'):fail('không có service worker');
  const cdp=await p.context().newCDPSession(p);
  const inst=await cdp.send('Page.getInstallabilityErrors');
  !inst.installabilityErrors.length?pass('Chrome xác nhận CÀI ĐƯỢC (không có lỗi installability)'):fail('lỗi cài: '+JSON.stringify(inst.installabilityErrors));
  const man=await cdp.send('Page.getAppManifest'); (man.errors||[]).length?fail('manifest lỗi '+JSON.stringify(man.errors)):pass('manifest hợp lệ');
  const btn=await p.evaluate(()=>{ const x=document.getElementById('v212-pwa'); return x&&x.offsetParent?x.textContent.trim():''; });
  /Cài app/.test(btn)?pass('nút "Cài app" trên thanh trên cùng'):fail('không có nút Cài app');
  await p.click('#v212-pwa'); await p.waitForTimeout(500);
  (await p.$('#v212-guide'))?pass('chưa có hộp cài của trình duyệt ⇒ hiện hướng dẫn'):fail('bấm Cài app không có gì');
  if(SHOTS){ await p.screenshot({path:path.join(SH,'caiapp-maytinh.jpg'),type:'jpeg',quality:82}); }
  await p.evaluate(()=>closeModal());
  await p.evaluate(()=>{ const u=document.querySelector('#topbar .tb-user'); if(u) u.click(); }); await p.waitForTimeout(300);
  (await p.$('#um-pop [data-pwa]'))?pass('menu tài khoản có "Cài app lên máy này"'):fail('menu tài khoản thiếu Cài app');
  p._errs.length?fail('lỗi JS '+p._errs.join(' | ')):pass('không lỗi JS');
  console.log('iPhone (Safari)');
  const b2=await (require('playwright').webkit).launch().catch(()=>null);
  const dev=devices['iPhone 13'];
  p=await open(b2||b, Object.assign({},dev,{locale:'vi-VN'}));
  const mb=await p.evaluate(()=>{ const x=document.getElementById('v212-pwa'); if(!x||!x.offsetParent) return 0; const r=x.getBoundingClientRect(); return r.right<=innerWidth?Math.round(r.width):0; });   /* v21.5: phải NẰM TRONG màn hình */
  mb?pass('điện thoại: nút Cài app (biểu tượng, rộng '+mb+'px)'):fail('điện thoại: không thấy nút Cài app');
  await p.evaluate(()=>MMHApp.install()); await p.waitForTimeout(500);
  const g=await p.evaluate(()=>{ const x=document.getElementById('v212-guide'); return x?x.textContent:''; });
  /Thêm vào MH chính/.test(g)?pass('iPhone ⇒ hướng dẫn Chia sẻ ▸ Thêm vào MH chính'):fail('iPhone: không có hướng dẫn ('+g.slice(0,60)+')');
  if(SHOTS){ await p.screenshot({path:path.join(SH,'caiapp-iphone.jpg'),type:'jpeg',quality:82}); }
  await b.close(); if(b2) await b2.close(); srv.close();
  console.log(ok?'\nTẤT CẢ ĐẠT':'\nCÓ LỖI'); process.exit(ok?0:1);
})().catch(e=>{ console.error(e); process.exit(1); });
