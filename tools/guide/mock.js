const fs=require('fs');
const D=JSON.parse(fs.readFileSync(__dirname+'/data.json','utf8'));
const ROSTER_NAMES={Giang:'mmh.product',Thuong:'mmh.marketing',Tuyen:'mmh.sales','Minh Trang':'mmh.admin',Khang:'mmh.saigon2','Viet Ha':'mmh.surgical',Vinh:'mmh.dental2',Phuong:'mmh.dental3',Viet:'mmh.dental','Duc Anh':'mmh.design','Bui Trang':'mmh.oem'};
const SESS=[
 {sid:'S20260925-01',date:'2026-09-25',timeFrom:'14:00',timeTo:'16:00',topic:'Ophthalmic Suture & Knife — kiến thức sản phẩm',trainer:'Giang',audience:'MMH - Surgical Sales team',status:'Done',type:'Internal',category:'Product',invited:true,canEdit:true,location:'Phòng họp tầng 5',folderUrl:'https://drive.google.com/drive/folders/demo1'},
 {sid:'S20261003-01',date:'2026-10-03',timeFrom:'09:00',timeTo:'10:30',topic:'Dia-burs IPR-01EF — case lâm sàng & USP',trainer:'Giang',audience:'MMH - Dental Sales team',status:'Done',type:'Internal',category:'Product',invited:true,canEdit:true,location:'Online · Google Meet',folderUrl:'https://drive.google.com/drive/folders/demo2'},
 {sid:'S20261008-01',date:'2026-10-08',timeFrom:'15:00',timeTo:'16:00',topic:'Quy trình đề xuất & báo cáo công tác trên Report Hub',trainer:'Thuong',audience:'MMH - Sales & Marketing',status:'Plan',type:'Internal',category:'SOP',invited:true,canEdit:false,location:'Phòng họp tầng 5',folderUrl:'https://drive.google.com/drive/folders/demo3'},
 {sid:'S20261014-01',date:'2026-10-14',timeFrom:'09:00',timeTo:'10:30',topic:'Mani Dental product — Key SKUs FY68',trainer:'Giang',audience:'MMH - Sales team',status:'Plan',type:'Internal',category:'Product',invited:false,canEdit:true,location:'Phòng họp tầng 5'},
 {sid:'S20261022-01',date:'2026-10-22',timeFrom:'14:00',timeTo:'15:30',topic:'Jizai — kỹ thuật nội nha cơ bản cho Sales',trainer:'Viet',audience:'MMH - Dental Sales team',status:'Plan',type:'Internal',category:'Product',invited:true,canEdit:false,location:'Lab Kim · Hà Nội',folderUrl:'https://drive.google.com/drive/folders/demo4'},
];

/* ⭐ v18.8 — MMH Library (Training Hub v3.35 rhLibList / rhLibAttach) */
const LIBV=(()=>{ let v=[]; try{ v=JSON.parse(fs.readFileSync(__dirname+'/lib_catalog.json','utf8')).videos||[]; }catch(e){}
  return v.map(x=>({id:x.id,title:x.title,category:x.category,group:x.group,product:x.product,topic:x.topic,desc:x.desc,duration:x.duration,mb:x.mb,thumb:x.thumb||'',attached:false,blocked:''})); })();
const LIBA={};   // sid -> [id]
const FILES={
 'S20260925-01':[['Ophthalmic Suture — Product Guide FY68.pptx','application/vnd.openxmlformats-officedocument.presentationml.presentation','6.8 MB'],['Ophthalmic Knife — Catalogue.pdf','application/pdf','3.1 MB'],['Bài kiểm tra sau đào tạo','application/vnd.google-apps.form',''],['Ghi chú buổi học','application/vnd.google-apps.document','']],
 'S20261008-01':[['Hướng dẫn Business Trip trên Report Hub.pdf','application/pdf','2.4 MB'],['Mẫu báo cáo công tác','application/vnd.google-apps.document','']],
 'S20261022-01':[['Jizai — Endo basics.pptx','application/vnd.openxmlformats-officedocument.presentationml.presentation','12.6 MB']],
};
function mats(sid){ const f=(LIBA[sid]||[]).map((id,i)=>{ const v=LIBV.find(x=>x.id===id)||{}; return {id:'V'+i,name:v.title,mime:'video/mp4',kind:'video',sizeText:Math.round(v.duration||0)+' giây',url:'https://manimedicalhanoi.github.io/Training-Hub/media/lib/'+id+'.mp4',preview:'https://manimedicalhanoi.github.io/Training-Hub/media/lib/'+id+'.mp4',isVideo:true}; }).concat((FILES[sid]||[]).map((x,i)=>({id:sid+'-'+i,name:x[0],mime:x[1],sizeText:x[2],url:'https://drive.google.com/file/d/'+sid+i+'/view',preview:'https://drive.google.com/file/d/'+sid+i+'/preview',download:'https://drive.google.com/uc?export=download&id='+sid+i})));
  return {ok:true,files:f,folderUrl:'https://drive.google.com/drive/folders/'+sid,canUpload:true}; }
const META={ok:true,me:{name:'Giang',email:'mmh.product@manimedicalhanoi.com',position:'Product Team Leader',canCreate:true},
  meta:{categories:['Product','SOP','Skill','Compliance'],types:['Internal','External'],trainers:['Giang','Thuong','Tuyen','Viet','Nguyen Ha'],locations:['Phòng họp tầng 5','Online · Google Meet','Lab Kim · Hà Nội']},
  groups:[{name:'MMH - Sales team',type:'group',count:9,emails:['a1','a2','a3','a4','a5','a6','a7','a8','a9'].map(x=>x+'@manimedicalhanoi.com')},{name:'MMH - Dental Sales team',type:'group',count:4,emails:[]},{name:'MMH - Surgical Sales team',type:'group',count:3,emails:[]},{name:'MMH - Marketing team',type:'group',count:5,emails:[]},{name:'MMH - Sales & Marketing',type:'group',count:14,emails:[]}],
  users:Object.keys(ROSTER_NAMES).map(n=>({name:n,email:ROSTER_NAMES[n]+'@manimedicalhanoi.com'}))};
function tripInfo(id){
  const t=D.trip.events.find(e=>String(e.row)===String(id)||String(e.id)===String(id))||D.trip.events.find(e=>e.pic==='Giang');
  return {ok:true,trip:{id:t.row,pic:t.pic,hubPic:t.pic,dest:t.destination,start:t.date,finish:t.endDate,days:t.days,co:t.coTraveler||'No',equip:t.equipment||'Laptop',purpose:t.purpose,expect:t.expected,schedule:t.schedule,
    estCost:'Vé máy bay: 4.200.000\nKhách sạn: 2.400.000\nDi chuyển & ăn uống: 1.850.000',total:t.costTotal,approval:t.status,approved:/approv/i.test(t.status),folder:t.folder,report:t.report||'',reportDate:t.reportDate||'',canReport:t.pic==='Giang'&&/approv/i.test(t.status),canEdit:false,canDelete:false}};
}
/* ⭐ v19.6 — nội dung email báo cáo công tác (tự gửi từ hộp thư) */
function TRIPMAIL_M(t,b){ b=b||{}; const esc=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
  return {to:['nt.ha@manimedicalhanoi.com'],cc:['tt.tuyen@manimedicalhanoi.com','thuong@manimedicalhanoi.com'],subject:'Business Trip Report - '+t.pic+' - '+t.dest+' - From 10/10/2026 to 12/10/2026',
    html:'<html><body style="font-family:Calibri,sans-serif;font-size:11pt"><p>Dear Ha-san,</p><p>Dear Tuyen-san,</p><p>Here is my report for business trip at <b>'+esc(t.dest)+'</b>:</p><p><b>I. Key Activities</b><br>'+esc(b.keyActivities||'Gặp 6 phòng khám, demo JIZAI')+'</p><p><b>II. Key Findings</b><br>'+esc(b.keyFindings||'2 phòng khám muốn dùng thử')+'</p><p><b>III. Follow Up Actions</b><br>'+esc(b.followUp||'Gửi mẫu tuần sau')+'</p><p>Best regards,<br><b>'+esc(t.pic)+'</b></p></body></html>',
    me:'giang@manimedicalhanoi.com'}; }
