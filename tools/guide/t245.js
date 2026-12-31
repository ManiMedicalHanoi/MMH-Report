/* Kiểm thử v24.5: hộp Gửi báo cáo tuần chọn sẵn "Gửi chính thức", nút đổi chữ theo lựa chọn, gửi đúng option. --shots ⇒ ảnh updates/v24.5/gui.jpg */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
(async()=>{
  const b=await chromium.launch(); let bad=0; const ok=(c,t)=>{ console.log((c?'✓ ':'✗ ')+t); if(!c) bad++; };
  for(const vp of [{width:1400,height:900},{width:390,height:800}]){
    const ctx=await b.newContext({viewport:vp,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh',serviceWorkers:'block',deviceScaleFactor:vp.width>999?1.5:1});
    const p=await ctx.newPage(); const errs=[]; p.setDefaultTimeout(8000); p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{ if(sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic','Giang'); localStorage.setItem('mmh_src','marketing'); });
    await p.clock.setFixedTime(new Date('2026-10-23T09:00:00+07:00'));
    const sent=[]; p.on('request',r=>{ if(/script\.google/.test(r.url())){ const t=r.url()+' '+(r.postData()||''); if(/weeklyReport/.test(t)) sent.push(decodeURIComponent(t.replace(/\+/g,' '))); } });
    await M.install(p,{noChecks:true});
    let GAP=null, UPD=[]; const SAV=[]; p.on('request',r=>{ if(/action=updateSub/.test(r.url())) SAV.push(new URL(r.url()).searchParams); }); await p.route(/script\.google\.com/, r=>{ const u=new URL(r.request().url()); if(u.searchParams.get('action')!=='weeklyReport'||!GAP) return r.fallback(); const d={ok:false,code:'DAY_GAPS',cur:[],next:GAP,upd:UPD,nu:UPD.length,error:'thiếu ngày'}; const cb=u.searchParams.get('callback'); r.fulfill({contentType:cb?'application/javascript':'application/json',headers:{'access-control-allow-origin':'*'},body:cb?cb+'('+JSON.stringify(d)+');':JSON.stringify(d)}); });
    await p.goto('file://'+path.resolve(__dirname,'../../index.html'));
    await p.waitForFunction(()=>window.S&&S.user&&S.user.pic==='Giang'&&document.getElementById('app').style.display==='block',null,{timeout:20000});
    await p.addStyleTag({content:'#upd,#au-nudge,#toast,#asg-ov,#nt-ov,#nt-letter,#kpn{display:none!important}'}); await p.waitForTimeout(1500);
    const open=()=>p.evaluate(()=>{ if(window.UPD&&UPD.isOpen&&UPD.isOpen()) UPD.close(); openSendReport(); });
    const st=()=>p.evaluate(()=>[document.querySelector('input[name=ropt]:checked').value, document.getElementById('sr-btn').textContent, document.querySelectorAll('.radio-card.sel').length]);
    await open(); ok(JSON.stringify(await st())==='["dept","Gửi chính thức",1]','mở hộp ⇒ chọn sẵn gửi chính thức '+vp.width);
    if(process.argv.includes('--shots') && vp.width>999){ fs.mkdirSync(path.resolve(__dirname,'../../updates/v24.5'),{recursive:true}); await p.waitForTimeout(400); await (await p.$('.modal-box')).screenshot({path:path.resolve(__dirname,'../../updates/v24.5/gui.jpg'),type:'jpeg',quality:82}); }
    await p.click('.radio-card:has(input[value=self])'); ok(JSON.stringify(await st())==='["self","Gửi thử cho tôi",1]','chọn gửi thử ⇒ nút đổi chữ');
    await p.click('.radio-card:has(input[value=dept])'); await p.click('#sr-btn'); await p.waitForTimeout(2500);
    ok(sent.length>0 && /option"?[=:]"?dept/.test(sent.join('\n')),'bấm nút ⇒ gửi option=dept');
    // thiếu ngày tuần sau ⇒ không gửi, liệt kê ngày, thêm việc, gửi lại
    const two=await p.evaluate(()=>{ const o=[]; S.keyTasks.forEach(k=>(k.subs||[]).forEach(x=>{ if(x.pic==='Giang'&&!x.vSrc&&!x.__isKeyRow&&o.length<2){ if(o.length) x.result='Đã lập bảng giá nháp\n[Cập nhật 16/10] Chị Tuyên góp ý, đang sửa'; o.push({k:'task',no:x.no,name:x.name||x.subTask,key:k.keyTask,src:'Marketing',res:x.result||''}); } })); return o; });
    UPD=[{...two[0],why:'res'},{...two[1],why:'old'}]; GAP=['2026-10-27','2026-10-29']; await open(); await p.click('#sr-btn'); await p.waitForSelector('#v245'); const tx=()=>p.evaluate(()=>document.getElementById('v245').innerText);
    ok(/Chưa thể gửi/.test(await tx())&&/2 việc của tuần này chưa cập nhật/.test(await tx())&&/Thứ Ba 27\/10, Thứ Năm 29\/10/.test(await tx()),'thiếu ngày + việc chưa cập nhật ⇒ hộp nêu rõ cả hai');
    if(process.argv.includes('--shots') && vp.width>999){ await p.waitForTimeout(400); await (await p.$('#v245')).screenshot({path:path.resolve(__dirname,'../../updates/v24.5/thieu.jpg'),type:'jpeg',quality:82}); }
    for(const i of [0,1]){ await p.click('#v245 button[data-u="'+i+'"]'); const ta='#v245 [data-i="'+i+'"] textarea', b='#v245 [data-i="'+i+'"] .f2 button'; await p.waitForSelector(ta);
      if(!i){ await p.fill(ta,''); await p.click(b); ok(!SAV.length,'bỏ trống kết quả ⇒ không lưu'); await p.fill(ta,'Đã xong bản nháp & gửi duyệt'); await p.selectOption('#v245 [data-i="0"] [data-p]','60'); }
      else { const n0=SAV.length; ok(await p.inputValue(ta)==='','việc kéo dài ⇒ ô kết quả tuần này để trống'); await p.selectOption('#v245 [data-i="1"] [data-p]','80'); await p.click(b); ok(SAV.length===n0,'chỉ đổi % ⇒ chưa lưu được'); await p.fill(ta,'Đã gửi 3 đại lý, chờ phản hồi');
        if(process.argv.includes('--shots') && vp.width>999){ fs.mkdirSync(path.resolve(__dirname,'../../updates/v24.6'),{recursive:true}); await (await p.$('#v245')).screenshot({path:path.resolve(__dirname,'../../updates/v24.6/tuan.jpg'),type:'jpeg',quality:82}); } } await p.click(b); await p.waitForFunction(n=>document.querySelectorAll('#v245 .r.u.ok').length===n,i+1); }
    ok(SAV.length===2&&SAV[0].get('no')===two[0].no&&SAV[0].get('result')==='Đã xong bản nháp & gửi duyệt'&&SAV[0].get('progress')==='60'&&/progress|going/i.test(SAV[0].get('status')),'cập nhật ngay trong hộp ⇒ ghi đúng việc, kết quả, tiến độ '+SAV[0]); ok(SAV[1].get('no')===two[1].no&&SAV[1].get('result')===(two[1].res.trim()?two[1].res.trim()+'\n':'')+'[Cập nhật 23/10] Đã gửi 3 đại lý, chờ phản hồi','kết quả tuần này nối dưới kết quả cũ, kèm ngày');
    for(const d of GAP){ await p.click('#v245 button[data-d="'+d+'"]'); await p.waitForSelector('#c10a-name'); ok(await p.inputValue('#c10a-start')===d,'Thêm việc mở đúng ngày '+d); await p.fill('#c10a-name','Nghỉ phép '+d); await p.waitForTimeout(700); await p.fill('#c10a-type','Other'); await p.click('#c10a-save'); await p.waitForSelector('#v245'); }
    ok(await p.evaluate(()=>document.querySelectorAll('#v245 .r.ok:not(.u)').length)===2,'thêm xong tự quay lại, 2 ngày đã có việc'); const n0=sent.length; GAP=null; await p.click('#v245-go'); await p.waitForFunction(()=>!document.querySelector('.modal-box')); ok(sent.length>n0,'Kiểm tra lại và gửi ⇒ gửi được');
    // v24.7: gửi thử cũng bị chặn khi còn thiếu; bổ sung xong gửi lại đúng option self
    UPD=[]; GAP=['2026-10-30']; await open(); await p.click('.radio-card:has(input[value=self])'); await p.click('#sr-btn'); await p.waitForSelector('#v245'); ok(/Kiểm tra lại và gửi thử/.test(await tx()),'gửi thử còn thiếu ⇒ hộp nêu mục thiếu');
    if(process.argv.includes('--shots') && vp.width>999){ fs.mkdirSync(path.resolve(__dirname,'../../updates/v24.7'),{recursive:true}); await p.waitForTimeout(400); await (await p.$('#v245')).screenshot({path:path.resolve(__dirname,'../../updates/v24.7/thu.jpg'),type:'jpeg',quality:82}); }
    const n1=sent.length; GAP=null; await p.click('#v245-go'); await p.waitForFunction(()=>!document.querySelector('.modal-box')); ok(sent.length>n1&&/option"?[=:]"?self/.test(sent.slice(n1).join('\n')),'đủ ⇒ gửi thử được (option=self)');
    if(vp.width>999){ await p.evaluate(()=>setLang('en')); await open(); await p.waitForTimeout(400); ok(await p.evaluate(()=>/Send officially to my team/.test(document.querySelector('.radio-cards').textContent)&&/for preview only/.test(document.querySelector('.radio-cards').textContent)&&document.getElementById('sr-btn').textContent==='Send officially'),'bản tiếng Anh'); }
    ok(!errs.length,'không lỗi trang '+errs.join('; ')); await ctx.close();
  }
  await b.close(); process.exit(bad?1:0);
})();
