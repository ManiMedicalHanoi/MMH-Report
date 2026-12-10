/* v22.9 — hộp Key task, nhóm theo loại việc + thu gọn ở Cập nhật công việc, Tổng quan: Key task cần theo dõi.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t229.js [--shots] */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs');
const root=path.join(__dirname,'..','..'), M=require(root+'/tools/guide/mock.js'), DATA=JSON.parse(JSON.stringify(require(root+'/tools/guide/rv_data.js')));
const OUT=process.env.OUT||(root+'/tools/guide/shots'); fs.mkdirSync(OUT,{recursive:true}); const SHOTS=process.argv.includes('--shots');
const http=require('http'), PORT=8875;
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end();} else {r.writeHead(200,{'Content-Type':TY[path.extname(f)]||'application/octet-stream'});r.end(d);} }); }).listen(PORT);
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
  /* ② Cập nhật công việc */
  await p.evaluate(()=>{ switchTab('detail'); }); await p.waitForTimeout(1500);
  let r=await p.evaluate(()=>({grp:[...document.querySelectorAll('#detail-list .v229-gh .tn')].map(x=>x.textContent), tools:!!document.querySelector('.v229-tools'),
    al:[...document.querySelectorAll('#detail-list .kt-head')].slice(0,4).map(h=>Math.round(h.querySelector('.kt-namecell').getBoundingClientRect().left))}));
  ok(r.grp.length>=1 && r.tools, 'Cập nhật công việc: nhóm theo loại việc '+r.grp.join(' | '));
  ok(new Set(r.al).size===1, 'tên Key task thẳng lề trái (x = '+r.al.join(',')+')');
  await p.evaluate(()=>{ S.detailPics=[]; renderDetail(); }); await p.waitForTimeout(800);
  if(SHOTS) await p.screenshot({path:OUT+'/v229_detail.png'});
  await p.evaluate(()=>V229.allKeys(false)); await p.waitForTimeout(600);
  r=await p.evaluate(()=>document.querySelectorAll('#detail-list .kt-body.open').length);
  ok(r===0, 'Thu gọn tất cả ⇒ chỉ còn dòng Key task');
  if(SHOTS) await p.screenshot({path:OUT+'/v229_detail_gon.png'});
  await p.evaluate(()=>{ document.querySelector('#detail-list .v229-gh').click(); }); await p.waitForTimeout(200);
  r=await p.evaluate(()=>{ const g=document.querySelector('#detail-list .v229-grp'); return [g.classList.contains('open'), JSON.parse(localStorage.getItem('mmh_v229_gc')||'{}')]; });
  ok(r[0]===false, 'bấm tên nhóm ⇒ thu gọn nhóm '+JSON.stringify(r[1]));
  await p.evaluate(()=>{ document.querySelector('#detail-list .v229-gh').click(); });
  /* ① sub-task ⇒ Key task */
  await p.evaluate(()=>{ switchTab('calendar'); c10Open('21.2'); }); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!!document.querySelector('.q10-meta .v229-klink')), 'hộp Cập nhật nhanh: dòng 📂 Key task bấm được');
  await p.click('.q10-meta .v229-klink'); await p.waitForTimeout(500);
  r=await p.evaluate(()=>({t:(document.querySelector('.v229-kt')||{}).textContent, rows:document.querySelectorAll('.v229-sr:not(.hd)').length, pc:(document.querySelector('.v229-big .pc')||{}).textContent}));
  ok(r.t && r.rows>=1 && /%/.test(r.pc), 'hộp Key task: '+JSON.stringify(r));
  if(SHOTS){ const m=await p.$('.modal-box'); await m.screenshot({path:OUT+'/v229_key.png'}); }
  await p.evaluate(()=>{ window.__posts=[]; var _ap=window.apiPost; window.apiPost=function(b){ var x=_ap.apply(this,arguments); window.__posts.push(JSON.parse(JSON.stringify(b))); return x; }; });
  await p.fill('#v229-res','Đã chốt agenda, chờ duyệt slide'); await p.click('#v229-save'); await p.waitForTimeout(1500);
  r=await p.evaluate(()=>window.__posts.filter(x=>x.action==='updateResult').pop());
  ok(r && /Đã chốt agenda/.test(r.result), 'lưu kết quả Key task ⇒ updateResult '+(r&&r.no));
  await p.evaluate(()=>{ c10Open('21.2'); }); await p.waitForTimeout(300); await p.click('.q10-meta .v229-klink'); await p.waitForTimeout(400);
  await p.evaluate(()=>document.querySelector('.v229-sr:not(.hd)').click()); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!!document.getElementById('q10-st')||!!document.querySelector('.modal-box h3')), 'bấm 1 sub-task trong hộp Key task ⇒ mở Cập nhật nhanh sub-task');
  await p.evaluate(()=>closeModal());
  /* ③ Tổng quan */
  await p.evaluate(()=>{ switchTab('overview'); setDateMode('month'); }); await p.waitForTimeout(1200);
  r=await p.evaluate(()=>({h:(document.querySelector('.v229-ov h2')||{}).textContent, g:[...document.querySelectorAll('.v229-ov .v229-gh .tn')].map(x=>x.textContent), n:document.querySelectorAll('.v229-ov tr.r').length}));
  ok(r.h && r.g.length>=1 && r.n>=1, 'Tổng quan: '+JSON.stringify(r));
  if(SHOTS){ const s=await p.$('.v229-ov'); await s.scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await p.screenshot({path:OUT+'/v229_ov.png'}); }
  await p.evaluate(()=>document.querySelector('.v229-ov tr.r').click()); await p.waitForTimeout(400);
  ok(await p.evaluate(()=>!!document.querySelector('.v229-kbox')), 'bấm dòng ở Tổng quan ⇒ hộp Key task');
  ok(!errs.length, 'không lỗi trang '+errs.join(' ; '));
  await b.close(); srv.close(); process.exit(fail?1:0);
})();
