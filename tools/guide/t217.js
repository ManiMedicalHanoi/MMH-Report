/* Kiểm thử v21.7 — Cập nhật công việc: "Việc của tôi" đúng nghĩa, Key task người khác thu gọn, nhóm "Việc tôi đã giao",
   thanh lọc nổi trên điện thoại, Thư nhắc việc không chồng hộp nhắc KPI.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t217.js [--shots] */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js'), DATA=require('./rv_data.js');
const http=require('http'), root=path.resolve(__dirname,'../..'), SHOTS=process.argv.includes('--shots');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
const PORT=8817;
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(PORT);
const WHO={Giang:{local:'mmh.product',level:'lead',admin:true},'Minh Trang':{local:'mmh.admin',level:'pic',admin:false}};
let ok=true; const fail=m=>{ ok=false; console.log('  FAIL:',m); }, pass=m=>console.log('  ok —',m);
async function open(b,pic,mobile){
  const w=WHO[pic];
  const ctx=await b.newContext(mobile?{viewport:{width:390,height:844},deviceScaleFactor:SHOTS?2:1,isMobile:true,hasTouch:true,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}:{viewport:{width:1440,height:900},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});
  const p=await ctx.newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(e.message));
  await p.addInitScript(([pic,w])=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic',pic); localStorage.setItem('mmh_src','marketing'); localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.'+w.local,exp:Date.now()+90*864e5,user:{email:w.local+'@manimedicalhanoi.com',local:w.local,pic:pic,level:w.level,admin:w.admin}})); },[pic,w]);
  await p.clock.setFixedTime(new Date('2026-12-02T09:00:00+07:00'));
  await M.install(p,{noChecks:true,mkt:DATA});
  await p.goto('http://127.0.0.1:'+PORT+'/index.html');
  await p.evaluate(()=>{ if(window.UPD) UPD.active=function(){ return []; }; if(window.ASG) ASG.unseen=function(){ return []; }; });
  await p.waitForFunction(pic=>window.S&&S.user&&S.user.pic===pic&&document.getElementById('app').style.display==='block',pic,{timeout:20000});
  await p.waitForTimeout(3500);
  await p.addStyleTag({content:'#kpn,#nt-letter,#rhn-toast{display:none!important}'});
  await p.evaluate(()=>{ try{ closeModal(); }catch(_){} switchTab('detail'); window.scrollTo(0,0); });
  await p.waitForTimeout(900);
  return p;
}
const st=p=>p.evaluate(()=>{
  const pan=[...document.querySelectorAll('#detail-list .kt-panel[data-kno]')].filter(x=>!x.closest('.v217-relbox'));
  return { keys:pan.map(x=>x.getAttribute('data-kno')), ctx:pan.filter(x=>x.classList.contains('v217-ctx')).map(x=>x.getAttribute('data-kno')),
    subs:[...document.querySelectorAll('#detail-list .sub-row[id]')].filter(x=>!x.closest('.v217-relbox')).map(x=>x.id.replace('sub-','')),
    ctxBtns:pan.filter(x=>x.classList.contains('v217-ctx')).reduce((n,x)=>n+[...x.querySelectorAll('.kt-head .kt-actions button')].filter(b=>b.offsetParent&&getComputedStyle(b).visibility!=='hidden').length,0),
    grp:(document.querySelector('.v217-grp .n')||{}).textContent||'', rel:[...document.querySelectorAll('.v217-relbox .kt-panel')].map(x=>x.getAttribute('data-kno')),
    bar:!!document.querySelector('#v217-bar'), barVis:(()=>{ const b=document.querySelector('#v217-bar'); return !!(b&&b.offsetParent); })(),
    lb:((document.querySelector('#v217-bar .lb')||{}).textContent||''), sc:((document.querySelector('#v217-bar .sc')||{}).textContent||''),
    timerowVis:(()=>{ const t=document.querySelector('#tab-detail .detail-timerow'); return !!(t&&t.offsetParent); })(),
    first:(pan[0]||{getBoundingClientRect:()=>({top:-1})}).getBoundingClientRect().top, team:!!(window.V189&&V189.on) };
});
(async()=>{
  const b=await chromium.launch();
  console.log('▸ Minh Trang (PIC) — điện thoại');
  let p=await open(b,'Minh Trang',true), r=await st(p);
  console.log('  ', JSON.stringify(r));
  r.keys.indexOf('21')<0?pass('Key task 21 của Thuong ẩn (sub của mình ở tuần sau, sub người khác trong tuần)'):fail('Key 21 vẫn hiện');
  r.keys.indexOf('20')>=0&&r.ctx.indexOf('20')>=0?pass('Key task 20 của Thuong hiện dạng tiêu đề gọn'):fail('Key 20 không ở dạng gọn');
  JSON.stringify(r.subs)==='["20.4"]'?pass('chỉ hiện sub-task của mình (20.4)'):fail('sub hiện sai '+r.subs);
  r.barVis&&!r.timerowVis?pass('thanh nổi hiện, khung thời gian cũ ẩn'):fail('thanh nổi / khung thời gian sai');
  /\d\d\/\d\d – \d\d\/\d\d/.test(r.lb)&&/Của tôi/.test(r.sc)?pass('nhãn thanh nổi: '+r.sc+' · '+r.lb):fail('nhãn thanh nổi '+r.sc+'|'+r.lb);
  r.first<240?pass('danh sách công việc bắt đầu ở y='+Math.round(r.first)+' (trước v21.7: 292)'):fail('danh sách vẫn thấp y='+r.first);
  if(SHOTS) await p.screenshot({path:root+'/updates/v21.7/_mt.png'});
  /* kỳ sau */
  await p.click('#v217-bar [data-a="next"]'); await p.waitForTimeout(700); r=await st(p);
  r.keys.indexOf('21')>=0&&r.subs.indexOf('21.3')>=0?pass('tuần sau: hiện Key task 21 với sub 21.3 của mình ('+r.lb+')'):fail('tuần sau sai '+JSON.stringify(r));
  await p.click('#v217-bar [data-a="prev"]'); await p.waitForTimeout(600);
  /* phạm vi: Cùng Key task với tôi */
  await p.click('#v217-bar [data-a="scope"]'); await p.waitForTimeout(400);
  const items=await p.$$eval('#v217-sheet .v217-it',xs=>xs.map(x=>x.textContent));
  items.length===2?pass('PIC chỉ có 2 lựa chọn phạm vi (không xem được người khác)'):fail('PIC thấy '+items.length+' lựa chọn');
  if(SHOTS) await p.screenshot({path:root+'/updates/v21.7/_scope.png'});
  await p.click('#v217-sheet .v217-it[data-i="1"]'); await p.waitForTimeout(800); r=await st(p);
  r.team&&r.subs.length>1&&/Cùng Key task/.test(r.sc)?pass('"Cùng Key task với tôi": thấy cả việc đồng đội ('+r.subs.join(',')+')'):fail('chế độ cùng key task sai '+JSON.stringify(r));
  await p.click('#v217-bar [data-a="scope"]'); await p.waitForTimeout(300); await p.click('#v217-sheet .v217-it[data-i="0"]'); await p.waitForTimeout(700); r=await st(p);
  !r.team&&JSON.stringify(r.subs)==='["20.4"]'?pass('quay về "Việc của tôi"'):fail('không quay về '+JSON.stringify(r));
  /* tìm */
  await p.click('#v217-bar [data-a="q"]'); await p.waitForTimeout(300);
  (await p.isVisible('#detail-search'))?pass('nút Tìm mở ô tìm kiếm'):fail('ô tìm không hiện');
  /* tự ẩn khi cuộn */
  await p.evaluate(()=>{ document.body.style.minHeight='3000px'; window.scrollTo(0,600); window.dispatchEvent(new Event('scroll')); }); await p.waitForTimeout(100);
  await p.evaluate(()=>{ window.scrollTo(0,900); window.dispatchEvent(new Event('scroll')); }); await p.waitForTimeout(300);
  const hid=await p.evaluate(()=>document.body.classList.contains('v217-hid'));
  await p.evaluate(()=>{ window.scrollTo(0,700); window.dispatchEvent(new Event('scroll')); }); await p.waitForTimeout(300);
  const back=await p.evaluate(()=>!document.body.classList.contains('v217-hid'));
  hid&&back?pass('thanh nổi ẩn khi cuộn xuống, hiện lại khi cuộn lên'):fail('tự ẩn sai '+hid+' '+back);
  p.errs.length?fail('lỗi JS '+p.errs.join(' | ')):pass('không lỗi JS');
  await p.context().close();

  console.log('▸ Giang (Team Leader, Admin) — điện thoại');
  p=await open(b,'Giang',true); r=await st(p);
  console.log('  ', JSON.stringify(r));
  r.ctx.indexOf('20')>=0&&r.ctx.indexOf('21')>=0&&r.ctx.indexOf('22')<0?pass('Key task của Thuong gọn, Key task của mình (22) đầy đủ'):fail('ctx sai '+r.ctx);
  r.ctxBtns===0?pass('không còn nút sửa / xoá trên Key task của người khác'):fail('còn '+r.ctxBtns+' nút sửa/xoá');
  r.subs.every(s=>['20.5','21.2','22.1','22.2'].indexOf(s)>=0)?pass('chỉ sub-task của Giang'):fail('lộ sub người khác '+r.subs);
  /* việc mình đã tạo (Key 24 của Thuong) ⇒ nhóm riêng thu gọn */
  await p.evaluate(()=>{ V214.mark('Ngân sách tháng 12'); V214.index(); renderDetail(); }); await p.waitForTimeout(600); r=await st(p);
  r.keys.indexOf('24')<0&&r.grp==='1'?pass('việc mình tạo cho người khác ⇒ nhóm "Việc tôi đã tạo / giao" (1), không chen vào danh sách chính'):fail('nhóm đã giao sai '+JSON.stringify(r));
  await p.click('.v217-grp'); await p.waitForTimeout(600); r=await st(p);
  r.rel.indexOf('24')>=0?pass('bấm nhóm ⇒ hiện Key task 24 kèm sub-task'):fail('không mở được nhóm');
  if(SHOTS){ await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await p.waitForTimeout(300); await p.screenshot({path:root+'/updates/v21.7/_rel.png'}); }
  /* việc vừa thêm (v21.4) vẫn hiện đủ */
  await p.evaluate(()=>{ V217.relOpen=false; S._justAdded['23.1']=Date.now(); renderDetail(); window.scrollTo(0,0); }); await p.waitForTimeout(600); r=await st(p);
  r.keys.indexOf('23')>=0&&r.subs.indexOf('23.1')>=0?pass('việc vừa thêm cho người khác vẫn hiện ngay (v21.4)'):fail('việc vừa thêm biến mất '+JSON.stringify(r));
  /* phạm vi của trưởng nhóm */
  await p.click('#v217-bar [data-a="scope"]'); await p.waitForTimeout(300);
  const it2=await p.$$eval('#v217-sheet .v217-it',xs=>xs.length);
  it2===4?pass('trưởng nhóm có 4 lựa chọn (Của tôi · Cùng Key task · Chọn nhân sự · Cả nhóm)'):fail('trưởng nhóm thấy '+it2);
  await p.click('#v217-sheet .v217-it[data-i="3"]'); await p.waitForTimeout(700); r=await st(p);
  r.ctx.length===0&&r.keys.indexOf('24')>=0&&/Cả nhóm/.test(r.sc)?pass('"Cả nhóm": mọi Key task, dạng đầy đủ'):fail('cả nhóm sai '+JSON.stringify(r));
  /* Thư nhắc việc chờ hộp KPI */
  await p.evaluate(()=>{ document.querySelectorAll('style').forEach(s=>{ if(/#kpn,#nt-letter/.test(s.textContent)) s.remove(); }); });
  const q=await p.evaluate(async()=>{ let k=document.getElementById('kpn'); if(!k){ k=document.createElement('div'); k.id='kpn'; document.body.appendChild(k); } k.classList.add('show');
    const nt=document.getElementById('nt-letter'); nt.classList.remove('show'); NT.open(false); await new Promise(r=>setTimeout(r,500)); const a=nt.classList.contains('show');
    k.classList.remove('show'); await new Promise(r=>setTimeout(r,1600)); return {during:a, after:nt.classList.contains('show')||NT.count()===0}; });
  !q.during&&q.after?pass('Thư nhắc việc chờ hộp nhắc KPI đóng rồi mới hiện'):fail('popup chồng '+JSON.stringify(q));
  p.errs.length?fail('lỗi JS '+p.errs.join(' | ')):pass('không lỗi JS');
  await p.context().close();

  console.log('▸ Giang — máy tính');
  p=await open(b,'Giang',false); r=await st(p);
  !r.barVis&&r.timerowVis?pass('máy tính: giữ thanh thời gian cũ, không có thanh nổi'):fail('máy tính sai '+JSON.stringify(r));
  r.ctx.length===2&&r.ctxBtns===0?pass('máy tính: Key task người khác dạng gọn, không nút sửa / xoá'):fail('máy tính ctx '+JSON.stringify(r));
  p.errs.length?fail('lỗi JS '+p.errs.join(' | ')):pass('không lỗi JS');
  await b.close(); srv.close();
  console.log(ok?'\nTẤT CẢ ĐẠT':'\nCÓ LỖI'); process.exit(ok?0:1);
})().catch(e=>{ console.error(e); process.exit(1); });