const KEY=[
 {no:'1',row:10,keyTask:'FY68 Product plan — Dental',pic:'Giang',status:'On going',type:'Plan',start:'2026-10-01',planned:'2026-10-31',progress:40,subs:[
   {no:'1.1',row:11,subTask:'Chốt danh mục Key SKUs Dental FY68',pic:'Giang',status:'On going',start:'2026-10-05',planned:'2026-10-07',progress:60},
   {no:'1.2',row:12,subTask:'Bảng giá & chính sách KM Q3',pic:'Giang',status:'Not started',start:'2026-10-08',planned:'2026-10-09'}]},
 {no:'2',row:20,keyTask:'Ophthalmic — tender FY68',pic:'Giang',status:'On going',type:'Tender',start:'2026-10-01',planned:'2026-10-20',subs:[
   {no:'2.1',row:21,subTask:'Hồ sơ thầu BV Mắt TW',pic:'Giang',status:'On going',start:'2026-10-06',planned:'2026-10-06'},
   {no:'2.2',row:22,subTask:'Review spec chỉ khâu với NPP I Care',pic:'Giang',status:'Not started',start:'2026-10-07',planned:'2026-10-08'}]},
 {no:'4',row:40,keyTask:'20261019 Dental Products_Seminar_Dr. Nguyen Thanh Dung, Dr. Hau_Ho Chi Minh',pic:'Thuong',status:'In Progress',type:'Marketing-Event',start:'2026-10-19',planned:'2026-10-19',
   result:'Seminar 2 chuyên đề, mục tiêu 40 bác sĩ',subs:[
   {no:'4.3',row:43,subTask:'Tuyển sinh_Design post_Before event',pic:'Minh Trang',status:'Completed',start:'2026-10-03',planned:'2026-10-03',progress:100,vSrc:'E:9x1',vMeta:{s:'eventpost',t:'Design post',pg:'Mani Dental',ts:'On air đúng hạn'},result:'Status: On air đúng hạn\nhttps://www.facebook.com/share/p/demo1/'},
   {no:'4.4',row:44,subTask:'Recap_Photo_After event',pic:'Minh Trang',status:'To Do',start:'2026-10-21',planned:'2026-10-21',vSrc:'E:9x2',vMeta:{s:'eventpost',t:'Photo',pg:'Mani Dental',ts:''},result:'Status: (chưa có)'},
   {no:'4.1',row:41,subTask:'Truyền thông: Agenda sự kiện',pic:'Minh Trang',status:'Not started',start:'2026-10-06',planned:'2026-10-08'},
   {no:'4.2',row:42,subTask:'Đặt phòng hội thảo',pic:'Thuong',status:'On going',start:'2026-10-05',planned:'2026-10-09'},
   {no:'4.5',row:45,subTask:'Khảo sát bác sĩ · Thói quen sử dụng trâm nội nha',pic:'Giang',status:'In Progress',progress:50,start:'2026-10-07',planned:'2026-10-19',
    result:'Link khảo sát: https://manimedicalhanoi.github.io/MMH-Survey/s/?s=demo123\nGửi email + QR cho Marketing: https://manimedicalhanoi.github.io/MMH-Survey/s/gui.html?s=demo123'}]},
 {no:'3',row:30,keyTask:'Weekly report & meeting',pic:'Giang',status:'On going',type:'Routine',start:'2026-10-05',planned:'2026-10-09',subs:[
   {no:'3.1',row:31,subTask:'Weekly meeting Sales & Marketing',pic:'Giang',status:'Completed',start:'2026-10-05',planned:'2026-10-05'}]},
 {no:'5',row:50,keyTask:'Internal Meeting 102026 · Marketing',pic:'Thuong',status:'To Do',type:'Plan',start:'2026-10-01',planned:'2026-10-31',subs:[]},
 {no:'6',row:60,keyTask:'MMH Monthly Meeting FY68',pic:'Nguyen Ha',status:'In Progress',type:'Plan',start:'2026-09-01',planned:'2027-08-31',subs:[{no:'6.1',row:61,subTask:'202609',pic:'Nguyen Ha',status:'Completed',start:'2026-09-01',planned:'2026-09-30'},{no:'6.2',row:62,subTask:'202610',pic:'Nguyen Ha',status:'To Do',start:'2026-10-01',planned:'2026-10-31'}]},
];
const ROSTER=require('./roster.json');
/* ★ v15.5 — giả lập Training Hub v3.12: việc được giao (rhAssign*) */
const ASSIGN=[{id:'A2610060901',createdAt:'2026-10-06 09:01',src:'marketing',no:'4.1',name:'Truyền thông: Agenda sự kiện',keyTask:'20261019 Dental Products_Seminar_Dr. Nguyen Thanh Dung, Dr. Hau_Ho Chi Minh',pic:'Minh Trang',assigner:'Thuong',start:'2026-10-06',due:'2026-10-08',seen:false,done:false},
  {id:'A2610020800',createdAt:'2026-10-02 08:00',src:'marketing',no:'2.2',name:'Review spec chỉ khâu với NPP I Care',keyTask:'Ophthalmic — tender FY68',pic:'Giang',assigner:'Tuyen',start:'2026-10-07',due:'2026-10-08',seen:true,done:false}];
/* ★ v16.3 — việc Giang đã giao (theo dõi + trao đổi) */
ASSIGN.push({id:'A2610050930',createdAt:'2026-10-05T09:30:00',src:'marketing',no:'1.1',name:'Viết bài giới thiệu Key SKUs',keyTask:'FY68 Product plan — Dental',pic:'Minh Trang',assigner:'Giang',start:'2026-10-05',due:'2026-10-10',seen:true,seenAt:'2026-10-06T09:41:00',done:false,via:'own',
    replies:[{by:'Minh Trang',at:'2026-10-06T10:05:00',text:'Em nhận việc ạ, thứ Sáu em gửi bản nháp để chị duyệt.'}]},
  {id:'A2610040800',createdAt:'2026-10-04T08:00:00',src:'marketing',no:'2.1',name:'Báo cáo thị trường Bạc Liêu',keyTask:'Ophthalmic — tender FY68',pic:'Khang',assigner:'Giang',start:'2026-10-04',due:'2026-10-07',seen:false,done:false,via:'system',replies:[]},
  {id:'A2610010800',createdAt:'2026-10-01T08:00:00',src:'marketing',no:'3.1',name:'Ảnh sự kiện Jizai',keyTask:'Weekly report & meeting',pic:'Thuong',assigner:'Giang',start:'2026-10-01',due:'2026-10-03',seen:true,seenAt:'2026-10-01T09:00:00',done:true,doneAt:'2026-10-03T16:20:00',via:'own',replies:[]});
const LOG=[];
/* ★ v19.0 — giả lập Training Hub v3.38: hộp thông báo chung RH_Notify (app Sự kiện MKT ghi) */
const RHN=[
  {id:'N1',at:'2026-10-31T09:20:00',to:'Minh Trang',app:'event',kind:'mention',title:'Thuong nhắc đến bạn · Workshop Composite thẩm mỹ răng trước (mẫu)',text:'@Minh Trang đăng bài đếm ngược trước thứ Sáu nhé, key visual đã duyệt.',url:'https://manimedicalhanoi.github.io/MMH-Event-MKTOnline/#ev-EVMAU-1/talk',by:'Thuong',seen:false},
  {id:'N2',at:'2026-10-31T08:05:00',to:'Minh Trang',app:'event',kind:'note',title:'Thuong nhắc đến bạn trong biên bản họp · Triển lãm Răng Hàm Mặt miền Bắc (mẫu)',text:'Họp chốt truyền thông (31/10): @Minh Trang mở form đăng ký + nhóm Zalo',url:'https://manimedicalhanoi.github.io/MMH-Event-MKTOnline/#ev-EVMAU-3/notes',by:'Thuong',seen:false},
  {id:'N3',at:'2026-10-30T16:40:00',to:'Minh Trang',app:'event',kind:'assign',title:'Việc mới: Bài đăng teaser · Webinar nội nha với trâm JIZAI (mẫu)',text:'• Bài đăng teaser (hạn 01/11 (CN))',url:'https://manimedicalhanoi.github.io/MMH-Event-MKTOnline/#t-T1',by:'Thuong',seen:true},
  {id:'N4',at:'2026-10-31T10:00:00',to:'Giang',app:'event',kind:'review',title:'Chờ duyệt: Key visual / poster sự kiện',text:'• Key visual / poster sự kiện (hạn 30/10)',url:'https://manimedicalhanoi.github.io/MMH-Event-MKTOnline/#t-T2',by:'Duc Anh',seen:false}];
/* ★ v15.5 — giả lập MMH Calendar Feed v3.2: danh mục chọn + ghi dữ liệu Marketing */
const MKOPT={
  offline:{type:['Seminar','Workshop','Exhibition','Presentation','Webinar'],prod:['Jizai','Composite','Dental Products','Acrylic','Dental Suture',"Bleach'N Shine",'Ophthalmic Suture','Ophthalmic knife','Ophthalmic Products'],
    seg:['Dental/MMG','Surgical/Eyeless'],place:['Hanoi','Hai Phong','Hue','Da Nang','Ho Chi Minh','Can Tho','Nghe An','Quang Ninh'],plan:['Fixed','Not yet fixed'],action:['As planned','Change schedule','Additional','Cancel']},
  event:{format:['Design post','Photo','Video','Reels','Album'],pillar:['Before event','At event','After event','Seasonal'],page:['Mani Dental','Mani Ophthalmic','Mani Thailand'],
    status:['Cancel','Phát sinh','Pending','On air đúng hạn','On air muộn','Chờ duyệt'],kol:['Dr. Lam Dai Phong','Dr. Nguyen Thanh Dung','Dr. Dinh Vu Hieu'],event:['20260927 Jizai_Seminar_Dr. Nguyet Anh, Dr. Phong_Ho Chi Minh','20261019 Dental Products_Seminar_Dr. Nguyen Thanh Dung, Dr. Hau_Ho Chi Minh','20261026-29 Jizai_Workshop_Contemporary Endodontics_Hanoi']},
  product:{ptype:['Burs','Composite','Endo','Dental Suture','Ophthalmic Knife','Ophthalmic Suture'],pillar:['Feature & Benefit','Promotion','Clinical case','How to use'],format:['Design post','Photo','Video','Reels'],
    reason:['New product','Clear stock','Push sales','Brand awareness'],page:['Mani Dental','Mani Ophthalmic'],status:['Cancel','Phát sinh','Pending','On air đúng hạn','On air muộn','Chờ duyệt']}
};
function ymdIso(s){ s=String(s||''); const m=s.match(/^(\d{4})(\d{2})(\d{2})(?:-(\d{2,4}))?/); if(!m) return ['','']; const a=m[1]+'-'+m[2]+'-'+m[3]; let b=a; if(m[4]) b=m[4].length===4?m[1]+'-'+m[4].slice(0,2)+'-'+m[4].slice(2):m[1]+'-'+m[2]+'-'+m[4]; return [a,b]; }
function mkWrite(body){
  const kind=body.kind, op=body.op, data=JSON.parse(body.data||'{}'), src=kind==='offline'?'off':'on', list=D[src].events;
  let row=+body.row||0, it=null;
  if(op==='add'){ row=Math.max(0,...list.filter(x=>kind==='offline'||x.kind===kind).map(x=>x.row))+1; it={kind:kind==='offline'?'offline':kind,row}; list.push(it); }
  else { it=list.find(x=>x.row===row&&(kind==='offline'||x.kind===kind)); if(!it) return {ok:false,error:'Không tìm thấy dòng '+row}; }
  if(op==='delete'){ D[src].events=list.filter(x=>x!==it); return {ok:true,op,kind,row,src:kind==='offline'?'offline':'online',data:D[src]}; }
  const M={offline:{type:'type',prod:'product',seg:'segment',place:'place',topic:'topic',kol:'kol',partner:'partner',plan:'planStatus',action:'actionStatus',tPart:'targetParticipant',tJizai:'targetJizai',tComp:'targetComposite',aSales:'actualSales',folder:'folder',review:'review'},
    event:{event:'event',ctype:'ctype',kol:'kol',format:'format',pillar:'pillar',page:'page',status:'status',plan:'planned',actual:'actual',link:'link',main:'main',note:'note'},
    product:{topic:'topic',ptype:'ptype',pillar:'pillar',format:'format',reason:'reason',page:'page',status:'status',plan:'planned',actual:'actual',link:'link',main:'main'}}[kind];
  Object.keys(data).forEach(k=>{ if(M[k]) it[M[k]]=data[k]; });
  if(data.month) it.month=data.month.slice(0,4)+'-'+data.month.slice(4);
  if(kind==='offline'){ if(data.date){ const [a,b]=ymdIso(data.date); it.date=a; it.endDate=b; } it.status=/cancel/i.test(it.actionStatus||'')?'Cancel':(/^fixed$/i.test(it.planStatus||'')?'Fixed':(it.planStatus||'Plan'));
    it.title=[it.product,it.type,it.kol,it.place].filter(Boolean).join('_'); it.fullName=(it.date||'').replace(/-/g,'')+' '+it.title; }
  else { it.date=it.actual||it.planned||''; it.design=/design/i.test(it.format||''); it.title=kind==='event'?((it.ctype?it.ctype+' · ':'')+(it.event||'').replace(/^\d{8}(?:\s*-\s*\d{2,4})?\s*/,'')):(it.topic||it.ptype); }
  return {ok:true,op,kind,row,src:kind==='offline'?'offline':'online',data:D[src]};
}

