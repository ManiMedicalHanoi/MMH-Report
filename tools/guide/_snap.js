/* chụp nhanh giao diện: node _snap.js <pic> <src> <out dir> tab1 tab2 … */
const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), M=require('./mock.js');
const http=require('http'), root=path.resolve(__dirname,'../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const port=8790+Math.floor(Math.random()*9);
const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split('?')[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); } else { r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'}); r.end(d); } }); }).listen(port);
const [pic,src,out,...tabs]=process.argv.slice(2);
const LOC={Giang:'mmh.product','Minh Trang':'mmh.admin',Thuong:'mmh.marketing',Tuyen:'mmh.sales','Nguyen Ha':'nt.ha'};
(async()=>{
  const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1440,height:900},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(([pic,src,loc])=>{ try{ if(sessionStorage.getItem('__i')) return; }catch(_){ return; } sessionStorage.setItem('__i','1'); localStorage.setItem('mmh_pic',pic); localStorage.setItem('mmh_src',src);
    localStorage.setItem('mmh_upd_seen_all','1');
    localStorage.setItem('mmh_tk',JSON.stringify({tk:'mocktk.'+loc,exp:Date.now()+90*864e5,user:{email:loc+'@manimedicalhanoi.com',local:loc,pic:pic,level:pic==='Giang'?'lead':'staff',admin:pic==='Giang'}})); },[pic,src,LOC[pic]||'x']);
  await p.clock.setFixedTime(new Date('2026-10-07T09:00:00+07:00'));
  const MG=[{no:'12',row:110,keyTask:'Nylon 11-0 cho phòng khám',pic:'Nguyen Ha',status:'In Progress',type:'Management',start:'2026-10-01',planned:'2026-10-31',subs:[
    {no:'12.1',row:111,subTask:'Theo dõi phản hồi mẫu của Dr. Chau',pic:'Giang',status:'In Progress',progress:40,start:'2026-10-01',planned:'2026-10-05'},
    {no:'12.2',row:112,subTask:'Kiểm tra số đăng ký Nylon 11',pic:'Dam Ha',status:'To Do',start:'2026-10-06',planned:'2026-10-09'},
    {no:'12.3',row:113,subTask:'Giao hàng mẫu cho Dr. Chau',pic:'Minh Trang',status:'To Do',start:'2026-10-07',planned:'2026-10-08'}]}];
  await M.install(p,{noChecks:true,mgmt:MG});
  await p.goto('http://127.0.0.1:'+port+'/index.html');
  await p.evaluate(()=>{ if(window.UPD) UPD.active=function(){ return []; }; if(window.ASG) ASG.unseen=function(){ return []; }; });
  await p.waitForFunction(()=>window.S&&S.user&&document.getElementById('app').style.display==='block',null,{timeout:20000});
  await p.waitForTimeout(2500);
  await p.evaluate(()=>{ document.querySelectorAll('.upd-ov,#upd,#dl,#asg-ov,#nt-ov,#asg,.asg-ov,#kpn').forEach(e=>e.remove()); try{ __tourClean&&__tourClean(); }catch(_){} });
  const kill=()=>p.evaluate(()=>{ document.querySelectorAll('#kpn,#rhn-toast,#upd,#dl,#nt-letter').forEach(e=>e.style.display='none'); });
  await p.waitForTimeout(1500); await kill();
  if(process.env.DBG) console.log(await p.evaluate(e=>{ try{ return JSON.stringify(eval(e)); }catch(x){ return 'ERR '+x.message; } }, process.env.DBG));
  for(const t of tabs){ await p.evaluate(t=>switchTab(t),t); await p.waitForTimeout(1500); await kill();
    await p.screenshot({path:out+'/'+pic.replace(' ','')+'_'+src+'_'+t+'.png',fullPage:!!process.env.FULL}); }
  if(errs.length) console.log('ERR',errs.slice(0,5));
  await b.close(); srv.close();
})();
