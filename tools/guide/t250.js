/* Kiểm thử v25.0: bỏ phòng ban Management · việc giao chéo Sales & Marketing ⇄ Back Office (thấy + cập nhật ngay trong phần của phòng mình, ghi đúng file gốc).
   Chạy: NODE_PATH=$(npm root -g) node tools/guide/t250.js [--shots]  — dữ liệu bịa */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
const S0=(no,n,pic,x={})=>({no,row:0,subTask:n,name:n,pic,status:'To Do',progress:0,start:'2026-10-05',planned:'2026-10-09',revised:'',result:'',...x});
const store=()=>({
  marketing:[
    {no:'35',row:10,keyTask:'Demo Seminar Hà Nội',type:'Marketing-Event',pic:'Thuong',status:'In Progress',progress:30,start:'2026-10-01',planned:'2026-10-31',subs:[S0('35.1','Đặt phòng họp','Trang'),S0('35.2','Thanh toán khách sạn','Mai',{status:'In Progress',progress:25,planned:'2026-10-06'})]},
    {no:'36',row:20,keyTask:'Tờ rơi sản phẩm mẫu',type:'Marketing-Design',pic:'Thuong',status:'In Progress',progress:0,start:'2026-10-05',planned:'2026-10-20',subs:[S0('36.1','Thiết kế','Thuong')]}],
  backoffice:[
    {no:'168',row:50,keyTask:'Báo cáo mẫu Q1',type:'Legal',pic:'Hoa',status:'In Progress',progress:50,start:'2026-10-01',planned:'2026-10-30',subs:[S0('168.1','Lập bảng số liệu','Mai',{status:'Completed',progress:100}),S0('168.2','Xác nhận chi phí sự kiện','Thuong',{result:'Đã nhận mẫu'}),S0('168.3','Trình ký','Hoa')]},
    {no:'35',row:9,keyTask:'Hồ sơ kho mẫu',type:'Inventory',pic:'Mai',status:'To Do',progress:0,start:'2026-10-05',planned:'2026-10-10',subs:[S0('35.1','Kiểm kê','Mai')]}] });
