/* v23.4 — Gantt ở Cập nhật công việc.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t234.js [--shots] */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs');
const root=path.join(__dirname,'..','..'), M=require(root+'/tools/guide/mock.js'), DATA=JSON.parse(JSON.stringify(require(root+'/tools/guide/rv_data.js')));
const OUT=process.env.OUT||(root+'/tools/guide/shots'); fs.mkdirSync(OUT,{recursive:true}); const SHOTS=process.argv.includes('--shots');
const http=require('http'), PORT=8877;
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end();} else {r.writeHead(200,{'Content-Type':TY[path.extname(f)]||'application/octet-stream'});r.end(d);} }); }).listen(PORT);
const SYN=(sel,toSel)=>`(function(){ var g=document.querySelector(${JSON.stringify(sel)}), t=document.querySelector(${JSON.stringify(toSel)}); var a=g.getBoundingClientRect(), c=t.getBoundingClientRect();
  var o={bubbles:true,cancelable:true,pointerId:7,button:0,isPrimary:true};
  g.dispatchEvent(new PointerEvent('pointerdown',Object.assign({clientX:a.x+5,clientY:a.y+8},o)));
  [0.3,0.6,1].forEach(function(f){ document.dispatchEvent(new PointerEvent('pointermove',Object.assign({clientX:a.x+5,clientY:a.y+8+(c.y+4-a.y-8)*f},o))); });
  document.dispatchEvent(new PointerEvent('pointerup',Object.assign({clientX:a.x+5,clientY:c.y+4},o))); })()`;
let fail=0; const ok=(c,m)=>{ console.log((c?'✓ ':'✗ ')+m); if(!c) fail++; };
(async()=>{ const b=await chromium.launch(); const errs=[];
  const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:SHOTS?2:1,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}); const p=await ctx.newPage();
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Giang'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1');
   localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.mmh.product',exp:Date.now()+90*864e5,user:{email:'mmh.product@x.com',local:'mmh.product',pic:'Giang',level:'lead',admin:true}})); });
  await p.clock.setFixedTime(new Date('2026-12-03T09:20:00+07:00')); await M.install(p,{noChecks:true,mkt:DATA});
  await p.goto('http://127.0.0.1:'+PORT+'/index.html'); await p.evaluate(()=>{ if(window.UPD) UPD.active=()=>[]; if(window.ASG) ASG.unseen=()=>[]; });
  await p.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block',null,{timeout:20000}); await p.waitForTimeout(3000);
  await p.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast{display:none!important}'});
  await p.evaluate(()=>{ switchTab('detail'); S.detailPics=[]; setDetailTime('all'); renderDetail(); }); await p.waitForTimeout(1200);
  ok(await p.evaluate(()=>!!document.querySelector('#tab-detail .v222-vw .v234-gb')), 'có nút Gantt cạnh Danh sách · Lịch tháng');
  await p.evaluate(()=>document.querySelector('.v234-gb').click()); await p.waitForTimeout(800);
  let r=await p.evaluate(()=>({g:!!document.querySelector('#detail-list .v234'), k:document.querySelectorAll('.v234-r.k').length, s:document.querySelectorAll('.v234-r:not(.k):not(.v234-h)').length,
    b:document.querySelectorAll('.v234-b').length, now:!!document.querySelector('.v234-now'), list:[...document.querySelectorAll('#detail-list>.kt-panel,#detail-list .v229-grp')].filter(x=>x.offsetParent).length, on:document.querySelector('.v234-gb').classList.contains('on')}));
  ok(r.g && r.k>=2 && r.s>=2 && r.b>=4 && r.now && r.list===0 && r.on, 'Gantt: '+JSON.stringify(r));
  /* thanh đúng ngày: 21.2 Agenda + slide 01/12 → 06/12 */
  r=await p.evaluate(()=>{ const rows=[...document.querySelectorAll('.v234-r:not(.k)')]; const rw=rows.find(x=>/Agenda/.test(x.textContent)); if(!rw) return null; const b=rw.querySelector('.v234-b'); return {w:Math.round(b.getBoundingClientRect().width), sc:localStorage.getItem('mmh_v234_sc')||'week'}; });
  ok(r && r.w>=6*15-2 && r.w<=6*15+2, 'thanh 01/12 → 06/12 dài 6 ngày ở chế độ Tuần '+JSON.stringify(r));
  if(SHOTS) await p.screenshot({path:OUT+'/v234_week.png'});
  for(const sc of ['day','month']){ await p.evaluate(s=>V234.sc(s),sc); await p.waitForTimeout(400);
    const n=await p.evaluate(()=>document.querySelectorAll('.v234-h2 span').length); ok(n>=1, 'chế độ '+sc+': '+n+' ô tiêu đề');
    if(SHOTS) await p.screenshot({path:OUT+'/v234_'+sc+'.png'}); }
  await p.evaluate(()=>V234.sc('week'));
  await p.evaluate(()=>document.querySelector('.v234-r:not(.k):not(.v234-h) .v234-b').click()); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!!document.getElementById('q10-st')||!!document.querySelector('.modal-box')), 'bấm thanh sub-task ⇒ mở Cập nhật nhanh');
  await p.evaluate(()=>closeModal()); await p.waitForTimeout(300);
  await p.evaluate(()=>document.querySelector('.v234-r.k .nm').click()); await p.waitForTimeout(400);
  ok(await p.evaluate(()=>!!document.querySelector('.v229-kbox')), 'bấm tên Key task ⇒ hộp Key task');
  await p.evaluate(()=>closeModal()); await p.waitForTimeout(300);
  const before=await p.evaluate(()=>document.querySelectorAll('.v234-r:not(.k)').length);
  await p.evaluate(()=>V234.all(true)); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>document.querySelectorAll('.v234-r:not(.k):not(.v234-h)').length)===0 && before>0, 'Thu gọn ⇒ chỉ còn Key task');
  await p.evaluate(()=>V234.all(false)); await p.waitForTimeout(300);
  /* lọc người vẫn áp dụng */
  await p.evaluate(()=>{ S.detailPics=['Giang']; renderDetail(); }); await p.waitForTimeout(800);
  r=await p.evaluate(()=>[...document.querySelectorAll('.v234-r:not(.k):not(.v234-h) .pc')].map(x=>x.textContent));
  ok(r.length>=1 && r.every(x=>x==='Giang'), 'lọc Nhân sự Giang ⇒ Gantt chỉ sub-task của Giang '+r.join(','));
  await p.evaluate(()=>{ S.detailPics=[]; renderDetail(); }); await p.waitForTimeout(500);
  await p.evaluate(()=>V222.list()); await p.waitForTimeout(600);
  r=await p.evaluate(()=>({g:!!document.querySelector('#detail-list .v234'), p:[...document.querySelectorAll('#detail-list .kt-panel')].filter(x=>x.offsetParent).length}));
  ok(!r.g && r.p>=1, 'bấm Danh sách ⇒ về danh sách '+JSON.stringify(r));
  ok(!errs.length, 'không lỗi trang '+errs.join(' ; '));
  await b.close(); srv.close(); process.exit(fail?1:0);
})();
