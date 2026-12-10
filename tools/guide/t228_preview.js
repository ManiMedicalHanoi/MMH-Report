const {chromium}=require('playwright'), path=require('path'), fs=require('fs');
const root=path.join(__dirname,'..','..'), M=require(root+'/tools/guide/mock.js'), DATA=JSON.parse(JSON.stringify(require(root+'/tools/guide/rv_data.js')));
const OUT=process.env.OUT;
(function(){ const T={'21.2':['2026-12-03','09:00-10:30'],'22.1':['2026-12-03','16:00-17:00'],'22.2':['2026-12-03','10:45-11:30']};
 DATA.forEach(k=>(k.subs||[]).forEach(s=>{ if(T[s.no]){ s.start=T[s.no][0]; s.tm=T[s.no][1]; }
   if(s.no==='23.1'){ s.name=s.subTask='Họp nhóm Marketing tuần 49'; s.start='2026-12-03'; s.planned='2026-12-03'; s.revised=''; s.tm='14:00-15:00'; s.co=['Giang','Minh Trang','Trang']; } })); })();
const http=require('http'), PORT=8871;
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end();} else {r.writeHead(200,{'Content-Type':TY[path.extname(f)]||'application/octet-stream'});r.end(d);} }); }).listen(PORT);
let fail=0; const ok=(c,m)=>{ console.log((c?'✓ ':'✗ ')+m); if(!c) fail++; };
(async()=>{ const b=await chromium.launch(); const errs=[];
  const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:2,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}); const p=await ctx.newPage();
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Giang'); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1'); localStorage.setItem('mmh_c10_ev','0');
   localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.mmh.product',exp:Date.now()+90*864e5,user:{email:'mmh.product@x.com',local:'mmh.product',pic:'Giang',level:'lead',admin:true}})); });
  await p.clock.setFixedTime(new Date('2026-12-03T09:20:00+07:00')); await M.install(p,{noChecks:true,mkt:DATA});
  await p.goto('http://127.0.0.1:'+PORT+'/index.html'); await p.evaluate(()=>{ if(window.UPD) UPD.active=()=>[]; if(window.ASG) ASG.unseen=()=>[]; });
  await p.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block',null,{timeout:20000}); await p.waitForTimeout(3000);
  await p.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast{display:none!important}'});
  await p.evaluate(()=>{ window.__posts=[]; var _ap=window.apiPost; window.apiPost=function(b){ var r=_ap.apply(this,arguments); window.__posts.push(JSON.parse(JSON.stringify(b))); return r; }; });
  /* Giang là người cùng tham gia của việc 23.1 (PIC Thuong). Giả lập Giang là nhân viên (không quyền sửa việc người khác) */
  await p.evaluate(()=>{ window.canAssign=()=>false; window.canViewOthers=()=>false; switchTab('calendar'); C10.pics=null; C10.ref=new Date('2026-12-03T00:00:00'); c10View('week'); }); await p.waitForTimeout(1200);
  let r=await p.evaluate(()=>{ const col=document.querySelector('.c10-week .c10-wc[data-day="2026-12-03"]')||[...document.querySelectorAll('[data-day="2026-12-03"]')][0];
    return {cards:[...col.querySelectorAll('.c10-card[data-tno]:not(.ghost)')].map(c=>c.getAttribute('data-tno')+'@'+((c.querySelector('.v228-tm')||{}).textContent||'-')), co:!!col.querySelector('.v228-co')}; });
  ok(r.cards.length>=4, 'Tuần: thẻ ngày 03/12 theo thứ tự: '+r.cards.join(' | '));
  ok(r.co, 'thẻ việc chung có nhãn 👥');
  await p.screenshot({path:OUT+'/1_tuan.png'});
  const col=await p.$('.c10-week .c10-wc[data-day="2026-12-03"]'); if(col) await col.screenshot({path:OUT+'/1b_cot_ngay.png'});
  await p.evaluate(()=>c10View('tweek')); await p.waitForTimeout(800);
  await p.screenshot({path:OUT+'/2_tuan_theo_gio.png'});
  /* mở việc chung */
  await p.evaluate(()=>c10Open('23.1')); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!!document.querySelector('.v228-box')), 'mở việc chung ⇒ hộp Việc chung');
  await p.screenshot({path:OUT+'/3_hop_viec_chung.png'});
  await p.fill('#v228-res','Đã chốt kế hoạch tháng 12, biên bản: https://docs.google.com/document/d/x'); await p.click('#v228-ok'); await p.waitForTimeout(800);
  r=await p.evaluate(()=>window.__posts.filter(x=>x.no==='23.1').pop());
  ok(r && /Complet/.test(r.status) && r.pic==='Thuong' && !r.start, 'Hoàn thành ⇒ gửi '+JSON.stringify(r));
  /* Thuong (chủ trì) tạo việc chung */
  await p.evaluate(()=>{ S.user.pic='Thuong'; window.canAssign=()=>true; window.canViewOthers=()=>true; C10.pics=['Thuong']; c10View('week'); c10Add('2026-12-04'); }); await p.waitForTimeout(600);
  await p.fill('#c10a-name','Họp review sự kiện VOS'); await p.fill('#v224-ta','10:00'); await p.fill('#v224-tb','11:00');
  await p.selectOption('.v228-add','Giang'); await p.waitForTimeout(100); await p.selectOption('.v228-add','Duc Anh'); await p.waitForTimeout(200);
  const mb=await p.$('.modal-box'); await mb.screenshot({path:OUT+'/4_them_viec_chung.png'});
  await p.click('#c10a-save'); await p.waitForTimeout(1500); await p.evaluate(()=>{ const b=[...document.querySelectorAll('.rhk-box button, .rhk-box [onclick]')].find(x=>/Internal Meeting/.test(x.textContent)); if(b) b.click(); }); await p.waitForTimeout(1200);
  r=await p.evaluate(()=>window.__posts.filter(x=>/^add/.test(x.action)).pop()); console.log(JSON.stringify(await p.evaluate(()=>window.__posts.slice(-3))));
  ok(r && r.co==='Giang, Duc Anh' && r.tm==='10:00-11:00', 'Thêm việc ⇒ gửi co + tm: '+(r&&r.co)+' | '+(r&&r.tm));
  ok(!errs.length, 'không lỗi trang '+errs.join(' ; '));
  await b.close(); srv.close(); process.exit(fail?1:0);
})();
