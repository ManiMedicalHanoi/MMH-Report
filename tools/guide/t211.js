/* Kiểm thử v21.1 — nút "Quá hạn" trên thanh trên cùng, link email #quahan=<phòng ban>, tạm tắt Xin gia hạn.
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t211.js [--shots]   (--shots ⇒ updates/v21.1/*.jpg + docs/mail/quahan.jpg cho email 7:00) */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
const http=require('http'), root=path.resolve(__dirname,'../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const PORT=8812;
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(PORT);
const LOC={Giang:'mmh.product','Minh Trang':'mmh.admin',Thuong:'mmh.marketing',Tuyen:'mmh.sales','Nguyen Ha':'nt.ha'};
const SHOTS=process.argv.includes('--shots'); const SH=path.join(root,'updates/v21.1'); if(SHOTS){ fs.mkdirSync(SH,{recursive:true}); fs.mkdirSync(path.join(root,'docs/mail'),{recursive:true}); }
let ok=true; const fail=m=>{ ok=false; console.log('  FAIL:',m); }, pass=m=>console.log('  ok —',m);
async function open(b,pic,src,O,hash,vp){
  const ctx=await b.newContext({viewport:vp||(SHOTS?{width:1600,height:900}:{width:1280,height:800}),deviceScaleFactor:SHOTS?2:1,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});
  const p=await ctx.newPage(); p._errs=[]; p.on('pageerror',e=>p._errs.push(e.message));
  await p.addInitScript(([pic,src,loc])=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic',pic); localStorage.setItem('mmh_src',src);
    localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.'+loc,exp:Date.now()+90*864e5,user:{email:loc+'@manimedicalhanoi.com',local:loc,pic:pic,level:'staff',admin:false}})); },[pic,src,LOC[pic]||'x']);
  await p.clock.setFixedTime(new Date('2026-10-25T09:00:00+07:00'));
  await M.install(p,O);
  await p.goto('http://127.0.0.1:'+PORT+'/index.html'+(hash||''));
  await p.evaluate(()=>{ if(window.UPD) UPD.active=function(){ return []; }; if(window.ASG) ASG.unseen=function(){ return []; }; });
  await p.waitForFunction(pic=>window.S&&S.user&&S.user.pic===pic&&document.getElementById('app').style.display==='block',pic,{timeout:20000});
  await p.waitForTimeout(3500);
  await p.evaluate(()=>document.querySelectorAll('#kpn,#upd,#dl,#nt-letter,#rhn-toast,#asg').forEach(e=>{ e.style.display='none'; e.classList.remove('show'); }));
  return p;
}
(async()=>{
  const b=await chromium.launch();
  console.log('Giang · link email #quahan=marketing');
  const O={noChecks:true, dueOn:false};
  let p=await open(b,'Giang','marketing',O,'#quahan=marketing');
  await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>({ modal:!!document.getElementById('od-modal'), rows:document.querySelectorAll('#od-modal .od-row').length, tab:S.tab,
    btn:(document.getElementById('v211-od')||{}).textContent||'', hash:location.hash, dlx:document.documentElement.classList.contains('dlx-on') }));
  r.modal&&r.rows>0?pass('link email mở thẳng bảng Việc quá hạn ('+r.rows+' việc)'):fail('không mở bảng Việc quá hạn '+JSON.stringify(r));
  !r.hash?pass('xoá #quahan khỏi địa chỉ'):fail('còn hash '+r.hash);
  /Quá hạn\s*\d+/.test(r.btn)?pass('nút "'+r.btn.trim()+'" trên thanh trên cùng'):fail('không có nút Quá hạn');
  !r.dlx?pass('Xin gia hạn đang TẮT'):fail('Xin gia hạn vẫn bật');
  if(SHOTS){
    /* ảnh cho email 7:00: ① thanh trên cùng (nút Quá hạn, chưa mở bảng) + ② bảng Việc quá hạn — đánh số rồi ghép 1 ảnh */
    const MK=(sel,n)=>p.evaluate(([sel,n])=>{ const el=typeof sel==='string'?document.querySelector(sel):null; if(!el) return;
      const rc=el.getBoundingClientRect(); const d=document.createElement('div'); d.className='__mk'; d.textContent=n;
      d.style.cssText='position:fixed;z-index:99999;left:'+(rc.left-14)+'px;top:'+(rc.top-12)+'px;width:24px;height:24px;border-radius:12px;background:#E8711C;color:#fff;font:700 14px/24px Aptos,Arial;text-align:center;box-shadow:0 0 0 2px #fff';
      const f=document.createElement('div'); f.className='__mk'; f.style.cssText='position:fixed;z-index:99998;left:'+(rc.left-3)+'px;top:'+(rc.top-3)+'px;width:'+(rc.width+6)+'px;height:'+(rc.height+6)+'px;border:2px solid #E8711C;border-radius:9px;pointer-events:none';
      document.body.appendChild(f); document.body.appendChild(d); },[sel,n]);
    await MK('#od-modal .od-row .od-done','2'); await MK('#od-modal .od-row .od-ext','3'); await MK('#od-modal .od-row .od-open','4');
    await p.waitForTimeout(300);
    const box=await p.evaluate(()=>{ const r=document.getElementById('od-modal').getBoundingClientRect(); return {x:r.left,y:r.top,width:r.width,height:Math.min(r.height,620)}; });
    const B2=await p.screenshot({clip:box});
    await p.evaluate(()=>{ document.querySelectorAll('.__mk').forEach(e=>e.remove()); closeModal(); }); await p.waitForTimeout(500);
    await MK('#v211-od','1'); await p.waitForTimeout(300);
    const bb=await p.evaluate(()=>{ const r=document.getElementById('v211-od').getBoundingClientRect(); return {x:Math.max(0,r.right-760),y:0,width:Math.min(780,innerWidth-Math.max(0,r.right-760)),height:72}; });
    const B1=await p.screenshot({clip:bb});
    await p.evaluate(()=>document.querySelectorAll('.__mk').forEach(e=>e.remove()));
    const pg=await b.newPage({viewport:{width:700,height:600},deviceScaleFactor:2});
    await pg.setContent('<html><body style="margin:0;background:#fff;font-family:Aptos,Arial"><div id="w" style="width:700px;padding:0">'
      +'<div style="font:700 13px Aptos,Arial;color:#003047;padding:10px 12px 6px">1. Nút đỏ Quá hạn trên thanh trên cùng của Report Hub</div>'
      +'<img src="data:image/png;base64,'+B1.toString('base64')+'" style="display:block;width:676px;margin:0 12px;border:1px solid #E6EAEF;border-radius:6px">'
      +'<div style="font:700 13px Aptos,Arial;color:#003047;padding:14px 12px 6px">2–4. Bảng Việc quá hạn: Hoàn thành · Gia hạn · Sửa chi tiết</div>'
      +'<img src="data:image/png;base64,'+B2.toString('base64')+'" style="display:block;width:676px;margin:0 12px 12px;border:1px solid #E6EAEF;border-radius:6px"></div></body></html>');
    await pg.waitForTimeout(300);
    const wb=await pg.$('#w'); await wb.screenshot({path:path.join(root,'docs/mail/quahan.jpg'),type:'jpeg',quality:82});
    await wb.screenshot({path:path.join(SH,'quahan.jpg'),type:'jpeg',quality:82}); await pg.close();
    console.log('  [ảnh] docs/mail/quahan.jpg');
    await p.evaluate(()=>V211.open()); await p.waitForTimeout(600);
  }
  /* bấm ✓ Hoàn thành 2 lần ⇒ đếm trên nút giảm */
  const n0=await p.evaluate(()=>+((document.querySelector('#v211-od .n')||{}).textContent||0));
  await p.evaluate(()=>{ const bt=document.querySelector('#od-modal .od-row .od-done'); bt.click(); bt.click(); });
  await p.waitForTimeout(800);
  const n1=await p.evaluate(()=>+((document.querySelector('#v211-od .n')||{}).textContent||0));
  n1===n0-1?pass('hoàn thành 1 việc ⇒ nút còn '+n1):fail('đếm '+n0+' → '+n1);
  /* xin gia hạn tắt: dời hạn muộn hơn ⇒ không có hộp, gửi thẳng */
  const t=await p.evaluate(()=>{ let f=null; (S.keyTasks||[]).forEach(k=>(k.subs||[]).forEach(s=>{ if(!f&&!s.__isKeyRow&&s.pic==='Giang'&&!/complet|cancel/i.test(s.status)&&(s.revised||s.planned)) f={no:String(s.no),due:toISO(s.revised||s.planned)}; })); return f; });
  if(t){ await p.evaluate(()=>closeModal()); await p.evaluate(t=>{ const d=new Date(t.due+'T00:00:00'); d.setDate(d.getDate()+7); apiPost({action:'updateSub',no:t.no,pic:'Giang',updates:JSON.stringify({revised:toISO(d)})}); },t);
    await p.waitForTimeout(600);
    !(await p.$('#v210-due'))?pass('dời hạn muộn hơn ⇒ không hiện hộp Xin gia hạn'):fail('vẫn hiện hộp Xin gia hạn'); }
  await p.evaluate(()=>switchTab('detail')); await p.waitForTimeout(900);
  const vis=await p.evaluate(()=>[...document.querySelectorAll('.v210-acts button')].filter(x=>/DLX\.open/.test(x.getAttribute('onclick')||'')&&x.offsetParent).length);
  vis===0?pass('ẩn nút Xin gia hạn trên dòng sub-task'):fail(vis+' nút Xin gia hạn còn hiện');
  p._errs.length?fail('lỗi JS: '+p._errs.join(' | ')):pass('không lỗi JS');
  /* bật lại từ máy chủ (dueOn) ⇒ nút + hộp trở lại */
  console.log('Minh Trang · máy chủ bật lại xin gia hạn');
  p=await open(b,'Minh Trang','marketing',{noChecks:true});
  (await p.evaluate(()=>document.documentElement.classList.contains('dlx-on')))?pass('dueOn ⇒ bật lại xin gia hạn'):fail('không bật lại khi máy chủ báo dueOn');
  /* điện thoại */
  console.log('Điện thoại');
  p=await open(b,'Minh Trang','marketing',{noChecks:true,dueOn:false},'',{width:390,height:844});
  const m=await p.evaluate(()=>{ const x=document.getElementById('v211-od'); return x?{w:x.getBoundingClientRect().width,vis:!!x.offsetParent}:null; });
  m&&m.vis?pass('điện thoại: nút Quá hạn hiện (rộng '+Math.round(m.w)+'px)'):fail('điện thoại: không thấy nút Quá hạn');
  await b.close(); srv.close();
  console.log(ok?'\nTẤT CẢ ĐẠT':'\nCÓ LỖI'); process.exit(ok?0:1);
})().catch(e=>{ console.error(e); process.exit(1); });
