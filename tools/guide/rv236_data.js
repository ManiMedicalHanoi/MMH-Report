/* Dữ liệu giả cho Tiến độ công việc v23.6 (t236.js) — hôm nay 11/12/2026 */
const K=(no,keyTask,pic,type,start,planned,subs,extra)=>Object.assign({no:String(no),row:no*10,keyTask,pic,status:'In Progress',type,start,planned,subs:subs.map((s,i)=>Object.assign({no:no+'.'+(i+1),row:no*10+i+1},s))},extra||{});
const S=(subTask,pic,status,start,planned,progress,result)=>({subTask,pic,status,start,planned,progress:progress||0,result:result||''});
module.exports=[
 K(30,'20261219 Jizai_Workshop_Dr.Lam Dai Phong_Can Tho','Thuong','Marketing-Event','2026-11-25','2026-12-22',[
  S('Đặt địa điểm + hợp đồng','Trang','Completed','2026-11-25','2026-11-28',100,'Đã ký với KS Mường Thanh Cần Thơ, phòng 80 chỗ.\nHợp đồng: https://drive.google.com/file/d/1abcHD/view'),
  S('Key visual + standee','Duc Anh','Completed','2026-11-27','2026-12-03',100,'Bản cuối: https://www.canva.com/design/DAF-kv'),
  S('Agenda + slide bài giảng','Giang','In Progress','2026-12-01','2026-12-12',45,'Đã có agenda, đang chờ Dr. Phong gửi case lâm sàng.\nSlide nháp: https://docs.google.com/presentation/d/1slide'),
  S('Bài đăng tuyển sinh đợt 2','Minh Trang','In Progress','2026-12-05','2026-12-09',60,'Chờ duyệt nội dung'),
  S('Chuẩn bị hàng thực hành (60 bộ JIZAI)','Trang','In Progress','2026-12-08','2026-12-16',20,'Kho còn 42 bộ, chờ hàng về 14/12'),
  S('Recap + khảo sát sau workshop','Minh Trang','To Do','2026-12-20','2026-12-24',0)]),
 K(31,'20261129 Jizai_Private Course_Dr. Kieu Quoc Thoai_Ho Chi Minh','Thuong','Marketing-Event','2026-11-15','2026-12-05',[
  S('Thiết kế key visual','Duc Anh','Completed','2026-11-15','2026-11-18',100),
  S('Bài đăng tuyển sinh','Minh Trang','Completed','2026-11-18','2026-11-22',100),
  S('Báo cáo khảo sát sau khoá học','Giang','In Progress','2026-12-01','2026-12-04',70,'Đã có 18/22 phiếu, chờ tổng hợp'),
  S('Recap video 60s','Minh Trang','In Progress','2026-11-30','2026-12-06',40,'Chờ file quay từ đối tác')]),
 K(32,'Kế hoạch sản phẩm Q2 FY68','Giang','Plan','2026-12-01','2026-12-24',[
  S('Chốt danh mục SKU','Giang','Completed','2026-12-01','2026-12-05',100,'Bảng SKU: https://docs.google.com/spreadsheets/d/1sku'),
  S('Bảng giá Q2','Giang','In Progress','2026-12-04','2026-12-15',50),
  S('Dự báo số lượng theo NPP','Tuyen','In Progress','2026-12-08','2026-12-18',30),
  S('Trình Giám đốc duyệt','Giang','To Do','2026-12-21','2026-12-24',0)]),
 K(33,'Internal Meeting 122026 · Marketing','Thuong','Plan','2026-12-01','2026-12-31',[
  S('Họp tuần 1','Thuong','Completed','2026-12-02','2026-12-02',100),
  S('Họp tuần 2','Thuong','Completed','2026-12-09','2026-12-09',100),
  S('Họp tuần 3','Thuong','To Do','2026-12-16','2026-12-16',0),
  S('Họp tuần 4','Thuong','To Do','2026-12-23','2026-12-23',0)]),
 K(34,'Ngân sách Marketing tháng 01/2027','Thuong','Plan','2026-12-07','2026-12-19',[
  S('Tổng hợp đề xuất các nhóm','Thuong','In Progress','2026-12-07','2026-12-12',30),
  S('Đối chiếu ngân sách FY68','Tuyen','To Do','2026-12-12','2026-12-16',0),
  S('Gửi Kế toán','Thuong','To Do','2026-12-17','2026-12-19',0)]),
 K(35,'Bài đăng sản phẩm tháng 12','Minh Trang','Marketing-Online','2026-12-01','2026-12-31',[
  S('Bài Mani Bond','Minh Trang','Completed','2026-12-01','2026-12-04',100,'https://www.facebook.com/manidental/posts/1'),
  S('Bài JIZAI tips lâm sàng','Minh Trang','In Progress','2026-12-08','2026-12-12',80),
  S('Bài tẩy trắng tại ghế','Duc Anh','In Progress','2026-12-10','2026-12-17',15),
  S('Video Dia-burs','Duc Anh','To Do','2026-12-18','2026-12-26',0),
  S('Bài tổng kết năm','Minh Trang','To Do','2026-12-24','2026-12-30',0)]),
 K(36,'Đào tạo NPP Nam Dũng – composite','Giang','Product-Training','2026-12-10','2027-01-08',[
  S('Soạn bài kiểm tra 10 câu','Giang','In Progress','2026-12-10','2026-12-16',10),
  S('Chuẩn bị mẫu thử','Trang','To Do','2026-12-21','2026-12-23',0),
  S('Buổi đào tạo','Giang','To Do','2027-01-06','2027-01-08',0)]),
 K(37,'Hồ sơ thầu BV Mắt Trung ương','Tuyen','Sales','2026-11-20','2026-12-10',[
  S('Đọc HSMT + cấu hình','Tuyen','Completed','2026-11-20','2026-11-25',100),
  S('Báo giá cho NPP','Tuyen','Completed','2026-11-26','2026-12-01',100),
  S('Theo dõi biên bản mở thầu','Tuyen','Completed','2026-12-02','2026-12-10',100,'NPP xếp hạng 1/3 về giá')],{status:'Completed'}),
];
