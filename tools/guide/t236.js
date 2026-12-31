/* v23.6 — Tiến độ công việc kiểu mới (Tổng quan · Gantt · Theo người) + kéo thả đổi ngày.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t236.js [--shots] */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs');
const root=path.join(__dirname,'..','..'), M=require(root+'/tools/guide/mock.js'), DATA=require(root+'/tools/guide/rv236_data.js');
const OUT=process.env.OUT||(root+'/tools/guide/shots'); fs.mkdirSync(OUT,{recursive:true}); const SHOTS=process.argv.includes('--shots');
const http=require('http'), PORT=8878;
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end();} else {r.writeHead(200,{'Content-Type':TY[path.extname(f)]||'application/octet-stream'});r.end(d);} }); }).listen(PORT);
let fail=0; const ok=(c,m)=>{ console.log((c?'✓ ':'✗ ')+m); if(!c) fail++; };
const ACT=[{time:'2026-12-10 16:20',pic:'Giang',type:'update',detail:'Cập nhật tiến độ 30% → 45%',keyTask:'20261219 Jizai_Workshop_Dr.Lam Dai Phong_Can Tho',subNo:'30.3'}];
(async()=>{ const b=await chromium.launch(); const errs=[], POSTS=[];
  const ctx=await b.newContext({serviceWorkers:'block',viewport:{width:1440,height:900},deviceScaleFactor:SHOTS?2:1,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}); const p=await ctx.newPage();
  p.on('pageerror',e=>errs.push(e.message));
  p.on('request',r=>{ if(!/script\.google\.com/.test(r.url())) return; const q=new URL(r.url()).searchParams, b=new URLSearchParams(r.postData()||''); const pl={}; for(const [k,v] of q) pl[k]=v; for(const [k,v] of b) pl[k]=v; if(/^update/.test(pl.action||'')) POSTS.push(pl); });
  await p.addInitScript(()=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Thuong'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1');
   localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.mmh.product',exp:Date.now()+90*864e5,user:{email:'mmh.product@x.com',local:'mmh.product',pic:'Thuong',level:'lead',admin:true}})); });
  await p.clock.setFixedTime(new Date('2026-12-11T09:20:00+07:00')); await M.install(p,{noChecks:true,mkt:JSON.parse(JSON.stringify(DATA))});
  await p.goto('http://127.0.0.1:'+PORT+'/index.html');
  await p.waitForTimeout(8000);   /* lần đăng nhập giả tải lại trang 1 lần */
  await p.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block',null,{timeout:20000});
  await p.evaluate(()=>{ if(window.UPD) UPD.active=()=>[]; if(window.ASG) ASG.unseen=()=>[]; }); await p.waitForTimeout(2500);
  await p.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast,#upd,#asg-pop{display:none!important}'});
  await p.evaluate(A=>{ window.canEditPic=()=>true; /* v26.1: chỉ PIC sửa được — bài thử kéo thả mở quyền */ S.activityLog=A; S.ganttPics=[]; S.ganttTypes=[]; localStorage.removeItem('mmh_v236_v'); setDateMode('month'); switchTab('gantt'); },ACT); await p.waitForTimeout(1200);
  /* 1. Tổng quan */
  let r=await p.evaluate(()=>({cards:document.querySelectorAll('.v236-card').length, rows:document.querySelectorAll('.v236-ov .r').length, lt:document.querySelectorAll('.v236-ov .v236-st.lt').length, now:!!document.querySelector('.v236-ov .v236-now'), first:(document.querySelector('.v236-ov .r .x')||{}).textContent}));
  ok(r.cards===5 && r.rows>=8 && r.lt>=2 && r.now && /Private Course/.test(r.first||''), 'Tổng quan: 5 thẻ số, Key task trễ xếp đầu '+JSON.stringify(r));
  if(SHOTS) await p.screenshot({path:OUT+'/v236_ov.png'});
  await p.evaluate(()=>document.querySelector('.v236-card.lt').click()); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>document.querySelectorAll('.v236-ov .r').length===2), 'bấm thẻ Trễ hạn ⇒ chỉ còn 2 Key task trễ');
  await p.evaluate(()=>document.querySelector('.v236-card.lt').click()); await p.waitForTimeout(300);
  await p.evaluate(()=>{ [...document.querySelectorAll('.v236-ov .r')].find(e=>/Workshop/.test(e.textContent)).querySelector('[data-a="tg"]').click(); }); await p.waitForTimeout(300);
  await p.evaluate(()=>{ [...document.querySelectorAll('.v236-ov .r.sub')].find(e=>/Agenda/.test(e.textContent)).click(); }); await p.waitForTimeout(400);
  r=await p.evaluate(()=>{ const pn=document.getElementById('v236-pn'); return pn&&{t:pn.querySelector('h3').textContent, warn:(pn.querySelector('.warn')||{}).textContent||''}; });
  ok(r && /Agenda/.test(r.t) && /đáng lẽ đạt/.test(r.warn), 'khung chi tiết: '+JSON.stringify(r));
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>/Bài đăng tuyển sinh đợt 2/.test(document.querySelector('#v236-pn h3').textContent)), '↓ chuyển sang việc kế tiếp');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>!document.getElementById('v236-pn')), 'Esc đóng khung chi tiết');
  /* 2. Gantt + kéo thả */
  await p.evaluate(()=>document.querySelector('[data-a="vw"][data-v="gt"]').click()); await p.waitForTimeout(500);
  r=await p.evaluate(()=>({g:document.querySelectorAll('.v236-gr.g').length, s:document.querySelectorAll('.v236-gr.s').length, dg:document.querySelectorAll('.v236-gb.dg').length, kd:document.querySelectorAll('.v236-dia.dg').length, done:document.querySelectorAll('.v236-gb.dn.dg').length}));
  ok(r.g>=8 && r.s>=25 && r.dg>=10 && r.kd>=5 && r.done===0, 'Gantt: nhóm theo Key task, thanh kéo được (việc Xong không kéo) '+JSON.stringify(r));
  if(SHOTS) await p.screenshot({path:OUT+'/v236_gt.png'});
  const barOf=nm=>p.evaluate(nm=>{ const row=[...document.querySelectorAll('.v236-gr.s')].find(e=>e.querySelector('.x').textContent===nm); const b=row.querySelector('.v236-gb.dg'); b.scrollIntoView({block:'center',inline:'center'}); const c=b.getBoundingClientRect(); return {x:c.x,y:c.y,w:c.width,h:c.height}; },nm);
  const drag=async(x0,y,dx)=>{ await p.mouse.move(x0,y); await p.mouse.down(); for(const f of [0.25,0.5,0.75,1]) await p.mouse.move(x0+dx*f,y); await p.mouse.up(); await p.waitForTimeout(500); };
  /* 2a. dời sớm 2 ngày (Tuần = 16px/ngày) ⇒ ghi thẳng + Hoàn tác */
  POSTS.length=0; let bb=await barOf('Bảng giá Q2');
  await drag(bb.x+bb.w/2, bb.y+bb.h/2, -32);
  r=await p.evaluate(()=>{ const s=findSub('32.2'); return {start:toISO(s.start), due:toISO(effDate(s)), undo:document.getElementById('v236-undo').className}; });
  ok(r.start==='2026-12-02' && r.due==='2026-12-13' && r.undo==='on', 'kéo cả thanh sớm 2 ngày ⇒ 02/12 – 13/12, có Hoàn tác '+JSON.stringify(r));
  await p.waitForTimeout(1500);
  ok(POSTS.some(x=>x.action==='updateSub' && x.start==='2026-12-02' && x.revised==='2026-12-13'), 'gửi updateSub start + revised '+JSON.stringify(POSTS.slice(-1)));
  await p.evaluate(()=>document.querySelector('#v236-undo button').click()); await p.waitForTimeout(800);
  r=await p.evaluate(()=>{ const s=findSub('32.2'); return {start:toISO(s.start), due:toISO(effDate(s))}; });
  ok(r.start==='2026-12-04' && r.due==='2026-12-15', 'Hoàn tác ⇒ về 04/12 – 15/12 '+JSON.stringify(r));
  /* 2b. kéo mép phải muộn 3 ngày ⇒ cần duyệt ⇒ hộp Xin gia hạn điền sẵn, hạn chưa đổi */
  await p.waitForTimeout(800); POSTS.length=0; bb=await barOf('Bảng giá Q2');
  await drag(bb.x+bb.w-3, bb.y+bb.h/2, 48);
  r=await p.evaluate(()=>({modal:!!document.getElementById('v210-due'), val:(document.getElementById('v210-due')||{}).value, due:toISO(effDate(findSub('32.2')))}));
  ok(r.modal && r.val==='2026-12-18' && r.due==='2026-12-15', 'dời hạn muộn hơn ⇒ hộp Xin gia hạn 18/12, hạn giữ 15/12 '+JSON.stringify(r));
  if(SHOTS){ await p.waitForTimeout(300); await p.screenshot({path:OUT+'/v236_dlx.png'}); }
  await p.evaluate(()=>closeModal()); await p.waitForTimeout(400);
  /* 2c. kéo ◆ hạn Key task sớm 2 ngày */
  await p.waitForTimeout(800); POSTS.length=0;
  bb=await p.evaluate(()=>{ const d=document.querySelector('.v236-dia.dg[data-no="32"]'); d.scrollIntoView({block:'center',inline:'center'}); const c=d.getBoundingClientRect(); return {x:c.x+c.width/2,y:c.y+c.height/2}; });
  await drag(bb.x, bb.y, -32);
  r=await p.evaluate(()=>{ const k=S.keyTasks.find(x=>String(x.no)==='32'); return toISO(effDate(k)); }); await p.waitForTimeout(1500);   /* máy chủ giả không lưu hạn Key task ⇒ kiểm ngay sau khi thả */
  ok(r==='2026-12-22' && POSTS.some(x=>x.action==='updateKey' && (x.planned==='2026-12-22'||x.revised==='2026-12-22')), 'kéo ◆ ⇒ hạn Key task 22/12, gửi updateKey '+r);
  /* 2d. bấm (không kéo) vẫn mở chi tiết */
  bb=await barOf('Agenda + slide bài giảng'); await p.mouse.click(bb.x+bb.w/2, bb.y+bb.h/2); await p.waitForTimeout(400);
  ok(await p.evaluate(()=>/Agenda/.test((document.querySelector('#v236-pn h3')||{}).textContent||'')), 'bấm thanh (không kéo) ⇒ mở khung chi tiết');
  if(SHOTS) await p.screenshot({path:OUT+'/v236_gt_pn.png'});
  await p.keyboard.press('Escape');
  /* 3. Theo người: kéo thẻ */
  await p.evaluate(()=>document.querySelector('[data-a="vw"][data-v="pp"]').click()); await p.waitForTimeout(500);
  r=await p.evaluate(()=>({rows:document.querySelectorAll('.v236-pp .v236-gr.p').length, over:[...document.querySelectorAll('.v236-pp .v236-st.lt')].map(e=>e.textContent)}));
  ok(r.rows>=6 && r.over.length>=1, 'Theo người: '+JSON.stringify(r));
  if(SHOTS) await p.screenshot({path:OUT+'/v236_pp.png'});
  await p.waitForTimeout(800); POSTS.length=0;
  bb=await p.evaluate(()=>{ const c=[...document.querySelectorAll('.v236-pb2.dg')].find(e=>/Đối chiếu ngân sách/.test(e.textContent)).getBoundingClientRect(); return {x:c.x,y:c.y,w:c.width,h:c.height}; });
  await drag(bb.x+bb.w/2, bb.y+bb.h/2, -34); await p.waitForTimeout(1200);
  r=await p.evaluate(()=>{ const s=findSub('34.2'); return {start:toISO(s.start), due:toISO(effDate(s))}; });
  ok(r.start==='2026-12-11' && r.due==='2026-12-15', 'Theo người: kéo thẻ sớm 1 ngày ⇒ 11/12 – 15/12 '+JSON.stringify(r));
  /* 4. Kiểu cũ ⇄ kiểu mới */
  await p.evaluate(()=>document.querySelector('.v236-old').click()); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!!document.querySelector('#tab-gantt .gantt-wrap') && !!document.querySelector('.v236-back')), 'Kiểu cũ hiện lại Gantt cũ + nút quay lại');
  await p.evaluate(()=>document.querySelector('.v236-back').click()); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!!document.querySelector('#tab-gantt .v236-top')), 'bấm "Xem Tiến độ kiểu mới" ⇒ về kiểu mới');
  /* 5. điện thoại: thẻ, không kéo */
  const m=await (await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:SHOTS?2:1,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'})).newPage();
  m.on('pageerror',e=>errs.push('mob: '+e.message));
  await m.addInitScript(()=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Thuong'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1');
   localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.mmh.product',exp:Date.now()+90*864e5,user:{email:'mmh.product@x.com',local:'mmh.product',pic:'Thuong',level:'lead',admin:true}})); });
  await m.clock.setFixedTime(new Date('2026-12-11T09:20:00+07:00')); await M.install(m,{noChecks:true,mkt:JSON.parse(JSON.stringify(DATA))});
  await m.goto('http://127.0.0.1:'+PORT+'/index.html'); await m.waitForTimeout(8000);
  await m.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block',null,{timeout:20000}); await m.waitForTimeout(2500);
  await m.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast,#upd,#asg-pop{display:none!important}'});
  await m.evaluate(()=>{ setDateMode('month'); switchTab('gantt'); }); await m.waitForTimeout(1000);
  r=await m.evaluate(()=>({cards:document.querySelectorAll('.v236-mc').length, want:V236.rows?0:0, dg:document.querySelectorAll('.dg').length, w:document.documentElement.scrollWidth}));
  ok(r.cards>=4 && r.dg===0 && r.w<=392, 'điện thoại: thẻ Key task, không có thanh kéo, không tràn ngang '+JSON.stringify(r));
  if(SHOTS) await m.screenshot({path:OUT+'/v236_mob.png'});
  ok(!errs.length, 'không lỗi JS '+errs.join(' | '));
  await b.close(); srv.close(); console.log(fail?'\n✗ '+fail+' lỗi':'\n✓ Tất cả đều đạt'); process.exit(fail?1:0);
})();
