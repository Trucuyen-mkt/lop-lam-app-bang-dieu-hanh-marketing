// Danh sách màn hình của app. Mọi menu, tab và phân quyền đều đọc từ đây.

export type NhomMan = "digital-ads" | "content" | "cong-viec" | "he-thong";

export type ManHinh = {
  slug: string;
  nhom: NhomMan;
  ten: string;
  moTa: string;
  // Đường dẫn = /<goc>/<slug>
  goc: "mkt" | "cong-viec" | "he-thong";
  // Đã làm xong giao diện thật hay mới là chỗ giữ chỗ
  daLam?: boolean;
};

export const TEN_NHOM: Record<NhomMan, string> = {
  "digital-ads": "Digital Ads",
  content: "Content",
  "cong-viec": "Công việc",
  "he-thong": "Hệ thống",
};

export const DANH_SACH_MAN: ManHinh[] = [
  // Digital Ads
  { nhom: "digital-ads", goc: "mkt", slug: "report-tuan", ten: "Report tuần", moTa: "Các luật nội dung rút ra từ số liệu tuần: bài thắng, bài thua, trạng thái kiểm chứng." },
  { nhom: "digital-ads", goc: "mkt", slug: "hieu-qua-quang-cao", ten: "Hiệu quả quảng cáo", moTa: "Mỗi quảng cáo mang về bao nhiêu tiền so với tiền đã chi (ROAS).", daLam: true },
  { nhom: "digital-ads", goc: "mkt", slug: "dieu-khien-ads", ten: "Điều khiển ads", moTa: "Máy đề xuất Tăng / Giảm / Tắt từng quảng cáo theo ngưỡng." },
  { nhom: "digital-ads", goc: "mkt", slug: "bao-cao-thang", ten: "Báo cáo tháng", moTa: "Khu vực × phễu × dịch vụ, đủ bộ chỉ số của tháng.", daLam: true },
  { nhom: "digital-ads", goc: "mkt", slug: "phan-tich-khach", ten: "Phân tích khách", moTa: "Phễu khách mới, giới tính × độ tuổi, thời gian từ nhắn tới đến." },
  { nhom: "digital-ads", goc: "mkt", slug: "so-cung-ky", ten: "So cùng kỳ", moTa: "Luỹ kế tới ngày N của tháng này so với cùng ngày các tháng trước.", daLam: true },
  { nhom: "digital-ads", goc: "mkt", slug: "doi-soat-chi", ten: "Đối soát chi", moTa: "Chi phí, bình luận, inbox theo ngày × khu vực × nhân sự.", daLam: true },
  { nhom: "digital-ads", goc: "mkt", slug: "kpi-thuong", ten: "KPI & Thưởng", moTa: "Chấm KPI theo team, cá nhân và cả năm." },
  { nhom: "digital-ads", goc: "mkt", slug: "ma-tu-lieu", ten: "Mã tư liệu", moTa: "Hiệu quả theo từng tư liệu content, gắn với quảng cáo." },
  // Content
  { nhom: "content", goc: "mkt", slug: "content-ads", ten: "Content ads", moTa: "Khách nói gì khi nhắn tư vấn → insight để làm bài test." },
  { nhom: "content", goc: "mkt", slug: "noi-dung-tu-nhien", ten: "Nội dung tự nhiên", moTa: "Số từng bài fanpage và TikTok: reach, tương tác, % xem hết.", daLam: true },
  { nhom: "content", goc: "mkt", slug: "plan-brief", ten: "Plan & Brief", moTa: "Mỗi bài là một phiếu: ý tưởng, text bài, brief order cho Design / Media." },
  { nhom: "content", goc: "mkt", slug: "dang-fanpage", ten: "Đăng fanpage", moTa: "Lên lịch bài, người duyệt xem trước rồi duyệt, máy tự đăng." },
  { nhom: "content", goc: "mkt", slug: "kho-buoi-quay", ten: "Kho buổi quay", moTa: "Buổi quay, số clip / hình, gợi ý ý bài fanpage và ý ads." },
  // Công việc
  { nhom: "cong-viec", goc: "cong-viec", slug: "viec-cua-toi", ten: "Việc của tôi", moTa: "Việc đang mở, quá hạn, chờ duyệt, giờ việc tuần này.", daLam: true },
  { nhom: "cong-viec", goc: "cong-viec", slug: "bang-viec", ten: "Bảng việc", moTa: "Xem việc dạng bảng / lịch / thẻ, nhóm theo trạng thái, ưu tiên, người làm.", daLam: true },
  { nhom: "cong-viec", goc: "cong-viec", slug: "order", ten: "Order & giao việc", moTa: "Order từ Plan & Brief, phòng nhận bấm nhận là giao người làm." },
  { nhom: "cong-viec", goc: "cong-viec", slug: "duyet-ket-qua", ten: "Duyệt kết quả", moTa: "Duyệt là xong việc; trả về phải ghi lý do." },
  { nhom: "cong-viec", goc: "cong-viec", slug: "hieu-suat-tuan", ten: "Hiệu suất tuần", moTa: "Giờ xong ÷ giờ ròng của từng người." },
  { nhom: "cong-viec", goc: "cong-viec", slug: "don-tru", ten: "Đơn trừ hiệu suất", moTa: "Xin trừ giờ nghỉ / bận việc riêng khỏi giờ làm của tuần." },
  // Hệ thống
  { nhom: "he-thong", goc: "he-thong", slug: "lich-lam-viec", ten: "Lịch làm việc năm", moTa: "Ngày lễ – Tết, thứ 7 nghỉ luân phiên; nền để tính hiệu suất." },
  { nhom: "he-thong", goc: "he-thong", slug: "so-luat", ten: "Sổ luật", moTa: "Cách tính từng chỉ số, viết bằng lời thường." },
];

export function duongDan(m: ManHinh) {
  return `/${m.goc}/${m.slug}`;
}

export function timMan(goc: string, slug: string) {
  return DANH_SACH_MAN.find((m) => m.goc === goc && m.slug === slug);
}