const HOME={marketing:/^(Tuyen|Giang|Thuong|Trang|Duc Anh|Minh Trang|Viet)$/,backoffice:/^(Nguyen Ha|Hoa|Mai|Hau|Ngoc|Dam Ha|Dam Viet)$/};
(async()=>{
  const b=await chromium.launch(); let bad=0; const ok=(c,t,x)=>{ console.log((c?'✓ ':'✗ ')+t+(c||x===undefined?'':' '+JSON.stringify(x))); if(!c) bad++; };
  const shot=process.argv.includes('--shots'); if(shot) fs.mkdirSync(path.resolve(__dirname,'../../updates/v25.0'),{recursive:true});
  const open=async(pic,src,vp,o={})=>{ const ctx=await b.newContext({viewport:vp,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh',serviceWorkers:'block',deviceScaleFactor:shot?2:1}); const p=await ctx.newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(e.message)); p.setDefaultTimeout(9000);
    await p.addInitScript(([pic,src])=>{ if(sessionStorage.getItem('__i')) return; sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic',pic); localStorage.setItem('mmh_src',src); },[pic,src]);
    await p.clock.setFixedTime(new Date('2026-10-07T09:00:00+07:00')); await M.install(p,{noChecks:true}); const DB=p.DB=store(); p.W=[]; let ver=1;
    await p.route(/script\.google\.com/, async r=>{ const u=new URL(r.request().url()), dep=u.pathname.split('/')[3]||'', s=/^AKfycbxW/.test(dep)?'backoffice':/^AKfycbzn/.test(dep)?'marketing':/^AKfycbzK/.test(dep)?'cũ':''; const q=Object.fromEntries(u.searchParams), a=q.action, cb=q.callback;
      if(s==='cũ') p.W.push(['GỌI MANAGEMENT',a]); if(!s||s==='cũ') return r.fallback(); const send=d=>r.fulfill({status:200,contentType:cb?'application/javascript':'application/json',headers:{'access-control-allow-origin':'*'},body:cb?cb+'('+JSON.stringify(d)+');':JSON.stringify(d)}); const L=DB[s], find=no=>{ for(const k of L){ if(k.no===no) return k; const x=k.subs.find(y=>y.no===no); if(x) return x; } };
      if(a==='boot'||a==='weekly') return send({ok:true,source:s,picList:M.ROSTER||[],pics:[],managers:[],typeOptions:['Legal'],keyTasks:JSON.parse(JSON.stringify(L)),monthly:[],activityLog:[],v:s+ver}); if(a==='version') return send({ok:true,source:s,v:s+ver});
      if(a==='myTasks') return send({ok:true,source:s,tasks:L.flatMap(k=>k.subs).filter(x=>x.pic===q.pic&&!/Complet/.test(x.status)).map(x=>({no:x.no,name:x.name,pic:x.pic,overdue:(x.revised||x.planned)<'2026-10-07'}))});
      if(a==='crossTasks'){ const v='c'+ver; if(q.since===v) return send({ok:true,source:s,same:true,v}); return send({ok:true,source:s,v,keyTasks:JSON.parse(JSON.stringify(L)).map(k=>({...k,fxN:k.subs.length,fxPct:k.progress,subs:k.subs.filter(x=>HOME[q.home].test(x.pic)||HOME[q.home].test(k.pic))})).filter(k=>k.subs.length)}); }
      if(a==='mgMap') return send({ok:true,map:{'20.4':'168.2'}});
      if(/^(update|addSub|delete)/.test(a)){ p.W.push([s,a,q]); ver++; if(a==='addSub'){ const k=L.find(x=>x.no===q.keyNo); if(!k) return send({ok:false,error:'Không tìm thấy Key Task '+q.keyNo}); const no=k.no+'.'+(k.subs.length+1); k.subs.push(S0(no,q.name,q.pic,{status:q.status,start:q.start,planned:q.planned})); return send({ok:true,no,row:99,task:{},v:s+ver}); }
        const x=find(q.no); if(!x) return send({ok:false,error:'Không tìm thấy '+q.no}); for(const f of ['status','result','revised','planned','pic']) if(q[f]!==undefined) x[f]=q[f]; if(q.progress!==undefined&&q.progress!=='') x.progress=+q.progress; return send({ok:true,no:q.no,v:s+ver}); }
      return r.fallback(); });
    await p.goto('file://'+path.resolve(__dirname,'../../index.html')+(o.hash||'')); await p.waitForFunction(pic=>window.S&&S.user&&S.user.pic===pic&&document.getElementById('app').style.display==='block'&&(S.keyTasks||[]).length,pic,{timeout:20000});
    await p.addStyleTag({content:'#upd,#au-nudge,#toast,#asg-ov,#nt-ov,#nt-letter,#kpn,#rhn-toast{display:none!important}'}); await p.waitForFunction(()=>(S.keyTasks||[]).some(k=>k.__fx),null,{timeout:15000}).catch(()=>{}); return p; };
  const nos=p=>p.evaluate(()=>S.keyTasks.map(k=>k.no+':'+k.subs.map(s=>s.no).join('/')).join(' ')), wait=(p,n)=>p.waitForFunction(()=>!OUTBOX.pending()).then(()=>p.waitForTimeout(300));
  for(const vp of [{width:1400,height:900},{width:390,height:800}]){ const m=vp.width<700;
    console.log('— Thuong (Sales & Marketing) '+vp.width); let p=await open('Thuong','marketing',vp);
    ok(await nos(p)==='35:35.1/35.2 36:36.1 B168:B168.2','thấy việc Back Office giao cho mình, chỉ đúng phần của phòng mình',await nos(p));
    ok(await p.evaluate(()=>document.querySelectorAll('#sourcetabs .src-tab').length)===2 && !await p.evaluate(()=>/Management/.test(document.getElementById('sourcetabs').textContent)),'chỉ còn 2 phòng ban, không còn Management');
    ok(await p.evaluate(()=>ktProgress(S.keyTasks.find(k=>k.no==='B168')))===50,'% của key = % thật cả key');
    await p.evaluate(()=>switchTab('detail')); await p.waitForTimeout(900); ok(await p.evaluate(()=>!!document.getElementById('sub-B168.2')&&getComputedStyle(document.querySelector('.kt-panel[data-kno="B168"] .kt-title'),'::before').content)==='"Back Office"','Cập nhật công việc: có việc + nhãn Back Office');
    if(shot&&!m){ await p.evaluate(()=>{ const x=document.querySelector('.kt-panel[data-kno="B168"]'); x.scrollIntoView({block:'center'}); }); await p.waitForTimeout(500); await p.screenshot({path:path.resolve(__dirname,'../../updates/v25.0/giaocheo.jpg'),type:'jpeg',quality:82,clip:{x:0,y:0,width:1400,height:760}}); }
    await p.evaluate(()=>quietSave('B168.2',{action:'updateResult',no:'B168.2',result:'Đã xác nhận chi phí'})); await p.waitForTimeout(600); await wait(p);
    let w=p.W.at(-1); ok(w&&w[0]==='backoffice'&&w[2].no==='168.2'&&w[2].expect==='Xác nhận chi phí sự kiện','ghi kết quả về đúng file Back Office, đúng dòng',w); ok(p.DB.backoffice[0].subs[1].result==='Đã xác nhận chi phí'&&p.DB.marketing.every(k=>k.subs.every(s=>s.result!=='Đã xác nhận chi phí')),'file Sales & Marketing không bị đụng');
    await p.waitForTimeout(2600); ok(await p.evaluate(()=>findSub('B168.2').result)==='Đã xác nhận chi phí','đọc lại vẫn đúng kết quả mới');
    await p.evaluate(()=>apiPost({action:'updateStatus',no:'B168.2',status:'Completed',progress:100})); await wait(p); ok(p.DB.backoffice[0].subs[1].status==='Completed','đánh Xong được');
    await p.evaluate(()=>doAddSub({kno:'B168',name:'Gửi hoá đơn',pic:'Thuong',status:'To Do',start:'2026-10-07',planned:'2026-10-08'})); await wait(p); await p.waitForTimeout(2600); w=p.W.at(-1); ok(w[0]==='backoffice'&&w[1]==='addSub'&&w[2].keyNo==='168','thêm sub-task dưới key của Back Office ⇒ ghi vào Back Office',w);
    ok(await p.evaluate(()=>{ const k=S.keyTasks.find(k=>k.no==='B168'); return k.subs.filter(s=>s.name==='Gửi hoá đơn').map(s=>s.no).join(); })==='B168.4','sub-task mới hiện 1 dòng, đúng số',await nos(p));
    await p.evaluate(()=>apiPost({action:'updateStatus',no:'35.1',status:'In Progress',progress:25})); await wait(p); w=p.W.at(-1); ok(w[0]==='marketing'&&w[2].no==='35.1','việc của phòng mình vẫn ghi file của mình (trùng số 35.1 không lẫn)',w);
    await p.evaluate(()=>switchSource('backoffice')); await p.waitForFunction(()=>S.source==='backoffice'&&S.keyTasks.some(k=>k.no==='168')&&S.keyTasks.some(k=>k.no==='M35')); ok(await nos(p)==='168:168.1/168.2/168.3/168.4 35:35.1 M35:M35.2','sang Back Office: số trở lại bình thường, thấy việc Sales & Marketing giao',await nos(p)); ok(!p.errs.length,'không lỗi trang',p.errs); await p.context().close();
    console.log('— Mai (Back Office) '+vp.width); p=await open('Mai','management',vp); ok(await p.evaluate(()=>S.source)==='backoffice','máy đang nhớ Management ⇒ mở Back Office');
    ok(await nos(p)==='168:168.1/168.2/168.3 35:35.1 M35:M35.2','thấy việc Sales & Marketing giao',await nos(p)); await p.waitForTimeout(3500);
    ok(await p.evaluate(()=>[totalMyTasks(),document.querySelector('#v211-od .n')?.textContent,(S.crossCount||{}).marketing].join())==='2,1,0','đếm việc chưa xong / quá hạn không bị gấp đôi',await p.evaluate(()=>[totalMyTasks(),document.querySelector('#v211-od .n')?.textContent,S.crossCount]));
    await p.evaluate(()=>switchTab('calendar')); await p.waitForTimeout(800); ok(await p.evaluate(()=>!!document.querySelector('[data-tno="M35.2"]')),'Lịch làm việc có việc phòng kia giao');
    if(shot&&!m){ await p.screenshot({path:path.resolve(__dirname,'../../updates/v25.0/lich.jpg'),type:'jpeg',quality:82,clip:{x:0,y:0,width:1400,height:760}}); }
    await p.evaluate(()=>c10Open('M35.2')); await p.waitForTimeout(700); ok(await p.evaluate(()=>/Thanh toán khách sạn/.test(document.getElementById('modals').innerHTML)),'bấm mở được hộp cập nhật'); await p.evaluate(()=>closeModal());
    ok(!p.W.some(x=>x[0]==='GỌI MANAGEMENT'),'không gọi máy chủ Management',p.W); ok(!p.errs.length,'không lỗi trang',p.errs); await p.context().close(); }
  console.log('— link email cũ'); let p=await open('Thuong','marketing',{width:1400,height:900},{hash:'#task=management:20.4'}); await p.waitForFunction(()=>S.source==='backoffice'&&S.tab==='detail'&&document.getElementById('sub-168.2')).then(()=>ok(1,'#task=management:20.4 ⇒ mở đúng việc 168.2 ở Back Office'),()=>ok(0,'link cũ')); await p.context().close();
  await b.close(); console.log(bad?bad+' lỗi':'Đạt hết'); process.exit(bad?1:0);
})();
