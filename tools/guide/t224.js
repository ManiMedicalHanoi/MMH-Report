/* v22.4 — Lịch theo giờ (Ngày · Tuần theo giờ), sự kiện MKT trên lịch, ô Giờ làm, kéo thả đổi vị trí Key task / sub-task.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t224.js [--shots] */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs');
const root=path.join(__dirname,'..','..'), M=require(root+'/tools/guide/mock.js'), DATA=JSON.parse(JSON.stringify(require(root+'/tools/guide/rv_data.js')));
/* gắn giờ cho vài việc của Giang trong tuần 30/11 – 06/12 */
(function(){ const T={'20.5':'09:00-10:30','21.2':'14:00-15:00','22.1':'10:00-11:30'}; DATA.forEach(k=>(k.subs||[]).forEach(s=>{ if(T[s.no]){ s.tm=T[s.no]; s.start='2026-12-03'; } })); })();
const http=require('http'), PORT=8864, SHOTS=process.argv.includes('--shots');
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end();} else {r.writeHead(200,{'Content-Type':TY[path.extname(f)]||'application/octet-stream'});r.end(d);} }); }).listen(PORT);
const SYN=(sel,toSel)=>`(function(){ var g=document.querySelector(${JSON.stringify(sel)}), t=document.querySelector(${JSON.stringify(toSel)}); var a=g.getBoundingClientRect(), c=t.getBoundingClientRect();
  var o={bubbles:true,cancelable:true,pointerId:7,button:0,isPrimary:true};
  g.dispatchEvent(new PointerEvent('pointerdown',Object.assign({clientX:a.x+5,clientY:a.y+8},o)));
  [0.3,0.6,1].forEach(function(f){ document.dispatchEvent(new PointerEvent('pointermove',Object.assign({clientX:a.x+5,clientY:a.y+8+(c.y+4-a.y-8)*f},o))); });
  document.dispatchEvent(new PointerEvent('pointerup',Object.assign({clientX:a.x+5,clientY:c.y+4},o))); })()`;