const RIDS={}, WLOG=[], TRIPS=[], RPLOG=[];
/* ⭐ v19.1 — KPI (backend kpi ▸ RH_KpiView): rhKpi · rhKpiMail · rhKpiMailPreview · rhKpiMailSend — dữ liệu giả (không phải số thật) */
const KPIMAIL=[], KPISENT=[];
const KPI_PER=['FY68','Q1','Q2','Q3','Q4'].concat(['202609','202610','202611','202612','202701','202702','202703','202704','202705','202706','202707','202708']);
const KPI_STAFF={ Giang:{full:'Hoàng Giang',title:'Product Specialist',team:'Product',dept:'Product',level:'Staff',role:''},
  'Minh Trang':{full:'Nguyễn Minh Trang',title:'Digital Marketing Executive',team:'Marketing',dept:'Marketing',level:'Staff',role:''},
  Thuong:{full:'Lê Thương',title:'Marketing Team Leader',team:'Marketing',dept:'Marketing',level:'Manager',role:'HOD'},
  Viet:{full:'Trần Minh Việt',title:'Sales Representative',team:'Dental',dept:'Sales',level:'Staff',role:''},
  Tuyen:{full:'Trần Thị Tuyên',title:'Sales Manager',team:'',dept:'Sales',level:'Manager',role:'HOD'},
  Dao:{full:'Dao Srisuk',title:'Sales Team Leader',team:'Thailand Surgical',dept:'Sales Thailand',level:'Manager',role:'Team Leader'},
  'Nguyen Ha':{full:'Nguyễn Thị Thu Hà',title:'General Director',team:'',dept:'BOD',level:'Director',role:'Director'} };
const KPI_DEF={ Giang:[['C17-03','On-time Social Media Publishing Rate','Marketing – Digital & Design','%',0.3,[0.95,0.97]],['C12-01','Number of T&E Events – Led by MMH Members – Dental','Marketing – Event Number','events',0.3,[2,3]],['C13-02','Number of Product Content Items Published – Dental','Marketing – New Product Launch','items',0.2,[2,2]],['C21-00','Key Behavioural Indicator Score','People – Behaviour','Point',0.2,[4,4]]],
  'Minh Trang':[['C17-03','On-time Social Media Publishing Rate','Marketing – Digital & Design','%',0.4,[0.9,0.95]],['C17-05','Number of Digital Content Items Created – Facebook & Zalo OA','Marketing – Digital & Design','posts',0.4,[20,24]],['C21-00','Key Behavioural Indicator Score','People – Behaviour','Point',0.2,[4,4]]],
  Viet:[['F4-01','MMH Sales Amount to Distributors – Dental VN','Sales – Turnover','USD',0.4,[52000,61000]],['C1-01','Number of New Customer Accounts – Dental VN','Sales – New Customer Accounts','acc',0.2,[2,2]],['C3-01','Number of Customer Visits – Dealers – Dental VN','Sales – Customer Visits & Co-visits','visits',0.3,[40,40]],['C21-00','Key Behavioural Indicator Score','People – Behaviour','Point',0.1,[4,4]]],
  Dao:[['F4-02','MMH Sales Amount to Distributors – Surgical TH','Sales – Turnover','USD',0.5,[30000,30000]],['C3-02','Number of Customer Visits – Surgical TH','Sales – Customer Visits & Co-visits','visits',0.3,[30,30]],['C21-00','Key Behavioural Indicator Score','People – Behaviour','Point',0.2,[4,4]]] };
const KPI_ACT={ Giang:{'C17-03':[0.96,0.99],'C12-01':[2,1],'C13-02':[4,5],'C21-00':[4,4.5]}, 'Minh Trang':{'C17-03':[0.92,0.97],'C17-05':[22,18],'C21-00':[4,4]},
  Viet:{'F4-01':[49400,67100],'C1-01':[3,1],'C3-01':[38,46],'C21-00':[4,4]}, Dao:{'F4-02':[31500,27600],'C3-02':[28,33],'C21-00':[4,4]} };
function kpiRows(){
  const out=[];
  Object.keys(KPI_DEF).forEach(m=>KPI_DEF[m].forEach(d=>{ const [code,name,group,unit,w,tg]=d, ac=(KPI_ACT[m]||{})[code]||[];
    const v=KPI_PER.map(p=>{ const mi=['202609','202610','202611'].indexOf(p);
      if(mi>=0){ const t=tg[Math.min(mi,1)], a=mi<2?ac[mi]:null, pp=a==null?null:(t?a/t:1); return [t,a,w,pp,pp==null?null:pp*w]; }
      if(p==='Q1'||p==='FY68'){ const avg=unit==='%'||unit==='Point'; const t=avg?tg[1]:tg[0]+tg[1]+tg[1], a=avg?(ac[0]+ac[1])/2:(ac[0]+ac[1]), pp=t?a/t:1; return [t,a,w,pp,pp*w]; }
      if(/^Q/.test(p)) return [tg[1]*3,null,w,null,null];
      return [tg[1],null,w,null,null]; });
    out.push({member:m,code,name,group,unit,pos:(KPI_STAFF[m]||{}).title||'',dept:(KPI_STAFF[m]||{}).dept||'',v}); }));
  return out;
}
const KPI_MAIL_FAKE={ to:'truongbophan@manimedicalhanoi.com, tonggiamdoc@manimedicalhanoi.com', cc:'ketoan@manimedicalhanoi.com' };
function kpiMailData(pic, month){
  const rows=kpiRows().filter(r=>r.member===pic), i=KPI_PER.indexOf(String(month)), iq=KPI_PER.indexOf('Q1'), st=KPI_STAFF[pic]||{};
  const R=rows.map(r=>{ const v=r.v[i]||[]; return {code:r.code,link:'Link',url:'https://example.com/kpi/'+r.code,type:r.group,kpi:r.name,unit:r.unit,w:v[2],t:v[0],a:v[1],p:v[3],pw:v[4]}; }).filter(r=>r.w);
  const tot=R.some(r=>r.pw!=null)?R.reduce((s,r)=>s+(r.pw||0),0):null, qt=rows.reduce((s,r)=>s+((r.v[iq]||[])[4]||0),0);
  const head=pic==='Dao'?'Thailand Lead':(st.dept==='Sales'?'Tuyen':st.dept==='Marketing'?'Thuong':'Thuong');
  return {ok:true,pic,month:+month,q:'Q1',fy:'FY68',rows:R,total:tot,wsum:R.reduce((s,r)=>s+(r.w||0),0),qtotal:qt,to:KPI_MAIL_FAKE.to,cc:KPI_MAIL_FAKE.cc,
    toName:head+', Nguyen Ha',toNames:[head,'Nguyen Ha'],toHonor:[({Tuyen:'chị Tuyên',Thuong:'anh/chị Thuong'})[head]||('anh/chị '+head),'sếp Hà'],toHonorEn:[head.split(' ')[0]+' san','Ha san'],head,dir:'Nguyen Ha',dept:st.dept||'',team:st.team||'',title:st.title||'',miss:[],full:st.full||pic};
}
let KSC_REAL=null;
function kpiHtml(d, f){
  /* dùng đúng hàm dựng email của backend (kho mmh-backend cạnh repo này) nếu có — ảnh chụp giống email thật */
  try{ if(KSC_REAL===null){ const p=require('path').resolve(__dirname,process.env.MMH_BACKEND||'../../../mmh-backend','backends/kpi/KpiSyncCenter.gs'); const vm=require('vm');
      const c={console,Utilities:{formatDate:()=>''},PropertiesService:{getScriptProperties:()=>({getProperty:()=>null})}}; vm.createContext(c); vm.runInContext(require('fs').readFileSync(p,'utf8'),c); KSC_REAL=c; } }catch(e){ KSC_REAL=false; }
  if(KSC_REAL && KSC_REAL.kscMailHtml_) return KSC_REAL.kscMailHtml_(d, f);
  return '<div style="font-family:Arial"><p>'+(f.greeting||'')+'</p><p><b>BÁO CÁO KPI THÁNG (MMHSOP_009-FM01)</b></p><table border="1">'+d.rows.map(r=>'<tr><td>'+r.code+'</td><td>'+((f.names||{})[r.code]||r.kpi)+'</td><td>'+((f.reasons||{})[r.code]||'')+'</td></tr>').join('')+'</table><p>'+(f.next||'')+'</p></div>';
}

