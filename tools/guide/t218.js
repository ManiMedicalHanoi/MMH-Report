/* Kiểm thử v21.8 — quyền xoá Key task, Tổng quan của nhân viên, số đếm thống nhất, Báo cáo tuần.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t218.js [--shots] */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js'), DATA=require('./rv_data.js');
const http=require('http'), root=path.resolve(__dirname,'../..'), SHOTS=process.argv.includes('--shots');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
const PORT=8818;
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(PORT);
const WHO={Giang:{local:'mmh.product',level:'lead',admin:true},'Minh Trang':{local:'mmh.admin',level:'pic',admin:false},Viet:{local:'mmh.hanoi',level:'lead',admin:false},Tuyen:{local:'tt.tuyen',level:'hod',admin:false}};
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

const dels=p=>p.evaluate(()=>{ S.detailPics=[]; renderDetail(); return [...document.querySelectorAll('#detail-list .kt-panel[data-kno]')].map(x=>x.getAttribute('data-kno')+':'+(x.querySelector('.kt-actions button[onclick^="delKey"]')?'X':'-')).join(' '); });
(async()=>{
  const b=await chromium.launch();
  console.log('▸ Quyền xoá cả Key task');
  let p=await open(b,'Viet',false); let d=await dels(p);
  console.log('   Viet (Team Leader):', d);
  !/(20|21|23|24):X/.test(d)?pass('Team Leader không thấy nút xoá Key task của Thuong'):fail('Viet vẫn thấy nút xoá '+d);
  await p.evaluate(()=>{ localStorage.setItem('mmh_mykeys_marketing_viet', JSON.stringify({'ngan sach thang 12':Date.now()})); }); d=await dels(p);
  !/24:X/.test(d)?pass('v26.1: người tạo cũng không xoá được Key task người khác phụ trách'):fail('người tạo vẫn xoá được '+d);
  const blocked=await p.evaluate(()=>{ let msg=''; const t=window.toast; window.toast=m=>{ msg=m; }; delKey('20'); window.toast=t; return msg; });
  /Chỉ người phụ trách/.test(blocked)?pass('gọi xoá Key task 20 bị chặn kèm câu giải thích'):fail('không chặn '+blocked);
  p.errs.length?fail('lỗi JS '+p.errs.join(' | ')):pass('không lỗi JS');
  await p.context().close();
  p=await open(b,'Tuyen',false); d=await dels(p);
  !/X/.test(d)?pass('HOD (Tuyen) không xoá được Key task của người khác: '+d):fail('HOD thấy nút xoá '+d);
  await p.context().close();
  p=await open(b,'Giang',false); d=await dels(p);
  (d.match(/\d+:X/g)||[]).join()==='22:X'?pass('Admin (Giang) chỉ xoá được Key task của mình'):fail('Admin '+d);
  await p.context().close();

  console.log('▸ Minh Trang (nhân viên) — điện thoại');
  p=await open(b,'Minh Trang',true);
  await p.evaluate(()=>{ switchTab('overview'); window.scrollTo(0,0); }); await p.waitForTimeout(1500);
  const ov=await p.evaluate(()=>({ me:!!document.querySelector('#tab-overview .v218-me'), perf:/Hiệu suất theo nhân sự/.test(document.getElementById('tab-overview').textContent),
    all:/Đang xem tất cả/.test(document.getElementById('tab-overview').textContent), opic:!!document.querySelector('#tab-overview [onclick*="toggleDetailFilter(\'opic\')"]'),
    lis:[...document.querySelectorAll('#tab-overview .v210-li .s')].map(x=>x.textContent.split(' · ')[0]), pics:S.ovPics }));
  console.log('  ', JSON.stringify(ov));
  ov.me&&!ov.perf&&!ov.all&&!ov.opic?pass('Tổng quan: "Việc của tôi", không còn chọn nhân sự / Hiệu suất theo nhân sự'):fail('Tổng quan vẫn lộ cả nhóm');
  ov.lis.every(x=>x==='Minh Trang')?pass('danh sách Quá hạn / Đang thực hiện chỉ việc của mình ('+ov.lis.length+')'):fail('lộ việc người khác '+ov.lis);
  if(SHOTS) await p.screenshot({path:root+'/updates/v21.8/_ov.png'});
  const cnt=await p.evaluate(()=>({ badge:((document.querySelector('#sourcetabs .src-tab.active .src-badge')||{}).textContent||'0'), side:((document.querySelector('#side .sd-me .big b')||{}).textContent||''), local:V218.myLocal().length }));
  cnt.badge===String(cnt.local)&&cnt.local===2?pass('số trên tab phòng ban = '+cnt.badge+' việc chưa xong của tôi'):fail('số đếm '+JSON.stringify(cnt));
  +cnt.side>=cnt.local?pass('dòng "việc chưa xong" ('+cnt.side+') đã tính phòng đang xem'):fail('dòng việc chưa xong '+JSON.stringify(cnt));
  await p.evaluate(()=>{ switchTab('report'); window.scrollTo(0,0); }); await p.waitForTimeout(2000);
  const rp=await p.evaluate(()=>({ src:(()=>{ const x=document.getElementById('v195-src'); return !!(x&&x.offsetParent); })(), top:(()=>{ const x=document.getElementById('sourcetabs'); return !!(x&&x.offsetParent); })(),
    pct:[...document.querySelectorAll('.rp-key-pct')].map(x=>x.textContent) }));
  console.log('  ', JSON.stringify(rp));
  !rp.src&&rp.top?pass('Báo cáo tuần: chỉ còn 1 hàng chọn phòng ban (tab trên cùng)'):fail('hàng phòng ban '+JSON.stringify(rp));
  rp.pct.length&&rp.pct.every(x=>/%\s*·\s*\d+ việc/.test(x))?pass('% Key task ghi rõ số việc: '+rp.pct.join(', ')):fail('% chưa ghi số việc '+rp.pct);
  if(SHOTS) await p.screenshot({path:root+'/updates/v21.8/_rp.png'});
  p.errs.length?fail('lỗi JS '+p.errs.join(' | ')):pass('không lỗi JS');
  await p.context().close();

  console.log('▸ Giang (quản lý) — Tổng quan giữ nguyên');
  p=await open(b,'Giang',false);
  await p.evaluate(()=>{ switchTab('overview'); }); await p.waitForTimeout(1500);
  const og=await p.evaluate(()=>({ me:!!document.querySelector('#tab-overview .v218-me'), opic:!!document.querySelector('#tab-overview [onclick*="toggleDetailFilter(\'opic\')"]') }));
  !og.me&&og.opic?pass('quản lý vẫn chọn được nhân sự ở Tổng quan'):fail('quản lý bị đổi '+JSON.stringify(og));
  p.errs.length?fail('lỗi JS '+p.errs.join(' | ')):pass('không lỗi JS');
  await b.close(); srv.close();
  console.log(ok?'\nTẤT CẢ ĐẠT':'\nCÓ LỖI'); process.exit(ok?0:1);
})().catch(e=>{ console.error(e); process.exit(1); });
