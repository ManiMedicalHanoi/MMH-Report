/* Kiểm thử v24.4 — Xin gia hạn / duyệt khi máy chủ trả lời chậm: không báo lỗi nhầm, gửi lại không trùng.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t244.js */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
const http=require('http'), root=path.resolve(__dirname,'../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const PORT=8812;
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(PORT);
const LOC={'Minh Trang':'mmh.admin',Tuyen:'mmh.sales'};
const O={noChecks:true};
let ok=true; const fail=m=>{ ok=false; console.log('  FAIL:',m); }, pass=m=>console.log('  ok —',m);
async function open(b,pic,src){
  const ctx=await b.newContext({viewport:{width:1440,height:900},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});
  const p=await ctx.newPage(); p._errs=[]; p.on('pageerror',e=>p._errs.push(e.message));
  await p.addInitScript(([pic,src,loc])=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic',pic); localStorage.setItem('mmh_src',src);
    localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.'+loc,exp:Date.now()+90*864e5,user:{email:loc+'@manimedicalhanoi.com',local:loc,pic:pic,level:'staff',admin:false}})); },[pic,src,LOC[pic]||'x']);
  await p.clock.setFixedTime(new Date('2026-10-07T09:00:00+07:00'));
  await M.install(p,O);
  await p.goto('http://127.0.0.1:'+PORT+'/index.html');
  await p.evaluate(()=>{ if(window.UPD) UPD.active=function(){ return []; }; if(window.ASG) ASG.unseen=function(){ return []; }; });
  await p.waitForFunction(pic=>window.S&&S.user&&S.user.pic===pic&&document.getElementById('app').style.display==='block',pic,{timeout:20000});
  await p.waitForTimeout(2500);
  await p.evaluate(()=>{ try{ closeModal(); }catch(_){} document.querySelectorAll('#kpn,#upd,#dl,#nt-letter,#rhn-toast,#asg').forEach(e=>e.style.display='none'); });
  await p.waitForTimeout(1500); await p.evaluate(()=>document.querySelectorAll('#kpn,#upd,#dl,#nt-letter,#rhn-toast,#asg').forEach(e=>{ e.style.display='none'; e.classList.remove('show'); }));
  return p;
}
const subs=p=>p.evaluate(()=>{ const out=[]; (S._allKeys||S.keyTasks||[]).forEach(k=>(k.subs||[]).forEach(s=>{ if(!s.__isKeyRow&&!/complet|cancel/i.test(s.status)&&(s.revised||s.planned)) out[s.pic==='Minh Trang'?'unshift':'push'](String(s.no)); })); return out; });
const nReq=a=>(O.tkf?O.tkf.log:[]).filter(x=>x[0]===a).length;
async function ask(p,no,due,why){ await p.evaluate(no=>DLX.open(no),no); await p.waitForTimeout(400); await p.fill('#v210-due',due); await p.fill('#v210-why',why); await p.click('#v210-go'); }
const modalOpen=p=>p.evaluate(()=>!!document.getElementById('v210-go'));
(async()=>{
  const b=await chromium.launch();
  console.log('Minh Trang · Marketing');
  const p=await open(b,'Minh Trang','marketing');
  const S1=await subs(p); if(S1.length<3){ fail('cần ≥ 3 sub-task đang mở, có '+S1.length); }
  /* 1. máy chủ trả lời sau thời gian chờ ⇒ app tự kiểm tra lại, thấy yêu cầu ⇒ báo đã gửi (không báo lỗi) */
  await p.evaluate(()=>{ V210.WAIT=3000; });
  O.tkfSlow={tkfDlReq:6000};
  await ask(p,S1[0],'2026-10-30','Chờ NCC giao file in');
  await p.waitForTimeout(2000);
  const t1=await p.evaluate(()=>{ const b=document.getElementById('v210-go'); return b?b.textContent:''; });
  /Đang gửi/.test(t1)?pass('đang chờ máy chủ: nút "'+t1+'"'):fail('nút khi đang chờ: '+t1);
  await p.waitForTimeout(2500);
  !(await modalOpen(p))?pass('hết giờ chờ ⇒ kiểm tra lại thấy yêu cầu ⇒ đóng hộp, không báo lỗi'):fail('hộp vẫn mở: '+await p.evaluate(()=>(document.getElementById('v210-err')||{}).textContent));
  const toast1=await p.evaluate(()=>document.body.innerText.match(/Đã gửi yêu cầu gia hạn tới \S+/));
  toast1?pass('thông báo: '+toast1[0]):fail('không có thông báo đã gửi');
  O.tkf.dl.length===1?pass('chỉ 1 yêu cầu được ghi'):fail('số yêu cầu: '+O.tkf.dl.length);
  const mine=await p.evaluate(()=>(V210.board.marketing.dl.mine||[]).length);
  mine===1?pass('danh sách "Yêu cầu của tôi" có yêu cầu vừa gửi'):fail('Yêu cầu của tôi: '+mine);

  /* 2. máy chủ không trả lời + không kiểm tra lại được ⇒ báo lỗi rõ; Gửi lại CÙNG nội dung ⇒ cùng rid ⇒ không ghi / gửi trùng */
  await p.waitForTimeout(4500);
  O.tkfSlow={tkfDlReq:6000}; O.tkfBoardDown=true;
  await ask(p,S1[1],'2026-10-29','Chờ khách xác nhận lịch');
  await p.waitForTimeout(5000);
  const e2=await p.evaluate(()=>({err:(document.getElementById('v210-err')||{}).textContent||'', btn:(document.getElementById('v210-go')||{}).textContent||''}));
  /Chưa nhận được trả lời/.test(e2.err)&&e2.btn==='Gửi lại'?pass('không trả lời ⇒ "'+e2.err+'"'):fail('báo lỗi: '+JSON.stringify(e2));
  const n2=O.tkf.dl.length;
  O.tkfSlow={}; O.tkfBoardDown=false;
  await p.click('#v210-go'); await p.waitForTimeout(1500);
  !(await modalOpen(p))?pass('Gửi lại ⇒ thành công'):fail('Gửi lại vẫn lỗi');
  O.tkf.dl.length===n2?pass('Gửi lại không tạo yêu cầu thứ 2 (máy chủ nhận ra cùng rid)'):fail('Gửi lại tạo thêm yêu cầu: '+n2+' ⇒ '+O.tkf.dl.length);
  const rs=O.tkf.log.filter(x=>x[0]==='tkfDlReq').slice(-2).map(x=>x[2].rid);
  rs.length===2&&rs[0]===rs[1]?pass('2 lần gửi cùng rid'):fail('rid khác nhau: '+rs.join(' / '));

  /* 3. đổi nội dung rồi gửi ⇒ rid mới */
  await p.waitForTimeout(4500);
  O.tkfBoardDown=true; O.tkfSlow={tkfDlReq:6000};
  await ask(p,S1[2],'2026-10-28','Lý do A'); await p.waitForTimeout(5000);
  O.tkfBoardDown=false; O.tkfSlow={};
  await p.fill('#v210-why','Lý do B đã sửa'); await p.click('#v210-go'); await p.waitForTimeout(1500);
  const rs3=O.tkf.log.filter(x=>x[0]==='tkfDlReq').slice(-2).map(x=>x[2].rid);
  rs3[0]!==rs3[1]?pass('đổi lý do ⇒ rid mới (máy chủ ghi nội dung mới)'):fail('đổi lý do mà vẫn cùng rid');
  const last=O.tkf.dl.slice(-1)[0]; last&&last.reason==='Lý do B đã sửa'?pass('máy chủ nhận lý do mới'):fail('lý do: '+(last&&last.reason));

  /* 4. chậm hơn 12 giây ⇒ nút ghi "Máy chủ đang bận, vẫn đang gửi…", vẫn thành công */
  await p.waitForTimeout(4500);
  await p.evaluate(()=>{ V210.WAIT=75000; }); O.tkfSlow={tkfApvReq:14000};
  const c=await p.evaluate(()=>{ let f=null; (S._allKeys||S.keyTasks||[]).forEach(k=>(k.subs||[]).forEach(s=>{ if(!f&&!s.__isKeyRow&&s.pic==='Minh Trang'&&APV.isContent(s,k)) f=String(s.no); })); return f; });
  if(c){ await p.evaluate(no=>APV.open(no),c); await p.waitForTimeout(400);
    if(await p.$('#v210-link')) await p.fill('#v210-link','https://drive.google.com/file/d/abc/view');
    await p.fill('#v210-note','Bản thiết kế lần 1'); await p.click('#v210-go'); await p.waitForTimeout(13000);
    const t4=await p.evaluate(()=>(document.getElementById('v210-go')||{}).textContent||'');
    /đang bận/.test(t4)?pass('sau 12 giây: "'+t4+'"'):fail('nút sau 12 giây: '+t4);
    await p.waitForTimeout(2500);
    !(await modalOpen(p))&&O.tkf.apv.length===1?pass('xin duyệt nội dung chậm 14 giây vẫn thành công (trước đây 20 giây là báo lỗi)'):fail('xin duyệt nội dung: '+O.tkf.apv.length);
  } else console.log('  (bỏ qua) không có task Thiết kế / Content của Minh Trang');
  if(p._errs.length){ console.log(p._errs); fail('lỗi JS (Minh Trang)'); }
  await p.context().close();

  /* 5. Tuyen duyệt khi máy chủ chậm ⇒ kiểm tra lại: yêu cầu không còn trong "Cần tôi duyệt" ⇒ báo đã duyệt */
  console.log('Tuyen · Marketing');
  const q=await open(b,'Tuyen','marketing');
  await q.evaluate(()=>{ V210.WAIT=3000; }); O.tkfSlow={tkfDlDecide:6000};
  await q.evaluate(()=>V210.load()); await q.waitForTimeout(1500);
  await q.evaluate(()=>V210.openPanel('todo')); await q.waitForTimeout(400);
  const before=O.tkf.dl.filter(x=>x.status==='Pending').length;
  const okb=await q.$('#v210-ov button.ok'); if(okb){ await okb.click(); await q.waitForTimeout(5500); }
  const after=O.tkf.dl.filter(x=>x.status==='Pending').length, dec=nReq('tkfDlDecide');
  after===before-1&&dec===1?pass('duyệt chậm ⇒ ghi đúng 1 lần'):fail('duyệt: pending '+before+' ⇒ '+after+', lệnh '+dec);
  const tq=await q.evaluate(()=>document.body.innerText.match(/Đã duyệt — đã gửi email cho \S+/));
  tq?pass('thông báo: '+tq[0]):fail('không báo đã duyệt');
  if(q._errs.length){ console.log(q._errs); fail('lỗi JS (Tuyen)'); }
  await b.close(); srv.close();
  console.log(ok?'OK — tất cả kiểm tra đạt':'CÓ LỖI'); process.exit(ok?0:1);
})();
