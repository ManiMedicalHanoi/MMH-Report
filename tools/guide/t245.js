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
    await p.goto('file://'+path.resolve(__dirname,'../../index.html'));
    await p.waitForFunction(()=>window.S&&S.user&&S.user.pic==='Giang'&&document.getElementById('app').style.display==='block',null,{timeout:20000});
    await p.addStyleTag({content:'#upd,#au-nudge,#toast,#asg-ov,#nt-ov{display:none!important}'}); await p.waitForTimeout(1500);
    const open=()=>p.evaluate(()=>{ if(window.UPD&&UPD.isOpen&&UPD.isOpen()) UPD.close(); openSendReport(); });
    const st=()=>p.evaluate(()=>[document.querySelector('input[name=ropt]:checked').value, document.getElementById('sr-btn').textContent, document.querySelectorAll('.radio-card.sel').length]);
    await open(); ok(JSON.stringify(await st())==='["dept","Gửi chính thức",1]','mở hộp ⇒ chọn sẵn gửi chính thức '+vp.width);
    if(process.argv.includes('--shots') && vp.width>999){ fs.mkdirSync(path.resolve(__dirname,'../../updates/v24.5'),{recursive:true}); await p.waitForTimeout(400); await (await p.$('.modal-box')).screenshot({path:path.resolve(__dirname,'../../updates/v24.5/gui.jpg'),type:'jpeg',quality:82}); }
    await p.click('.radio-card:has(input[value=self])'); ok(JSON.stringify(await st())==='["self","Gửi thử cho tôi",1]','chọn gửi thử ⇒ nút đổi chữ');
    await p.click('.radio-card:has(input[value=dept])'); await p.click('#sr-btn'); await p.waitForTimeout(2500);
    ok(sent.length>0 && /option"?[=:]"?dept/.test(sent.join('\n')),'bấm nút ⇒ gửi option=dept');
    if(vp.width>999){ await p.evaluate(()=>setLang('en')); await open(); await p.waitForTimeout(400); ok(await p.evaluate(()=>/Send officially to my team/.test(document.querySelector('.radio-cards').textContent)&&document.getElementById('sr-btn').textContent==='Send officially'),'bản tiếng Anh'); }
    ok(!errs.length,'không lỗi trang '+errs.join('; ')); await ctx.close();
  }
  await b.close(); process.exit(bad?1:0);
})();
