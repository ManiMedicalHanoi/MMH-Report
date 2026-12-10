const {chromium}=require('playwright'), path=require('path'), fs=require('fs');
const root=path.join(__dirname,'..','..'), M=require(root+'/tools/guide/mock.js'), DATA=JSON.parse(JSON.stringify(require(root+'/tools/guide/rv_data.js')));
const OUT=process.env.OUT||(root+"/tools/guide/shots"); fs.mkdirSync(OUT,{recursive:true});
(function(){ const T={'21.2':['2026-12-03','09:00-10:30'],'22.1':['2026-12-03','16:00-17:00'],'22.2':['2026-12-03','10:45-11:30']};
 DATA.forEach(k=>(k.subs||[]).forEach(s=>{ if(T[s.no]){ s.start=T[s.no][0]; s.tm=T[s.no][1]; }
   if(s.no==='23.1'){ s.name=s.subTask='Họp nhóm Marketing tuần 49'; s.start='2026-12-03'; s.planned='2026-12-03'; s.revised=''; s.tm='14:00-15:00';  } })); })();
const http=require('http'), PORT=8873;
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

  await p.evaluate(()=>{ switchTab('calendar'); C10.pics=['Giang']; C10.ref=new Date('2026-12-03T00:00:00'); c10View('week'); }); await p.waitForTimeout(1200);
  let sg=await p.evaluate(()=>({seg:[...document.querySelectorAll('#tab-calendar .c10-seg button')].map(x=>x.textContent).join('|'), v:C10.view, grid:!!document.querySelector('.v224-tg.wk')}));
  ok(sg.seg==='Ngày|Tuần|Tháng|Danh sách' && sg.v==='tweek' && sg.grid, 'nút Tuần = lịch theo giờ: '+JSON.stringify(sg));
  const colBox=async d=>{ const c=await p.$('#v224-bd .v224-col[data-day="'+d+'"]'); return c.boundingBox(); };
  const yOf=async (d,min)=>{ const b=await colBox(d); const h0=await p.evaluate(d=>+document.querySelector('#v224-bd .v224-col[data-day="'+d+'"]').getAttribute('data-h0'),d); return b.y+(min-h0)/60*46; };
  await p.evaluate(()=>{ document.getElementById('v224-bd').scrollTop=0; });
  /* 1) kéo chọn 13:00 – 14:30 ngày 04/12 */
  let b4=await colBox('2026-12-04'), y1=await yOf('2026-12-04',13*60+5), y2=await yOf('2026-12-04',14*60+20);
  await p.mouse.move(b4.x+40,y1); await p.mouse.down(); await p.mouse.move(b4.x+40,y1+20,{steps:3}); await p.mouse.move(b4.x+40,y2,{steps:6});
  const selTxt=await p.evaluate(()=>(document.querySelector('.v228-sel')||{}).textContent);
  ok(selTxt==='13:00 – 14:30','đang kéo: khung chọn '+selTxt);
  await p.screenshot({path:OUT+'/5_keo_chon.png'});
  await p.mouse.up(); await p.waitForTimeout(600);
  let r=await p.evaluate(()=>({a:(document.getElementById('v224-ta')||{}).value,b:(document.getElementById('v224-tb')||{}).value,st:(document.getElementById('c10a-start')||{}).value}));
  ok(r.a==='13:00'&&r.b==='14:30'&&r.st==='2026-12-04','thả ⇒ hộp Thêm việc 04/12 13:00–14:30 '+JSON.stringify(r));
  await p.evaluate(()=>closeModal()); await p.waitForTimeout(300);
  /* 2) kéo mép dưới 21.2 (09:00–10:30) xuống 1 giờ */
  let rz=await (await p.$('.v224-it[data-tno="21.2"] .v228-rz')).boundingBox();
  await p.mouse.move(rz.x+rz.width/2,rz.y+4); await p.mouse.down(); await p.mouse.move(rz.x+rz.width/2,rz.y+20,{steps:3}); await p.mouse.move(rz.x+rz.width/2,rz.y+4+46,{steps:5});
  await p.screenshot({path:OUT+'/6_keo_dai.png'});
  await p.mouse.up(); await p.waitForTimeout(700);
  r=await p.evaluate(()=>({tm:findSub('21.2').tm,post:window.__posts.filter(x=>x.no==='21.2').map(x=>x.tm).pop(),modal:!!document.querySelector('.modal-box')}));
  ok(r.tm==='09:00-11:30'&&r.post==='09:00-11:30'&&!r.modal,'kéo dài ⇒ 09:00–11:30 '+JSON.stringify(r));
  /* 3) kéo 22.2 (03/12 10:45) sang 05/12 */
  let it=await (await p.$('.v224-it[data-tno="22.2"]')).boundingBox(), b5=await colBox('2026-12-05');
  await p.mouse.move(it.x+20,it.y+10); await p.mouse.down(); await p.mouse.move(it.x+60,it.y+10,{steps:3}); await p.mouse.move(b5.x+40,it.y+10+23,{steps:8});
  await p.screenshot({path:OUT+'/7_keo_sang_ngay.png'});
  await p.mouse.up(); await p.waitForTimeout(900);
  r=await p.evaluate(()=>{ const s=findSub('22.2'); return {st:toISO(s.start),du:toISO(effDate(s)),tm:s.tm,posts:window.__posts.filter(x=>x.no==='22.2').map(x=>({start:x.start,revised:x.revised,tm:x.tm}))}; });
  ok(r.st==='2026-12-05'&&r.tm==='11:15-12:00','kéo sang ngày ⇒ '+JSON.stringify(r));
  await p.waitForTimeout(400); await p.screenshot({path:OUT+'/8_sau_khi_keo.png'});
  r=await p.evaluate(()=>{ c10View('month'); const c=document.querySelector('.c10-cal .dc[data-day="2026-12-03"]'); return c?[...c.querySelectorAll('.c10-ev:not(.ghost)')].map(x=>(x.querySelector('.v228-ct')||{}).textContent||'-').join(','):''; });
  ok(/^09:00,/.test(r), 'Tháng: ô việc hiện giờ, xếp theo giờ ('+r+')');
  ok(!errs.length,'không lỗi trang '+errs.join(' ; '));
  await b.close(); srv.close(); process.exit(fail?1:0);
})();