const RPL_CAL0=(()=>{ try{ const t=require('fs').readFileSync(require('path').resolve(__dirname,'../../../mmh-backend/backends/marketing/MMH_ReportLog.gs'),'utf8'); return eval('('+t.match(/var RPL_CAL = ([\s\S]*?\n\});/)[1]+')'); }catch(_){ return {}; } })();
/* ★ v16.0 — giả lập đăng nhập email + mã 6 số (Training Hub v3.12). Mã đúng luôn là 123456. TKS ghi tham số tk của mọi lệnh gọi. */
const AUTH_USERS=Object.fromEntries(Object.entries(ROSTER_NAMES).map(([k,v])=>[v,k])), AUTHL=[], TKS=[];
AUTH_USERS['nt.ha']='Nguyen Ha';   /* Giám đốc (v17.4 duyệt công tác) */
/* ★ v16.2 — danh sách RH_Users giả lập cho trang phân quyền (email giả, không phải email thật) */
let _ADMU=null;
let TFP=null;
const SVMAIL=[];   /* ⭐ v20.0: lệnh gửi email khảo sát */
const ADMU=()=>_ADMU||(_ADMU=ROSTER.map((r,i)=>{ const local=ROSTER_NAMES[r.pic]||('mmh.'+r.pic.toLowerCase().replace(/\s+/g,''));
  return {local,email:local+'@mani.inc',pic:r.pic,level:r.level||'pic',admin:r.pic==='Giang',active:true,session:1,dept:'',title:'',perms:{},
    logins:i%5===4?0:3+i,lastLogin:i%5===4?'':new Date(Date.now()-(i%4)*86400000-3600000*(i%7)).toISOString(),lastEmail:''}; }));
