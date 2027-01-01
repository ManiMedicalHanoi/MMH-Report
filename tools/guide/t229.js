/* v22.9 — hộp Key task, nhóm theo loại việc + thu gọn ở Cập nhật công việc, Tổng quan: Key task cần theo dõi.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t229.js [--shots] */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs');
const root=path.join(__dirname,'..','..'), M=require(root+'/tools/guide/mock.js'), DATA=JSON.parse(JSON.stringify(require(root+'/tools/guide/rv_data.js')));
const OUT=process.env.OUT||(root+'/tools/guide/shots'); fs.mkdirSync(OUT,{recursive:true}); const SHOTS=process.argv.includes('--shots');
const http=require('http'), PORT=8875;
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
  /* ② Cập nhật công việc */
  await p.evaluate(()=>{ switchTab('detail'); }); await p.waitForTimeout(1500);
  let r=await p.evaluate(()=>({grp:[...document.querySelectorAll('#detail-list .v229-gh .tn')].map(x=>x.textContent), tools:!!document.querySelector('.v229-tools'),
    al:[...document.querySelectorAll('#detail-list .kt-head')].slice(0,4).map(h=>Math.round(h.querySelector('.kt-namecell').getBoundingClientRect().left))}));
  ok(r.grp.length>=2 && r.tools && await p.evaluate(()=>![...document.getElementById('detail-list').children].some(c=>c.classList.contains('kt-panel'))), 'Cập nhật công việc: nhóm theo loại việc '+r.grp.join(' | '));
  ok(new Set(r.al).size===1, 'tên Key task thẳng lề trái (x = '+r.al.join(',')+')');
  await p.evaluate(()=>{ S.detailPics=[]; renderDetail(); }); await p.waitForTimeout(800);
  r=await p.evaluate(()=>{ const L=el=>Math.round(el.getBoundingClientRect().left);
    const hd=[...document.querySelectorAll('#detail-colhead>span')], th=document.querySelector('#detail-colhead .v229-th');
    const kt=[...document.querySelectorAll('#detail-list .kt-head>.v229-type')].map(L), st=[...document.querySelectorAll('#detail-list .sr-main:not(.has-pri)>.v229-type')].map(L);
    const kn=[...document.querySelectorAll('#detail-list .kt-head>.kt-namecell')].map(L), sn=[...document.querySelectorAll('#detail-list .sr-main:not(.has-pri)>.sr-namewrap')].map(L);
    const pic=document.querySelector('#detail-list .kt-head .picx-pop'), av=document.querySelector('#detail-list .kt-head .picx-av');
    return {th:th&&L(th), kt:[...new Set(kt)], st:[...new Set(st)], kn:[...new Set(kn)], sn:[...new Set(sn)], name:th&&L(hd[hd.indexOf(th)+1]),
      pic:pic&&pic.textContent, picVis:pic&&getComputedStyle(pic).opacity, av:av&&getComputedStyle(av).display,
      tag:document.querySelectorAll('#detail-list .kt-namecell .kt-type-tag').length, pics:[...document.querySelectorAll('#detail-list .kt-pics')].filter(x=>x.offsetWidth).length}; });
  ok(r.th && r.kt.length===1 && r.kt[0]===r.th && (!r.st.length || Math.abs(r.st[0]-r.th)<=1), 'cột Loại việc thẳng hàng tiêu đề (cả sub-task) '+JSON.stringify([r.th,r.kt,r.st]));
  ok(r.kn.length===1 && r.kn[0]===r.name && (!r.sn.length||Math.abs(r.sn[0]-r.name)<=1), 'cột tên Key task / sub-task thẳng hàng '+JSON.stringify([r.name,r.kn,r.sn]));
  r.sd=await p.evaluate(()=>{ const L=el=>Math.round(el.getBoundingClientRect().left); const th=document.querySelector('#detail-colhead .v233-th');
    return {th:th&&L(th), k:[...new Set([...document.querySelectorAll('#detail-list .kt-head>.v233-sd')].map(L))], s:[...new Set([...document.querySelectorAll('#detail-list .sr-main:not(.has-pri)>.v233-sd')].map(L))],
      st:document.querySelectorAll('#detail-list .v232-st').length, txt:(document.querySelector('#detail-list .sr-main>.v233-sd')||{}).textContent}; });
  ok(r.sd.th && r.sd.k.length===1 && r.sd.k[0]===r.sd.th && (!r.sd.s.length || r.sd.s[0]===r.sd.th) && r.sd.st===0 && /\d\d\/\d\d/.test(r.sd.txt||''), 'cột Bắt đầu riêng, thẳng hàng tiêu đề '+JSON.stringify(r.sd));
  ok(r.pic && r.picVis==='1' && r.av==='none', 'PIC ghi tên ('+r.pic+'), không vòng tròn màu');
  ok(r.tag===0 && r.pics===0, 'không còn nhãn loại trong ô tên, không còn vòng tròn người tham gia');
  if(SHOTS) await p.screenshot({path:OUT+'/v229_detail.png'});
  await p.evaluate(()=>{ const k=S.keyTasks.find(k=>String(k.no)===document.querySelector('#detail-list .kt-head .kt-title.v229-open').closest('.kt-panel').getAttribute('data-kno')); const s=(k.subs||[]).find(s=>!s.__isKeyRow); if(s) s.result='Đã gửi bản nháp cho chị Tuyên, chờ góp ý.\nLink: https://docs.google.com/x'; });
  await p.evaluate(()=>document.querySelector('#detail-list .kt-head .kt-title.v229-open').click()); await p.waitForTimeout(500);
  r=await p.evaluate(()=>{ const m=document.querySelector('.modal-box.v229-wide'); const R=[...document.querySelectorAll('.v229-sr:not(.hd) .rs,.v270-r .w:nth-child(2)')].map(e=>({t:(e.querySelector('textarea')||{}).value||e.textContent,a:!!e.querySelector('a')})).find(x=>/bản nháp/.test(x.t))||{}; return {w:m&&Math.round(m.getBoundingClientRect().width), rs:R.t, a:R.a}; });
  ok(r.w>=1100 && /bản nháp/.test(r.rs||'') && r.a, 'hộp Key task rộng ('+r.w+'px), sub-task có cột Kết quả + link');
  ok(await p.evaluate(()=>!!document.querySelector('.v229-kbox')), 'bấm tên Key task ở Cập nhật công việc ⇒ mở riêng hộp Key task');
  if(SHOTS){ const m=await p.$('.modal-box'); await m.screenshot({path:OUT+'/v229_key2.png'}); }
  /* v23.2: sắp xếp trong hộp Key task */
  r=await p.evaluate(()=>[...document.querySelectorAll('.v229-sr.hd .v232-sh')].map(x=>x.textContent));
  ok(r.length===3 && r.some(x=>/Bắt đầu/.test(x)), 'hộp Key task: cột Bắt đầu, 3 cột sắp xếp '+r.join(' | '));
  await p.evaluate(()=>V229.msort('due')); await p.waitForTimeout(200); await p.evaluate(()=>V229.msort('due')); await p.waitForTimeout(200);
  r=await p.evaluate(()=>[...document.querySelectorAll('.v229-sr:not(.hd),.v270-r')].map(x=>{ const e=x.querySelector('[data-f=due]'); return e?(e.value?e.value.slice(5).split('-').reverse().join('/'):'—'):x.querySelectorAll('.dl')[1].textContent; }));
  ok(r.length<2 || r.every((x,i)=>!i||x==='—'||r[i-1]==='—'||x.split('/').reverse().join('')<=r[i-1].split('/').reverse().join('')), 'bấm Hạn 2 lần ⇒ hạn giảm dần '+r.join(','));
  await p.evaluate(()=>V229.msort('no'));
  await p.evaluate(()=>closeModal()); await p.waitForTimeout(300);
  const gord=()=>p.evaluate(()=>[...document.querySelectorAll('#detail-list .v229-grp')[0].querySelectorAll('.kt-panel[data-kno]')].map(x=>x.getAttribute('data-kno')));
  const g0=await gord();
  if(g0.length>=2){ await p.evaluate(SYN('.kt-panel[data-kno="'+g0[g0.length-1]+'"] .v224-kgrip','.kt-panel[data-kno="'+g0[0]+'"]')); await p.waitForTimeout(600);
    await p.evaluate(()=>renderDetail()); await p.waitForTimeout(500); const g1=await gord();
    ok(g1[0]===g0[g0.length-1], 'đang nhóm: kéo Key task lên đầu nhóm vẫn được, giữ sau khi vẽ lại ('+g1.join(',')+')');
    await p.evaluate(()=>V224.ordReset()); await p.waitForTimeout(400); }
  /* kéo sub-task bằng ô số thứ tự */
  const kp=await p.evaluate(()=>{ const pn=[...document.querySelectorAll('#detail-list .kt-panel[data-kno]')].find(x=>x.querySelectorAll('.sub-list>.sub-row').length>=2); return pn&&pn.getAttribute('data-kno'); });
  const so=()=>p.evaluate(k=>[...document.querySelectorAll('.kt-panel[data-kno="'+k+'"] .sub-list>.sub-row')].map(x=>x.id),kp);
  const s0=await so();
  if(s0.length>=2){ await p.evaluate(SYN('#'+s0[s0.length-1].replace('.','\\.')+' .sr-main>.sr-no','#'+s0[0].replace('.','\\.'))); await p.waitForTimeout(500);
    await p.evaluate(()=>renderDetail()); await p.waitForTimeout(500); const s1=await so();
    ok(s1[0]===s0[s0.length-1], 'kéo sub-task bằng ô số thứ tự ⇒ lên đầu, giữ sau khi vẽ lại ('+s1.join(',')+')'); }
  await p.evaluate(()=>V229.dsort('due')); await p.waitForTimeout(500);
  r=await p.evaluate(()=>{ const out=[]; document.querySelectorAll('#detail-list .sub-list').forEach(sl=>{ const d=[...sl.querySelectorAll(':scope>.sub-row')].map(x=>{ const s=findSub(x.id.slice(4)); return s?String(toISO(effDate(s))||'~'):'~'; }); out.push(d.join(',')); }); return out; });
  ok(r.every(x=>{ const a=x.split(','); return a.every((v,i)=>!i||a[i-1]<=v); }), 'Sắp xếp "Hạn gần nhất" ⇒ sub-task theo hạn tăng dần '+r.slice(0,3).join(' | '));
  if(SHOTS) await p.screenshot({path:OUT+'/v232_sort.png'});
  await p.evaluate(()=>V229.dsort('')); await p.waitForTimeout(400);
  await p.evaluate(()=>V229.allKeys(false)); await p.waitForTimeout(600);
  r=await p.evaluate(()=>document.querySelectorAll('#detail-list .kt-body.open').length);
  ok(r===0, 'Thu gọn tất cả ⇒ chỉ còn dòng Key task');
  if(SHOTS) await p.screenshot({path:OUT+'/v229_detail_gon.png'});
  await p.evaluate(()=>{ document.querySelector('#detail-list .v229-gh').click(); }); await p.waitForTimeout(200);
  r=await p.evaluate(()=>{ const g=document.querySelector('#detail-list .v229-grp'); return [g.classList.contains('open'), JSON.parse(localStorage.getItem('mmh_v229_gc')||'{}')]; });
  ok(r[0]===false, 'bấm tên nhóm ⇒ thu gọn nhóm '+JSON.stringify(r[1]));
  await p.evaluate(()=>{ document.querySelector('#detail-list .v229-gh').click(); });
  /* ① sub-task ⇒ Key task */
  await p.evaluate(()=>{ window.canEditPic=()=>true; });   /* v26.1: chỉ PIC sửa được — mở quyền để thử ô kết quả */
  await p.evaluate(()=>{ switchTab('calendar'); c10Open('21.2'); }); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!!document.querySelector('.q10-meta .v229-klink')), 'hộp Cập nhật nhanh: dòng 📂 Key task bấm được');
  await p.click('.q10-meta .v229-klink'); await p.waitForTimeout(500);
  r=await p.evaluate(()=>({t:(document.querySelector('.v229-kt')||{}).textContent||(document.querySelector('.v229-kbox [data-f=name]')||{}).value, rows:document.querySelectorAll('.v229-sr:not(.hd),.v270-r').length, pc:(document.querySelector('.v229-big .pc')||{}).textContent}));
  ok(r.t && r.rows>=1 && /%/.test(r.pc), 'hộp Key task: '+JSON.stringify(r));
  if(SHOTS){ const m=await p.$('.modal-box'); await m.screenshot({path:OUT+'/v229_key.png'}); }
  await p.evaluate(()=>{ window.__posts=[]; var _ap=window.apiPost; window.apiPost=function(b){ var x=_ap.apply(this,arguments); window.__posts.push(JSON.parse(JSON.stringify(b))); return x; }; });
  await p.fill('#v229-res','Đã chốt agenda, chờ duyệt slide'); await p.click('#v229-save'); await p.waitForTimeout(1500);
  r=await p.evaluate(()=>window.__posts.filter(x=>x.action==='updateResult').pop());
  ok(r && /Đã chốt agenda/.test(r.result), 'lưu kết quả Key task ⇒ updateResult '+(r&&r.no));
  await p.evaluate(()=>{ c10Open('21.2'); }); await p.waitForTimeout(300); await p.click('.q10-meta .v229-klink'); await p.waitForTimeout(400);
  await p.evaluate(()=>document.querySelector('.v229-sr:not(.hd),.v270-r .op').click()); await p.waitForTimeout(500);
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