let fail=0; const ok=(c,m)=>{ console.log((c?'✓ ':'✗ ')+m); if(!c) fail++; };
(async()=>{ const b=await chromium.launch(); const errs=[];
 for(const mob of [0,1]){
  const ctx=await b.newContext(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:SHOTS?2:1,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}:{viewport:{width:1440,height:900},deviceScaleFactor:SHOTS?2:1,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}); const p=await ctx.newPage();
  p.on('pageerror',e=>errs.push((mob?'[m] ':'[d] ')+e.message));
  await p.addInitScript(()=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Giang'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1'); localStorage.setItem('mmh_v229_grp','0');
   localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.mmh.product',exp:Date.now()+90*864e5,user:{email:'mmh.product@x.com',local:'mmh.product',pic:'Giang',level:'lead',admin:true}})); });
  await p.clock.setFixedTime(new Date('2026-12-03T09:20:00+07:00')); await M.install(p,{noChecks:true,mkt:DATA});
  await p.goto('http://127.0.0.1:'+PORT+'/index.html'); await p.evaluate(()=>{ if(window.UPD) UPD.active=()=>[]; if(window.ASG) ASG.unseen=()=>[]; });
  await p.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block',null,{timeout:20000}); await p.waitForTimeout(3000);
  await p.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast{display:none!important}'});
  const tag=mob?'[điện thoại] ':'[máy tính] ';
  await p.evaluate(()=>{ window.__posts=[]; var _ap=window.apiPost; window.apiPost=function(b){ var r=_ap.apply(this,arguments); window.__posts.push(JSON.parse(JSON.stringify(b))); return r; }; });
  /* ── Lịch: chế độ Ngày ── */
  await p.evaluate(()=>{ switchTab('calendar'); C10.pics=['Giang']; C10.ref=new Date('2026-12-03T00:00:00'); c10View('day'); }); await p.waitForTimeout(1200);
  let r=await p.evaluate(()=>({seg:[...document.querySelectorAll('#tab-calendar .c10-seg button')].map(x=>x.textContent).join('|'), grid:!!document.querySelector('.v224-tg.dy'),
    its:[...document.querySelectorAll('.v224-it')].map(x=>x.getAttribute('data-tno')+'@'+x.querySelector('.tt').textContent), free:(document.querySelector('.v224-free')||{}).textContent||'', now:!!document.querySelector('.v224-now'),
    h2:document.querySelector('#tab-calendar .c10-head h2').textContent, ev:document.querySelectorAll('.v224-ad .v224-evc').length}));
  ok(/^Ngày\|Tuần\|Tháng\|Danh sách$/.test(r.seg), tag+'nút chế độ: '+r.seg);
  ok(r.grid && r.its.length===3, tag+'Ngày: lưới giờ có 3 việc có giờ ('+r.its.join(', ')+')');
  ok(/09:00–10:30/.test(r.its.join()) && /Trống:/.test(r.free) && /11:30–14:00/.test(r.free), tag+'giờ trống trong ngày: '+r.free);
  ok(r.now && /03\/12/.test(r.h2), tag+'vạch giờ hiện tại + tiêu đề ngày ('+r.h2+')');
  if(SHOTS && !mob){ fs.mkdirSync(root+'/tools/guide/shots',{recursive:true}); await p.screenshot({path:root+'/tools/guide/shots/v224_day.png'}); }
  /* bấm 1 thẻ ⇒ Cập nhật nhanh có ô Giờ làm (đúng giờ) */
  await p.evaluate(()=>{ const it=[...document.querySelectorAll('.v224-it')].find(x=>x.getAttribute('data-tno')==='20.5'); const bx=it.getBoundingClientRect(); it.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:bx.x+5,clientY:bx.y+5,pointerId:1})); it.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,clientX:bx.x+5,clientY:bx.y+5,pointerId:1})); });
  await p.waitForTimeout(500);
  r=await p.evaluate(()=>({a:(document.getElementById('v224-ta')||{}).value, b:(document.getElementById('v224-tb')||{}).value}));
  ok(r.a==='09:00' && r.b==='10:30', tag+'Cập nhật nhanh có ô Giờ làm 09:00 – 10:30');
  await p.fill('#v224-ta','08:30'); await p.fill('#v224-tb','09:45'); await p.click('#q10-save'); await p.waitForTimeout(2200);
  r=await p.evaluate(()=>({post:window.__posts.filter(x=>/update/.test(x.action)&&x.no==='20.5').map(x=>x.tm).pop(), tm:findSub('20.5').tm}));
  ok(r.post==='08:30-09:45' && r.tm==='08:30-09:45', tag+'Lưu ⇒ gửi tm 08:30-09:45, lịch đổi ngay ('+r.post+')');
  /* kéo thẻ 22.1 xuống 1 giờ */
  if(!mob){ const it=await p.$('.v224-it[data-tno="22.1"]'), bx=await it.boundingBox();
    await p.mouse.move(bx.x+20,bx.y+8); await p.mouse.down(); await p.mouse.move(bx.x+20,bx.y+30,{steps:4}); await p.mouse.move(bx.x+20,bx.y+8+46,{steps:6}); await p.mouse.up(); await p.waitForTimeout(700);
    r=await p.evaluate(()=>({tm:findSub('22.1').tm, post:window.__posts.filter(x=>x.no==='22.1').map(x=>x.tm).pop(), modal:!!document.querySelector('.modal-box')}));
    ok(r.tm==='11:00-12:30' && r.post==='11:00-12:30' && !r.modal, tag+'kéo thẻ xuống 1 giờ ⇒ 11:00-12:30, không mở hộp ('+r.tm+')'); }
  /* bấm ô trống 15:30 ⇒ Thêm việc có sẵn giờ */
  await p.evaluate(()=>{ const col=document.querySelector('#v224-bd .v224-col'), h0=+col.getAttribute('data-h0'), rc=col.getBoundingClientRect(); const bd=document.getElementById('v224-bd');
    const y=rc.top+(15*60+35-h0)/60*46; col.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:rc.x+10,clientY:y})); });
  await p.waitForTimeout(500);
  r=await p.evaluate(()=>({a:(document.getElementById('v224-ta')||{}).value, b:(document.getElementById('v224-tb')||{}).value, st:(document.getElementById('c10a-start')||{}).value}));
  ok(r.a==='15:30' && r.b==='16:30' && r.st==='2026-12-03', tag+'bấm ô trống 15:30 ⇒ Thêm việc ngày 03/12, giờ 15:30 – 16:30');
  await p.fill('#c10a-name','Gọi NPP demo'); await p.fill('#c10a-type','Plan'); /* v26.6: Key task phải có loại */ await p.click('#c10a-save'); await p.waitForTimeout(900);
  r=await p.evaluate(()=>window.__posts.filter(x=>/^add/.test(x.action)).map(x=>(x.keyTask||x.name)+'|'+x.tm).pop());
  ok(r==='Gọi NPP demo|15:30-16:30', tag+'thêm việc ⇒ gửi kèm tm ('+r+')');
  await p.evaluate(()=>{ try{ document.querySelectorAll('.ev-dlg,.rhk-ov').forEach(x=>x.remove()); closeModal(); }catch(_){} });
  /* Tuần theo giờ + sự kiện MKT */
  await p.evaluate(()=>{ C10.ref=new Date('2026-12-03T00:00:00'); c10View('tweek'); }); await p.waitForTimeout(800);
  r=await p.evaluate(()=>({cols:document.querySelectorAll('#v224-bd .v224-col').length, ev:[...document.querySelectorAll('.v224-ad .v224-evc')].map(x=>x.closest('[data-day]').getAttribute('data-day')).join(',')}));
  ok(mob ? r.cols===0 : r.cols===7, tag+(mob?'điện thoại: Tuần giữ dạng danh sách theo ngày (v22.8)':'Tuần theo giờ: 7 cột ngày'));
  ok(mob || /2026-12-04/.test(r.ev), tag+'sự kiện MKT ở dải Cả ngày ('+r.ev+')');
  if(SHOTS) await p.screenshot({path:root+'/tools/guide/shots/v224_week'+(mob?'_m':'')+'.png'});
  await p.evaluate(()=>{ [...document.querySelectorAll('.v224-ad .v224-evc, .c10-week .v224-evc')].find(x=>/Jizai/.test(x.textContent)).click(); }); await p.waitForTimeout(400);
  r=await p.evaluate(()=>{ const m=document.querySelector('.v224-evbox'); return m?m.textContent:''; });
  ok(/Jizai_Workshop/.test(r) && /Nam Dung/.test(r) && /Fixed/.test(r), tag+'bấm sự kiện ⇒ chi tiết (đối tác, trạng thái)');
  if(SHOTS && !mob) await p.screenshot({path:root+'/tools/guide/shots/v224_ev.png'});
  await p.evaluate(()=>closeModal());
  /* Tháng: sự kiện nhiều ngày hiện trên từng ngày; tắt được */
  await p.evaluate(()=>{ c10View('month'); }); await p.waitForTimeout(600);
  r=await p.evaluate(()=>['2026-12-10','2026-12-11','2026-12-12','2026-12-04'].map(d=>{ const c=document.querySelector('.c10-cal .dc[data-day="'+d+'"]'); return c?c.querySelectorAll('.v224-evc').length:-1; }));
  ok(r.every(x=>x>=1), tag+'Tháng: sự kiện hiện đủ các ngày ('+r.join(',')+')');
  if(SHOTS && !mob) await p.screenshot({path:root+'/tools/guide/shots/v224_month.png'});
  await p.evaluate(()=>V224.evToggle(false)); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>!document.querySelector('.c10-cal .v224-evc')), tag+'bỏ tích "Sự kiện MKT" ⇒ ẩn sự kiện');
  await p.evaluate(()=>V224.evToggle(true));
  /* Tuần (thẻ) vẫn chạy + có sự kiện */
  await p.evaluate(()=>{ c10View('week'); }); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!!document.querySelector('.v224-ad [data-day="2026-12-04"] .v224-evc, .c10-week .c10-wc[data-day="2026-12-04"] .v224-evc')), tag+'Tuần có sự kiện MKT');
  /* hộp Sửa sub-task có ô Giờ làm */
  await p.evaluate(()=>openEdit('21.2')); await p.waitForTimeout(300);
  r=await p.evaluate(()=>({a:(document.getElementById('v224-ta')||{}).value}));
  ok(r.a==='14:00', tag+'hộp Sửa sub-task có ô Giờ làm');
  await p.evaluate(()=>{ document.querySelector('.v224-tmx').click(); }); await p.click('#ed-save'); await p.waitForTimeout(600);
  r=await p.evaluate(()=>{ const x=window.__posts.filter(x=>x.no==='21.2').pop(); return x?JSON.stringify(x.tm):'none'; });
  ok(r==='""', tag+'bỏ giờ ⇒ gửi tm rỗng ('+r+')');
  /* huỷ hộp: không gửi giờ */
  await p.evaluate(()=>openEdit('22.2')); await p.waitForTimeout(300); await p.fill('#v224-ta','07:00');
  await p.evaluate(()=>{ document.querySelector('.modal-footer .btn-secondary').click(); }); await p.waitForTimeout(300);
  await p.evaluate(()=>{ apiPost({action:'updateSub',no:'22.2',status:'In Progress'}); }); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>window.__posts.filter(x=>x.no==='22.2').every(x=>x.tm===undefined)), tag+'bấm Huỷ ⇒ không gửi giờ');
  /* ── Cập nhật công việc: kéo đổi vị trí Key task ── */
  await p.evaluate(()=>{ switchTab('detail'); }); await p.waitForTimeout(800);
  const ord=()=>p.evaluate(()=>[...document.querySelectorAll('#detail-list .kt-panel[data-kno]')].map(x=>x.getAttribute('data-kno')));
  const o0=await ord(); r=await p.evaluate(()=>document.querySelectorAll('#detail-list .v224-kgrip').length);
  ok(r>=2 && o0.length>=2, tag+'Key task có nút kéo ⋮⋮ ('+r+') thứ tự '+o0.join(','));
  if(!mob && o0.length>=2){
    const last=o0[o0.length-1];
    await p.evaluate(SYN('.kt-panel[data-kno="'+last+'"] .v224-kgrip','.kt-panel[data-kno="'+o0[0]+'"]')); await p.waitForTimeout(500);
    const o1=await ord(); ok(o1[0]===last, tag+'kéo Key task '+last+' lên đầu ⇒ '+o1.join(','));
    await p.evaluate(()=>renderDetail()); await p.waitForTimeout(500);
    const o2=await ord(); ok(o2[0]===last && await p.evaluate(()=>!!document.querySelector('.v224-ordtip')), tag+'vẽ lại vẫn giữ thứ tự + có dải "Về thứ tự mặc định"');
    if(SHOTS){ await p.evaluate(()=>{ try{ document.querySelectorAll('.modal-close').forEach(b=>b.click()); if(window.closeModal) closeModal(); }catch(_){} document.querySelectorAll('[id*=dlx] , .dlx-ov').forEach(x=>{ if(x.style) x.style.display='none'; }); window.scrollTo(0,0); }); await p.waitForTimeout(200); await p.screenshot({path:root+'/tools/guide/shots/v224_detail.png'}); }
    await p.evaluate(()=>V224.ordReset()); await p.waitForTimeout(500);
    ok(JSON.stringify(await ord())===JSON.stringify(o0) && await p.evaluate(()=>!document.querySelector('.v224-ordtip')), tag+'Về thứ tự mặc định ⇒ như ban đầu');
    /* sub-task */
    const s0=await p.evaluate(()=>[...document.querySelectorAll('.kt-panel[data-kno="22"] .sub-row')].map(x=>x.id));
    const lo=s0[s0.length-1], hi=s0[0];
    if(lo&&hi&&lo!==hi){ await p.evaluate(SYN('#'+lo.replace('.','\\.')+' .v210-grip','#'+hi.replace('.','\\.'))); await p.waitForTimeout(400);
      const so=await p.evaluate(()=>[...document.querySelectorAll('.kt-panel[data-kno="22"] .sub-row')].map(x=>x.id));
      await p.evaluate(()=>renderDetail()); await p.waitForTimeout(300);
      const so2=await p.evaluate(()=>[...document.querySelectorAll('.kt-panel[data-kno="22"] .sub-row')].map(x=>x.id));
      ok(so[0]===lo && JSON.stringify(so)===JSON.stringify(so2), tag+'kéo sub-task '+lo+' lên đầu, giữ sau khi vẽ lại ('+so2.join(',')+')'); }
  }
  await ctx.close();
 }
 ok(!errs.length, 'không lỗi trang'+(errs.length?': '+errs.slice(0,5).join(' | '):''));
 await b.close(); srv.close(); console.log(fail?'\n✗ '+fail+' lỗi':'\n✓ Tất cả đạt'); process.exit(fail?1:0);
})();