Object.keys(ROSTER_NAMES).forEach(k=>{ AUTH_USERS[ROSTER_NAMES[k]]=k; });
async function install(page, o){
  o=o||{};
  if(!o.tr) await page.addInitScript(()=>{ window.__TR_OFF=true; });   /* v25.5: các bài thử cũ chạy trên giao diện cũ; o.tr = thử trang mới (trang/trang.js) */
  const KK=JSON.parse(JSON.stringify(o.mkt||KEY)); let seq=50;   /* dữ liệu task có trạng thái: thêm / xoá / sửa được ghi nhớ như backend thật */
  const lag=o.lag||0; let staleCopy=null, staleUntil=0;
  const snap=()=>{ if(o.staleMs){ if(!staleCopy||Date.now()>staleUntil) staleCopy=JSON.parse(JSON.stringify(KK)); staleUntil=Date.now()+o.staleMs; } };   /* giả lập backend còn đệm dữ liệu cũ */
  let LOCKP=Promise.resolve();   /* như LockService: lệnh ghi xử lý lần lượt */
  const handle=async route=>{
    const req=route.request(); const u=new URL(req.url()); let a=u.searchParams.get('action'); const src=u.searchParams.get('src'); const cb=u.searchParams.get('callback');
    let body=null;
    if(req.method()==='POST'){ const raw=req.postData()||''; if(/^\s*\{/.test(raw)){ try{ body=JSON.parse(raw); a=body.action||a; }catch(_){ body={}; } } else { const pd=new URLSearchParams(raw); a=pd.get('action')||a; try{ body=JSON.parse(pd.get('payload')||'{}'); }catch(_){ body={}; } } }
    else { body=Object.fromEntries(u.searchParams.entries()); }
    let d={ok:true,events:[]};
    TKS.push([a||'',u.searchParams.get('tk')||'',req.method()]);
    /* ⭐ v20.0: khảo sát MMH — nsInfo / nsMailSend (máy chủ survey AKfycbx8l7u4) */
    if(/AKfycbx8l7u4/.test(u.pathname) && /^ns(Info|MailSend)$/.test(a||'')){
      const inf=JSON.parse(require('fs').readFileSync(__dirname+'/sv_info.json','utf8'));
      let out=inf;
      if(a==='nsMailSend'){ SVMAIL.push(body); const sub=KK.find(k=>k.no==='4').subs.find(x=>x.no==='4.5'); if(sub){ sub.status='Completed'; sub.progress=100; }
        out={ok:true,sent:{at:new Date().toISOString(),by:'Giang',to:inf.mail.to,cc:inf.mail.cc,miss:[]},task:Object.assign({},inf.task,{status:'Completed'}),taskOk:true,miss:[],notes:[]}; }
      else if(SVMAIL.length){ out=Object.assign({},inf,{mail:Object.assign({},inf.mail,{sent:{at:new Date().toISOString(),to:inf.mail.to,cc:inf.mail.cc}}),task:Object.assign({},inf.task,{status:'Completed'})}); }
      return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(out)});
    }
    /* ⭐ v19.1: KPI */
    if(/AKfycbx58/.test(u.pathname) && a==='rhKpiSent'){ KPISENT.push(body); const out={ok:true,logged:true}; return route.fulfill({status:200,contentType:cb?'application/javascript':'application/json',headers:{'access-control-allow-origin':'*'},body:cb?cb+'('+JSON.stringify(out)+');':JSON.stringify(out)}); }
    if(/AKfycbx58/.test(u.pathname) && /^rhKpi(Mail|MailPreview|MailSend)?$/.test(a||'')){
      let out;
      if(a==='rhKpi'){ const me=AUTH_USERS[(u.searchParams.get('tk')||'').replace(/^mocktk\./,'')]||'Giang';
        const org=Object.keys(KPI_STAFF).map(k=>({key:k,full:KPI_STAFF[k].full,role:KPI_STAFF[k].role,team:KPI_STAFF[k].team,dept:KPI_STAFF[k].dept,level:KPI_STAFF[k].level}));
        out={ok:true,me:KPI_DEF[me]?me:'Giang',scope:'all',periods:KPI_PER,rows:kpiRows(),staff:KPI_STAFF,org,sync:[],total:true,at:new Date().toISOString(),v:'1.4'}; }
      else { const d0=kpiMailData(body.pic||'Giang', body.month||'202610');
        if(a==='rhKpiMail') out={ok:true,data:d0};
        else if(a==='rhKpiMailPreview') out={ok:true,html:kpiHtml(d0, body)};
        else { KPIMAIL.push(body); out={ok:true,message:'Đã gửi email KPI T'+String(body.month).slice(4)+'/'+String(body.month).slice(0,4)+' tới '+body.to+(body.cc?' · CC '+body.cc:'')}; } }
      return route.fulfill({status:200,contentType:cb?'application/javascript':'application/json',headers:{'access-control-allow-origin':'*'},body:cb?cb+'('+JSON.stringify(out)+');':JSON.stringify(out)});
    }
    /* ⭐ v18.6: nhật ký gửi báo cáo (rpLog, mọi backend) + email tự đánh giá quý (rhSeSend) — dữ liệu giả */
    if(a==='rpLog'||a==='rhSeSend'||(a==='rhKpiMail'&&/AKfycbx58/.test(u.pathname))){
      const dep2=u.pathname.split('/')[3]||'', key=/^AKfycbzn/.test(dep2)?'marketing':/^AKfycbxW/.test(dep2)?'backoffice':/^AKfycbwglP/.test(dep2)?'crm-thai':/^AKfycbwEvi4Y/.test(dep2)?'crm-thai-dental':/^AKfycbx58/.test(dep2)?'kpi':/^AKfycbyzmh/.test(dep2)?'crm-dental':'other';
      let out;
      if(a==='rhSeSend'){ RPLOG.push(body); out={ok:true,message:'Đã gửi tự đánh giá FY'+body.fy+' '+body.q+' tới '+body.to}; }
      else if(a==='rhKpiMail') out={ok:true,data:{to:'hod@example.com',cc:'director@example.com'}};
      else { const R={
        marketing:[['2026-10-10 17:00','week','Giang','2026-10-05','2026-10-05','2026-10-11','2026-10-09 23:59','Muộn',17,'Giang','dept','VN','marketing',''],
                   ['2026-10-17 10:00','week','Giang','2026-10-12','2026-10-12','2026-10-18','2026-10-17 23:59','Đúng hạn','','Giang','dept','VN','marketing',''],
                   ['2026-10-23 16:00','week','Giang','2026-10-19','2026-10-19','2026-10-25','2026-10-23 23:59','Đúng hạn','','Giang','dept','VN','marketing',''],
                   ['2026-10-19 09:00','week','Minh Trang','2026-10-12','2026-10-12','2026-10-18','2026-10-17 23:59','Muộn',33,'Minh Trang','dept','VN','marketing','']],
        'crm-thai':[['2026-10-23 08:00','week','Miew','2026-10-19','2026-10-19','2026-10-25','2026-10-22 23:59','Muộn',8,'Miew','team','TH','crm-thai','']],
        'crm-thai-dental':[['2026-10-22 08:00','week','Yong','2026-10-19','2026-10-19','2026-10-25','2026-10-22 23:59','Đúng hạn','','Yong','team','TH','crm-thai-dental','']],
        'crm-dental':[['2026-10-17 15:00','week','Viet','2026-10-12','2026-10-12','2026-10-18','2026-10-17 23:59','Đúng hạn','','Viet','team','VN','crm-dental','']],
        kpi:[['2026-10-02 15:00','kpi','Giang','202609','202609','202609','2026-10-02 16:00','Đúng hạn','','Giang','email','VN','kpi',''],
             ['2026-10-03 09:00','kpi','Minh Trang','202609','202609','202609','2026-10-02 16:00','Muộn',17,'Minh Trang','email','VN','kpi','']]}[key]||[];
        out=o.rpFail&&key==='backoffice'?{ok:false,error:'Không tìm thấy chức năng: rpLog'}:{ok:true,src:key,since:'2026-10-01 00:00',head:[],rows:R,cal:RPL_CAL0,rule:{week:'23:59',weekFrom:'00:00',count:['week'],kpiDay:5,kpi:'23:59',qDay:5,q:'23:59'}}; }
      return route.fulfill({status:200,contentType:cb?'application/javascript':'application/json',body:cb?cb+'('+JSON.stringify(out)+');':JSON.stringify(out)});
    }
    { const crmT=/^AKfycbyzmh/.test(u.pathname.split('/')[3]||'')?'dental':/^AKfycbxxck/.test(u.pathname.split('/')[3]||'')?'surgical':/^AKfycbxsoT/.test(u.pathname.split('/')[3]||'')?'eyeless':'';
      if(crmT){ let out={ok:true};   /* ⭐ v18.3: backend CRM (biểu đồ Sales ở Tổng quan) */
        const V={dental:[['Viet','Hospital',6],['Viet','Clinic',9],['Vinh','Clinic',7],['Phuong','Dealer',3],['Phuong','University',2],['Vinh','Distributor',2]],surgical:[['Viet Ha','Hospital',8],['Khang','Hospital',5],['Khang','Distributor',1]],eyeless:[['Trang','Hospital',4],['Trang','Clinic',2]]}[crmT];
        if(a==='visitFeed'){ const rows=[]; V.forEach(v=>{ for(let i=0;i<v[2];i++) rows.push({pic:v[0],account:'Khách '+i+'/'+v[1]+'/Ha Noi',accType:v[1],start:'2026-10-0'+(1+i%9),status:'Completed'}); }); rows.push({pic:V[0][0],account:'Văn phòng',accType:'',start:'2026-10-05',status:'Completed'}); out={ok:true,rows}; }
        else if(a==='weekly'&&body.at=='1'){ out={ok:true,keyTasks:[{keyTask:'Báo cáo tháng',start:'2026-10-01',planned:'2026-10-31',status:'In Progress',subs:[{subTask:'Tổng hợp số liệu',start:'2026-10-05',planned:'2026-10-06',status:'Completed'},{subTask:'Họp nhóm',start:'2026-10-10',planned:'2026-10-10',status:'To Do'}]}]}; }
        return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify(out)+');'}); } }
    const dep=(u.pathname.split('/')[3]||''), srcName=/^AKfycbxW/.test(dep)?'backoffice':'marketing';   /* 2 backend phòng ban (v25.0: Management đã gộp vào Back Office) */
    /* ⭐ v21.6 — MMH_AssetOut.gs (backoffice): mang tài sản ra khỏi công ty. o.ao = trạng thái dùng chung các lượt gọi */
    if(/^ao[A-Z]/.test(a||'') && u.hostname==='script.google.com'){ const who=body.actor||body.pic||''; const T=o.ao||(o.ao={log:[],rows:[
        {id:'Mai_011026_031026',pic:'Mai',from:'2026-10-01',to:'2026-10-03',days:2,purpose:'Event support',status:'Approved',approver:'Hoa',items:[{row:30,eq:'Laptop',qty:1,status:'Approved',note:''}]},
        {id:'Trang_081026_101026',pic:'Trang',from:'2026-10-08',to:'2026-10-10',days:2,purpose:'Event support',status:'Pending',approver:'Tuyen',items:[{row:31,eq:'Máy chiếu vật thể',qty:1,status:'Already sent proposal Email',note:'Hội thảo nội nha Hải Phòng'},{row:32,eq:'Đèn thực hành',qty:10,status:'Already sent proposal Email',note:''}]},
        {id:'Vinh_061026_090026',pic:'Vinh',from:'2026-10-06',to:'2026-10-09',days:3,purpose:'Distributor/Dealer support',status:'Approved',approver:'Tuyen',items:[{row:29,eq:'Tay khoan nhanh',qty:2,status:'Approved',note:''}]}]});
      T.log.push([a,body]); const HOD={Tuyen:1,Hoa:1}, grp=n=>/^(Hoa|Dam Ha|Hau|Ngoc|Mai|Dam Viet)$/.test(n)?'bo':'smk';
      const apOf=n=>n==='Nguyen Ha'?'':HOD[n]?'Nguyen Ha':grp(n)==='bo'?'Hoa':'Tuyen'; const role=n=>n==='Nguyen Ha'?'director':HOD[n]?'hod':'pic';
      let out={ok:true};
      if(a==='aoMeta') out={ok:true,ver:'1.0',me:{name:who,role:role(who),approver:apOf(who),grp:grp(who)},lists:{eq:['Laptop','Máy nội nha','Máy chiếu vật thể','Đèn quang trùng hợp','Đèn thực hành','Tay khoan nhanh'],pu:['Work from home/ Remote work','Distributor/Dealer support','Event support'],strictEq:true,strictPu:true},
        mine:T.rows.filter(g=>g.pic===who).slice().reverse(),todo:T.rows.filter(g=>g.status==='Pending'&&(apOf(g.pic)===who||(who==='Nguyen Ha'&&g.pic!==who))),out:T.rows.filter(g=>g.status==='Approved'&&g.from<='2026-10-07'&&g.to>='2026-10-07'&&(role(who)!=='pic'||g.pic===who)),file:'https://docs.google.com/spreadsheets/d/x/edit'};
      else if(a==='aoPropose'){ const it=JSON.parse(body.items||'[]'); const d6=x=>x.slice(8,10)+x.slice(5,7)+x.slice(2,4); const id=who+'_'+d6(body.from)+'_'+d6(body.to); const dir=role(who)==='director';
        const g={id,pic:who,from:body.from,to:body.to,days:Math.round((new Date(body.to)-new Date(body.from))/864e5),purpose:body.purpose,status:dir?'Approved':'Pending',approver:apOf(who),items:it.map((x,i)=>({row:40+T.rows.length+i,eq:x.eq,qty:x.qty,status:dir?'Approved':'Already sent proposal Email',note:i?'':body.note}))};
        T.rows.push(g); out={ok:true,id,status:g.status,approver:dir?'Hoa':g.approver,mailed:true,group:g}; }
      else if(a==='aoDecide'){ const D=JSON.parse(body.decisions||'[]'); D.forEach(d=>{ T.rows.forEach(g=>g.items.forEach(x=>{ if(x.row===d.row){ x.status=d.status==='Approved'?'Approved':'Rejected - '+d.comment; } })); });
        T.rows.forEach(g=>{ const st=g.items.map(x=>x.status); if(!st.some(s=>s==='Already sent proposal Email')) g.status=st.every(s=>s==='Approved')?'Approved':st.some(s=>s==='Approved')?'Partly':'Rejected'; }); out={ok:true,done:D,mails:1}; }
      else if(a==='aoCancel'){ T.rows.forEach(g=>{ if(g.id===body.id&&g.pic===who){ g.status='Cancelled'; g.items.forEach(x=>x.status='Cancelled'); } }); out={ok:true,id:body.id}; }
      return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify(out)+');'}); }
    /* ⭐ v21.0 — MMH_TaskFlow.gs: xin gia hạn / duyệt nội dung / deadline bị miss (o.tkf = trạng thái dùng chung các lượt gọi) */
    if(/^tkf[A-Z]/.test(a||'') && u.hostname==='script.google.com'){ const T=o.tkf||(o.tkf={dl:[],apv:[],log:[]}); const who=body.actor||body.pic||''; let out={ok:true};
      T.log.push([a,srcName,body]);
      /* ⭐ v24.4: chống gửi trùng theo rid như máy chủ (TaskFlow v1.3) + o.tkfSlow={tkfDlReq:ms} = máy chủ trả lời chậm (đã ghi xong, trả lời sau ms) */
      const RD=T.rids||(T.rids={});
      if(a!=='tkfBoard'&&a!=='tkfMiss'&&body.rid&&RD[body.rid]){ if(o.tkfSlow&&o.tkfSlow[a]) await new Promise(r=>setTimeout(r,o.tkfSlow[a]));
        return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify(Object.assign({dedup:true},RD[body.rid]))+');'}); }
      if(a==='tkfBoard'&&o.tkfBoardDown) out={ok:false,error:'down'};
      else if(a==='tkfBoard'){ const recent=x=>x.src===srcName; const D=T.dl.filter(recent), A=T.apv.filter(recent);
        out={ok:true,src:srcName,me:who,dir:who==='Nguyen Ha',dueOn:o.dueOn!==false,approver:'Giang',dl:{mine:D.filter(x=>x.by===who||x.pic===who),todo:D.filter(x=>x.status==='Pending'&&(x.approver===who)),pend:D.filter(x=>x.status==='Pending')},
          apv:{mine:A.filter(x=>x.by===who||x.pic===who),todo:A.filter(x=>x.status==='Pending'&&x.approver===who),last:A.map(x=>({id:x.id,no:x.no,task:x.task,status:x.status,approver:x.approver,round:x.round||1}))}}; }
      else if(a==='tkfMiss') out={ok:true,src:srcName,miss:srcName==='marketing'?[{pic:'Minh Trang',fy:4,d30:2,days:11},{pic:'Giang',fy:1,d30:0,days:3},{pic:'Thuong',fy:2,d30:1,days:5}]:[]};
      else if(a==='tkfDlReq'){ const id='DL'+(T.dl.length+1); const k=KK.find(x=>x.no===String(body.no).split('.')[0]); const sb=k&&(k.subs||[]).find(x=>x.no===String(body.no));
        const ap=who==='Tuyen'||who==='Nguyen Ha'?'':'Tuyen';
        if(!ap){ if(sb) sb.revised=body.newDue; out={ok:true,applied:true,no:body.no,newDue:body.newDue}; }
        else { T.dl.push({id,src:srcName,at:'2026-10-07T09:00:00',no:String(body.no),task:sb?sb.subTask:(k?k.keyTask:''),key:k?k.keyTask:'',pic:sb?sb.pic:'',by:who,oldDue:sb?sb.planned:'',newDue:body.newDue,reason:body.reason,approver:ap,status:'Pending'}); out={ok:true,pending:true,id,approver:ap}; } }
      else if(a==='tkfDlDecide'){ const r=T.dl.find(x=>x.id===body.id); if(r){ r.status=body.decision==='approve'?'Approved':'Rejected'; r.note=body.note; } out={ok:!!r,req:r}; }
      else if(a==='tkfDlCancel'){ const r=T.dl.find(x=>x.id===body.id); if(r) r.status='Cancelled'; out={ok:!!r}; }
      else if(a==='tkfApvReq'){ const id='AP'+(T.apv.length+1); const k=KK.find(x=>x.no===String(body.no).split('.')[0]); const sb=k&&(k.subs||[]).find(x=>x.no===String(body.no));
        const r={id,src:srcName,at:'2026-10-07T09:00:00',no:String(body.no),task:sb?sb.subTask:'',key:k?k.keyTask:'',pic:sb?sb.pic:'',by:who,approver:'Giang',kind:body.kind,link:body.link,note:body.note,status:'Pending',round:1}; T.apv.push(r); out={ok:true,id,approver:'Giang',round:1,req:r}; }
      else if(a==='tkfApvDecide'){ const r=T.apv.find(x=>x.id===body.id); if(r){ r.status=body.decision==='approve'?'Approved':'Revise'; r.comment=body.comment; } out={ok:!!r,req:r}; }
      if(a!=='tkfBoard'&&a!=='tkfMiss'&&body.rid&&out.ok) RD[body.rid]=JSON.parse(JSON.stringify(out));
      if(a!=='tkfBoard'&&a!=='tkfMiss'&&o.tkfSlow&&o.tkfSlow[a]) await new Promise(r=>setTimeout(r,o.tkfSlow[a]));
      return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify(out)+');'}); }
    /* ⭐ v25.0: việc phòng này giao cho người phòng kia (MMH_CrossTask.gs) — o.cross={marketing:[key…],backoffice:[key…]} */
    if(a==='crossTasks'){ const out={ok:true,source:srcName,keyTasks:JSON.parse(JSON.stringify((o.cross||{})[srcName]||[])),v:'x1'};
      return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify(out)+');'}); }
    if(srcName==='backoffice' && o.mgmt && u.hostname==='script.google.com' && /^(boot|weekly|version)$/.test(a||'')){ const out={ok:true,source:'backoffice',picList:ROSTER,keyTasks:JSON.parse(JSON.stringify(o.mgmt)),monthly:[],activityLog:[],v:'mg1'};
      return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify(out)+');'}); }
    if(srcName!=='marketing' && u.hostname==='script.google.com' && /^(boot|weekly|version)$/.test(a||'')){ const out={ok:true,source:srcName,picList:ROSTER,keyTasks:[],monthly:[],activityLog:[]};
      return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify(out)+');'}); }
    if(srcName!=='marketing' && /^(addKey|addSub|update|delete)/.test(a||'')){ WLOG.push(['wrongsrc',a,srcName]);
      return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify({ok:false,error:'Không tìm thấy Key Task (backend '+srcName+')'})+');'}); }
    /* ⭐ v15.8: chống ghi trùng theo rid + giả lập sự cố: o.flaky={addKey:['drop','busy','lost',…]} (dùng lần lượt cho mỗi lần gọi) */
    const WR=/^(addKey|addSub|updateSub|updateKey|updateResult|updateProgress|updateStatus|deleteKey|deleteSub|deleteRow|tripPropose|addMonth|updateMonth)$/;
    if(WR.test(a||'') && body && body.rid && RIDS[body.rid]){ const r0=RIDS[body.rid]; const out={...r0,dedup:true}; if(o.dedupNoNo) delete out.no; WLOG.push(['dup',a,body.rid]);
      return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify(out)+');'}); }
    const fl=(o.flaky&&o.flaky[a]&&o.flaky[a].length)?o.flaky[a].shift():null;
    if(fl==='busy'){ WLOG.push(['busy',a]); return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify({ok:false,error:'Lock timeout: another process was holding the lock for too long.'})+');'}); }
    if(fl==='lost'){ WLOG.push(['lost',a]); return route.fulfill({status:500,contentType:'text/html',body:'<html>Error</html>'}); }
    if(src==='trip') d=D.trip; else if(src==='offline') d=D.off; else if(src==='online') d=D.on;
    else if(a==='calendar') d=D.trip;
    else if(a==='boot'||a==='weekly') d={ok:true,source:'marketing',picList:ROSTER,keyTasks:JSON.parse(JSON.stringify(o.staleMs&&Date.now()<staleUntil&&staleCopy?staleCopy:KK)),monthly:[],activityLog:[]};
    else if(a==='eventSync'){ d={ok:true,skipped:true}; }
    else if(a==='evList'){ d={ok:true,events:[
      {n:'20261019 Dental Products_Seminar_Dr. Nguyen Thanh Dung, Dr. Hau_Ho Chi Minh',s:'2026-10-19',e:'2026-10-19',ym:'202610',t:'Seminar',sg:'Dental',pd:'Dental Products',pl:'Ho Chi Minh',k:'Dr. Nguyen Thanh Dung',src:'R',f:'https://drive.google.com/drive/folders/demoEventFolder',np:3},
      {n:'20261024 Composite_Seminar_Dr. Nguyen Van Thuy_Vietnam Cuba',s:'2026-10-24',e:'2026-10-24',ym:'202610',t:'Seminar',sg:'Dental',pd:'Composite',pl:'Ha Noi',k:'Dr. Nguyen Van Thuy',src:'R',f:'',np:2},
      {n:'20261111 Dental Products_Workshop_Dr. Nguyen Thanh Dung, Haiphong Medical University_Hai Phong',s:'2026-11-11',e:'2026-11-11',ym:'202611',t:'Workshop',sg:'Dental',pd:'Dental Products',pl:'Hai Phong',k:'Dr. Nguyen Thanh Dung',src:'P',f:'',np:1},
      {n:'20261113-15 Ophthalmic Products_Exhibition_VOS_Da Nang',s:'2026-11-13',e:'2026-11-15',ym:'202611',t:'Exhibition',sg:'Surgical/Eyeless',pd:'Ophthalmic Products',pl:'Da Nang',k:'',src:'P',f:'',np:0},
      {n:'20261204 Jizai_Workshop_Dr. Demo A_Ha Noi',s:'2026-12-04',e:'2026-12-04',ym:'202612',t:'Workshop',sg:'Dental',pd:'Jizai',pl:'Ha Noi',k:'Dr. Demo A',src:'R',f:'https://drive.google.com/drive/folders/demoEv2',np:2,ps:'Fixed',as:'As planned',pr:'Nam Dung'},
      {n:'20261210-12 Dental Products_Exhibition_Demo Expo_Ho Chi Minh',s:'2026-12-10',e:'2026-12-12',ym:'202612',t:'Exhibition',sg:'Dental',pd:'Dental Products',pl:'Ho Chi Minh',k:'',src:'R',f:'',np:0,ps:'Fixed',as:'As planned'},
      /* v22.5: dòng PLAN_EVENT không có ô Date ⇒ backend cũ trả cả tháng (ax:1) */
      {n:'20261201-03 Dental Products_Exhibition_Demo University_Ha Noi',s:'2026-12-01',e:'2026-12-03',ym:'202612',t:'Exhibition',sg:'Dental',pd:'Dental Products',pl:'Ha Noi',k:'Demo University',src:'R',f:'',np:0},
      {n:'20261201-03 Dental Products_Exhibition_Demo National University',s:'2026-12-01',e:'2026-12-31',ym:'202612',t:'Exhibition',sg:'Dental',pd:'Dental Products',pl:'Ha Noi',k:'',src:'P',f:'',np:0,ax:1},
      {n:'20261130-1202 Composite_Workshop_Dr. Demo B_Ha Noi',s:'2026-11-01',e:'2026-11-30',ym:'202611',t:'Workshop',sg:'Dental',pd:'Composite',pl:'Ha Noi',k:'Dr. Demo B',src:'P',f:'',np:0,ax:1},
      {n:'Dental Suture_Seminar_Dr. Demo D_Ha Noi',s:'2026-12-01',e:'2026-12-31',ym:'202612',t:'Seminar',sg:'Dental',pd:'Dental Suture',pl:'Ha Noi',k:'Dr. Demo D',src:'R',f:'',np:0,ax:1},
      {n:'20261216 Composite_Workshop_App Only Demo',s:'2026-12-16',e:'2026-12-16',ym:'202612',t:'Workshop',src:'APP',eh:'EV261216-DEMO',u:'',f:'',np:0},
      {n:'Bleaching_Seminar_Dr. Demo C_Ha Noi',s:'2026-12-01',e:'2026-12-31',ym:'202612',t:'Seminar',sg:'Dental',pd:'Bleaching',pl:'Ha Noi',k:'Dr. Demo C',src:'P',f:'',np:0,ax:1}]}; }
    else if(a==='adsReport'){ if(body.op==='upload'){ const C=[
        {name:'2.10.2026 - Event - Demo Seminar A',label:'Demo Seminar A',type:'Event',month:202610,reach:12000,impr:40000,results:30,spend:2500000,cpr:83333,mir:30/12000,start:'2026-10-02',end:'2026-10-12',adsets:[]},
        {name:'2.10.2026 - Product - Demo CTKM',label:'Demo CTKM',type:'Product',month:202610,reach:10000,impr:36000,results:45,spend:2000000,cpr:44444,mir:45/10000,start:'2026-10-02',end:'2026-10-12',adsets:[]},
        {name:'2.10.2026 - Event - Demo Workshop B',label:'Demo Workshop B',type:'Event',month:202610,reach:8000,impr:25000,results:20,spend:1500000,cpr:75000,mir:20/8000,start:'2026-10-02',end:'2026-10-08',adsets:[]}];
        LOG.push(['ads',body.name]);
        d={ok:true,campaigns:C,rows:C.map((c,i)=>({name:c.name,type:c.type,month:c.month,row:7+i,act:'new'})),rstart:'2026-10-01',rend:'2026-10-13',file:{name:'20261015_0930_'+body.name,url:'https://drive.google.com/file/d/demoAds/view'},
          message:'Ads Manager "'+body.name+'": 3 chiến dịch · thêm 3 · cập nhật 0 dòng ADS REPORT · KPI MIR report: thêm 2 dòng tháng (202610 Event, 202610 Product)'}; }
      else d={ok:true,folderUrl:'https://drive.google.com/drive/folders/demoAdsDir',files:[{name:'20261002_Ads Manager tháng 9.xlsx',at:Date.parse('2026-10-02T09:00:00+07:00'),n:4}]}; }
    else if(a==='addKey'){ if(lag) await new Promise(r=>setTimeout(r,lag)); snap(); const no=String(++seq); KK.push({no,row:+no*10,keyTask:body.keyTask,pic:body.pic,status:body.status||'To Do',type:body.type||'',start:body.start,planned:body.planned,subs:[]}); d={ok:true,no,row:+no*10,task:{}}; }
    else if(a==='deleteKey'){ if(lag) await new Promise(r=>setTimeout(r,lag)); snap(); const i=KK.findIndex(k=>k.no===String(body.no)); if(i>=0) KK.splice(i,1); d={ok:true}; }
    else if(a==='deleteSub'){ if(lag) await new Promise(r=>setTimeout(r,lag)); snap(); KK.forEach(k=>{ k.subs=(k.subs||[]).filter(x=>x.no!==String(body.no)); }); d={ok:true}; }
    else if(/^(updateSub|updateProgress)$/.test(a)){ KK.forEach(k=>(k.subs||[]).forEach(x=>{ if(x.no===String(body.no)){ if(body.status) x.status=body.status; if(body.progress!=null) x.progress=+body.progress; if(body.tm!==undefined) x.tm=body.tm; } })); d={ok:true,v:'mv'+Date.now(),tm:body.tm}; }   /* ⭐ v19.8: lệnh ghi trả vân tay như máy chủ thật */
    else if(a==='roster') d={ok:true,picList:ROSTER};
    else if(a==='rhAuthStart'){ const e=String(body.email||'').toLowerCase(), l=e.split('@')[0];
      if(!/^(mani\.inc|manimedicalhanoi\.com)$/.test(e.split('@')[1]||'')) d={ok:false,code:'EMAIL',error:'Chỉ dùng email công ty: @mani.inc hoặc @manimedicalhanoi.com.'};
      else if(!AUTH_USERS[l]) d={ok:false,code:'NOUSER',error:'Email này chưa được cấp quyền dùng Report Hub. Vui lòng liên hệ Admin (Giang – mmh.product).'};
      else { AUTHL.push(['start',e]); d={ok:true,sentTo:e,expiresIn:600,gap:45}; } }
    else if(a==='rhAuthVerify'){ const e=String(body.email||'').toLowerCase(), l=e.split('@')[0]; AUTHL.push(['verify',e,body.code]);
      d=body.code!=='123456'?{ok:false,code:'CODE',left:4,error:'Mã chưa đúng. Còn 4 lần thử.'}
        :{ok:true,token:'mocktk.'+l,exp:Date.now()+30*864e5,user:{email:e,local:l,pic:AUTH_USERS[l],level:'pic',admin:l==='mmh.product'}}; }
    else if(/^rhAdmin/.test(a)){ const l=String(body.tk||'').replace(/^mocktk\./,''), me=ADMU().find(x=>x.local===l);
      if(!me) d={ok:false,code:'AUTH',error:'Phiên đăng nhập không hợp lệ.'};
      else if(!(me.admin||/^(director|hod)$/.test(me.level))) d={ok:false,code:'FORBIDDEN',error:'Chỉ Admin, Director hoặc HOD được phân quyền.'};
      else if(a==='rhAdminList') d={ok:true,me,canTop:me.admin||me.level==='director',users:ADMU()};
      else if(a==='rhAdminSave'){ const u=JSON.parse(body.u||'{}'); AUTHL.push(['save',u]); const L=ADMU(); let x=L.find(y=>y.local===u.local);
        if(!x){ x={local:u.email.split('@')[0],session:1,logins:0,lastLogin:''}; L.push(x); }
        Object.assign(x,{email:u.email,local:u.email.split('@')[0],pic:u.pic,level:u.level,dept:u.dept,title:u.title,admin:u.admin,active:u.active,perms:u.perms});
        d={ok:true,message:'Đã lưu quyền của '+u.pic+'.',users:L}; }
      else if(a==='rhAdminKick'){ AUTHL.push(['kick',body.local]); const x=ADMU().find(y=>y.local===body.local); if(x) x.session++; d={ok:true,message:'Đã đăng xuất '+(x&&x.pic)+' khỏi mọi máy.',users:ADMU()}; } }
    else if(a==='rhAuthMe'){ const l=String(body.tk||'').replace(/^mocktk\./,''); AUTHL.push(['me',l]);
      const au=ADMU().find(x=>x.local===l);
      d=(o.revoked||!AUTH_USERS[l])?{ok:false,code:'AUTH',error:'Phiên đăng nhập đã bị đăng xuất từ xa.'}:{ok:true,user:{email:l+'@mani.inc',local:l,pic:AUTH_USERS[l],level:l==='nt.ha'?'director':((au&&au.level)||'pic'),admin:l==='mmh.product',perms:(o.perms)||(au&&au.perms)||{}}}; }
    else if(a==='rhMeta') d=META;
    else if(a==='rhSessions') d={ok:true,sessions:SESS.concat(o.extraSess||[])};
    else if(a==='evProof'){ const P=(global.__EVP=global.__EVP||[]); if(body.op==='upload'){ const f={name:'20261019_Bang chung tham du_'+body.name,url:'https://drive.google.com/file/d/demo'+P.length+'/view',mime:body.mime}; P.push(f); d={ok:true,url:f.url}; } else d={ok:true,folder:'https://drive.google.com/drive/folders/demo',files:P.slice(),proof:''}; }
    else if(a==='rhCoachReview') d={ok:true,hasPdf:false,files:[]};
    else if(a==='rhMaterials') d=mats(body.sid||u.searchParams.get('sid'));
    else if(a==='rhLibList'){ const sid=body.sid; d=o.libFail?{ok:false,code:'LIB_NOACCESS',error:'Training Hub chưa có quyền đọc kho MMH Library — Admin vào Giao diện & GitHub ▸ MMH Library dán token có quyền Contents: Read trên kho mmh-library.'}
        :{ok:true,canWrite:true,videos:LIBV.map(v=>Object.assign({},v,{attached:(LIBA[sid]||[]).includes(v.id)}))}; }
    else if(a==='rhLibAttach'){ LOG.push(['libAttach',body]); const v=LIBV.find(x=>x.id===body.id); (LIBA[body.sid]=LIBA[body.sid]||[]); if(v&&!LIBA[body.sid].includes(v.id)) LIBA[body.sid].push(v.id);
        d=v?{ok:true,video:{id:'V1',name:v.title,src:'https://manimedicalhanoi.github.io/Training-Hub/media/lib/'+v.id+'.mp4',isVideo:true},message:'Đã thêm video "'+v.title+'" từ MMH Library. GitHub cần khoảng 1–2 phút để phát được trên mọi máy.'}:{ok:false,error:'Không tìm thấy video'}; }
    else if(a==='rhMyChecks') d={ok:true,empty:o.noChecks?[]:[{sid:'S20261003-01',topic:'Dia-burs IPR-01EF — case lâm sàng & USP',date:'2026-10-03',due:'2026-10-04',overdue:true}]};
    else if(a==='rhSaveSession') d={ok:true,sid:'S20261014-01',message:'Đã tạo buổi đào tạo mới.'};
    else if(a==='rhPreviewInvite') d={ok:true,subject:'[MMH Training] Mani Dental product — Key SKUs FY68 · 14/10/2026',html:'<p>x</p>',recipients:['a']};
    else if(a==='rhSendInvite') d={ok:true,message:'Đã gửi thư mời tới 10 người',folderUrl:'https://drive.google.com/drive/folders/new'};
    else if(a==='addSub'){ if(lag) await new Promise(r=>setTimeout(r,lag)); snap(); const k=KK.find(x=>x.no===String(body.keyNo||body.parentNo)); const no=(k?k.no:'1')+'.'+((k&&k.subs?k.subs.length:0)+1+(++seq%1?0:0)); if(k){ k.subs=k.subs||[]; k.subs.push({no,row:+String(no).replace('.','')||99,subTask:body.name,pic:body.pic,status:body.status||'To Do',start:body.start,planned:body.planned}); d={ok:true,no,row:99,task:{}}; } else d={ok:false,error:'Không tìm thấy Key Task số '+(body.keyNo||'')}; }
    else if(a==='mmhOptions'){ if(lag) await new Promise(r=>setTimeout(r,lag)); d={ok:true,kind:body.kind,options:MKOPT[body.kind]||{}}; }
    else if(a==='mmhWrite'){ if(lag) await new Promise(r=>setTimeout(r,lag)); if(o.failWrite){ d={ok:false,error:'Không mở được file (giả lập lỗi)'}; } else { LOG.push(['mk',{op:body.op,kind:body.kind,row:body.row,check:body.check,actor:body.actor,data:JSON.parse(body.data||'{}')}]); d=mkWrite(body); } }
    else if(a==='rhAssignList'){ const me=(body.actor||'').toLowerCase(); d={ok:true,items:ASSIGN,mine:ASSIGN.filter(x=>x.pic.toLowerCase()===me&&!x.done),byMe:ASSIGN.filter(x=>x.assigner.toLowerCase()===me)}; }
    else if(a==='rhAssignReply'){ const x=ASSIGN.find(y=>y.id===body.id); LOG.push(['reply',body]); if(!x) d={ok:false,error:'Không tìm thấy'}; else { x.replies=(x.replies||[]).concat([{by:body.actor,at:new Date().toISOString(),text:body.text}]); d={ok:true,item:x}; } }
    else if(a==='rhDirectory'){ d=body.tk?{ok:true,people:Object.keys(ROSTER_NAMES).map(k=>({pic:k,email:ROSTER_NAMES[k]+'@mani.inc'}))}:{ok:false,code:'AUTH',error:'Chưa đăng nhập.'}; }
    else if(a==='rhAssignAdd'){ LOG.push(['add',body]); const id='A'+Date.now(); ASSIGN.push({id,createdAt:'2026-10-06 10:00',src:body.src,no:body.no,name:body.name,keyTask:body.keyTask,pic:body.pic,assigner:body.actor,start:body.start,due:body.due,seen:false,done:false}); d={ok:true,id}; }
    else if(a==='rhNotifyList'){ const me=(body.actor||'').toLowerCase(), L=RHN.filter(x=>x.to.toLowerCase()===me); d={ok:true,items:L,unseen:L.filter(x=>!x.seen).length}; }
    else if(a==='rhNotifySeen'){ LOG.push(['nseen',body]); RHN.forEach(x=>{ if(x.to.toLowerCase()===(body.actor||'').toLowerCase()&&(String(body.all)==='1'||String(body.ids||'').split(',').includes(x.id))) x.seen=true; }); d={ok:true}; }
    else if(a==='rhAssignSeen'){ LOG.push(['seen',body]); String(body.ids||'').split(',').forEach(id=>{ const x=ASSIGN.find(y=>y.id===id); if(x) x.seen=true; }); d={ok:true}; }
    else if(a==='rhAssignDone'){ LOG.push(['done',body]); const sent=[]; String(body.ids||'').split(',').forEach(id=>{ const x=ASSIGN.find(y=>y.id===id); if(x&&!x.done){ x.done=true; sent.push(id); } }); d={ok:true,sent}; }
    else if(a==='tripMaster') d={ok:true,to:'Nguyen Ha (Director)',cc:'Tuyen (HOD)',master:{destinations:['Ho Chi Minh','Da Nang','Nghe An','Can Tho','Hai Phong','Lao Cai','Dak Lak'],coTravelers:['Khang','Thuong','Tuyen','Viet Ha','Bui Trang'],equipment:['Laptop','Máy chiếu','Standee','Hàng mẫu']}};
    else if(a==='tripInfo'){ d=tripInfo(body.r||body.id); if(String(body.mail)==='1') d.trip.mail=TRIPMAIL_M(d.trip); }
    else if(a==='tripReport'){ LOG.push(['tripReport',body]); const t=tripInfo(body.r||body.id).trip; t.report='**I. Key Activities**\n'+body.keyActivities;
      d={ok:true,message:'Đã lưu báo cáo công tác · đã tạo file báo cáo'+(body.mailMode==='self'?' · mời bạn tự gửi email báo cáo':' · đã gửi email báo cáo'),docLink:'https://docs.google.com/document/d/demo',mailed:body.mailMode!=='self',mail:body.mailMode==='self'?TRIPMAIL_M(t,body):null,warn:[]}; }
    else if(a==='tripReportSent'){ LOG.push(['tripReportSent',body]); d={ok:true,at:'31/10/2026 10:05'}; }
    else if(a==='version'||a==='ping') d={ok:true};
    else if(a==='tfPending'){ const l=String(body.tk||'').replace(/^mocktk\./,''); const dir=l==='nt.ha'; TFP=TFP||[
        {row:605,no:'601',pic:'Thuong',start:'2026-10-18',finish:'2026-10-20',days:3,dest:'Ho Chi Minh',co:'Duc Anh',purpose:'Tổ chức sự kiện Dr. Hậu, Dr Dũng — HT nha Chu phục hình',expect:'40 bác sĩ tham dự',estCost:'Công tác phí: 1.140.000\nVé máy bay: 7.000.000\nKhách sạn: 3.000.000',total:11140000,schedule:'18/10: Di chuyển HN - HCM, set up sự kiện\n19/10: Tham gia sự kiện\n20/10: Di chuyển HCM - HN',equip:'Laptop',status:'Already sent propose email'},
        {row:606,no:'602',pic:'Vinh',start:'2026-10-22',finish:'2026-10-23',days:2,dest:'Hue',co:'No',purpose:'Thăm khách hàng phòng khám nha khoa',expect:'2 đơn hàng mới',estCost:'Công tác phí: 760.000\nXe khách: 600.000',total:1360000,schedule:'22/10: Huế\n23/10: Huế - Đà Nẵng',equip:'Hàng mẫu',status:'Already sent propose email'},
        {row:607,no:'603',pic:'Hau',start:'2026-10-27',finish:'2026-10-27',days:1,dest:'Hai Phong',co:'No',purpose:'Kiểm kê kho đại lý',expect:'Biên bản kiểm kê',estCost:'Công tác phí: 380.000',total:380000,schedule:'27/10: đi về trong ngày',equip:'Laptop',status:'Already sent propose email'}];
      d=(l==='nt.ha'||l==='mmh.product')?{ok:true,director:dir,items:TFP,count:TFP.length}:{ok:true,director:false,items:[],count:0}; }
    else if(a==='tfDecide'){ const its=JSON.parse(body.items||'[]'); LOG.push(['tf',its]); TFP=(TFP||[]).filter(x=>!its.some(y=>y.row===x.row)); d={ok:true,results:its.map(y=>({row:y.row,pic:y.pic,ok:true,status:y.decision==='reject'?'Rejected':'Approved',mailed:y.pic.toLowerCase()+'@mani.inc'}))}; }
    else if(a==='tripPropose'){ if(lag) await new Promise(r=>setTimeout(r,lag)); const t=JSON.parse(body.trip||'{}'); TRIPS.push(t); d={ok:true,message:'Đã ghi đề xuất & gửi email xin duyệt'}; }
    if(WR.test(a||'') && d && d.ok!==false){ if(body.rid) RIDS[body.rid]=d; WLOG.push(['ok',a,body.rid,body.no||body.keyNo||'',body.keyTask||body.name||'',u.pathname.split('/')[3]||'']); }
    /* ⭐ v17.7 — Chế độ TEST (testflow.js + MMH_TestMode.gs): tm=1 ⇒ kết quả kèm _tm (email lẽ ra gửi tới ai), tmInfo / tmClean */
    const tm=u.searchParams.get('tm')==='1'||(body&&String(body.tm)==='1');
    if(tm){ TMLOG.push([a,u.searchParams.get('tmAs')||(body&&body.tmAs)||'']);
      if(a==='tmInfo') d={ok:true,test:true,file:{name:{backoffice:'Back Office Task Tracker'}[srcName]||(/AKfycbwsX4/.test(dep)?'Training Master':'MKT Weekly & Monthly Report'),url:'https://docs.google.com/spreadsheets/d/mock'+srcName+'/edit'}};
      if(a==='tmClean') d={ok:true,rows:2,sheets:[{name:'WEEKYLY new',rows:2}],trip:1,folders:1,files:0,message:'Đã xoá 2 dòng TEST · 1 dòng Business Trip · 1 folder công tác'};
      if(a==='tfPending'){ const t={row:612,no:'608',pic:'TEST',start:'2026-10-24',finish:'2026-10-25',days:2,dest:'Da Nang',co:'No',purpose:'TEST — thử luồng đề xuất công tác',expect:'Kiểm tra email duyệt',estCost:'Công tác phí: 380.000',total:380000,schedule:'24/10: Hà Nội → Đà Nẵng',equip:'Laptop',status:'Already sent propose email',test:true};
        d={...d,director:true,testOnly:true,items:(d.items||[]).concat((TFP||[]).some(x=>x.row===612)?[]:[t])}; }
      if(d && typeof d==='object' && !Array.isArray(d)){ const ML={tripPropose:[{to:'director@example.com',cc:'hod@example.com',subject:'Approval Business trip - 24102026 - TEST'}],
          tfDecide:[{to:'admin@example.com',cc:'director@example.com',subject:'[Approved] Business trip - TEST - Da Nang'}],
          weeklyReport:[{to:'hod@example.com, leader@example.com',cc:'director@example.com',subject:'Weekly report — TEST'}],
          rhKpiMailSend:[{to:body&&body.to||'',cc:body&&body.cc||'',subject:body&&body.subject||'KPI'}]};
        d={...d,_tm:{on:true,admin:'admin@example.com',as:u.searchParams.get('tmAs')||'',mails:ML[a]||[]}}; } }
    if(fl==='drop'){ WLOG.push(['drop',a]); return route.fulfill({status:500,contentType:'text/html',body:'<html>Error</html>'}); }   /* đã ghi nhưng phản hồi hỏng */
    if(req.method()==='POST') return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(d)});
    return route.fulfill({status:200,contentType:'application/javascript',body:(cb||'cb')+'('+JSON.stringify(d)+');'});
  };
  await page.route(/script\.google\.com/, async route=>{
    const u=new URL(route.request().url()), a=u.searchParams.get('action')||'';
    if(!/^(add|update|delete|trip(Propose|Update|Report)|mmhWrite)/.test(a)) return handle(route);
    const prev=LOCKP; let rel; LOCKP=new Promise(r=>rel=r); await prev;
    try{ await handle(route); }catch(e){} finally{ rel(); }
  });
}
const TMLOG=[];
module.exports={KPIMAIL,KPISENT,kpiMailData,RPLOG,RPL_CAL0,TMLOG,install,D,SESS,ASSIGN,LOG,WLOG,TRIPS,RIDS,AUTHL,TKS,AUTH_USERS,ADMU};
