// Số liệu GIẢ để dựng và thử giao diện. Không có dữ liệu thật của khách hay doanh nghiệp nào.
// Cố định theo "hạt giống" nên mỗi lần mở đều ra cùng một bộ số.
// Mọi màn đọc chung bộ số theo ngày ở đây, để hai màn không ra hai con số khác nhau.

function taoNgauNhien(hatGiong: number) {
  let s = hatGiong;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

// "Hôm nay" giả định của bộ số. Số chỉ nạp tới hết hôm qua.
export const HOM_NAY = "2026-12-07";
export const NAM = 2026;

export const KHU_VUC = ["Khu vực 1", "Khu vực 2", "Khu vực 3"];
export const DICH_VU = ["MỤN", "THÂM", "LÔNG", "HIFU", "MESO", "PEEL", "TẮM TRẮNG"];
export const NHAN_VIEN = ["NV1", "NV2", "NV3", "NV4"];
const DANG_BAI = ["REVIEW", "QUYTRINH", "CHUYENGIA", "FLASHSALE", "ASMR"];

// ---------- Ngày tháng ----------

const MS_NGAY = 86_400_000;
export function sangNgay(s: string) {
  return new Date(s + "T00:00:00Z");
}
export function chuoiNgay(d: Date) {
  return d.toISOString().slice(0, 10);
}
export function congNgay(s: string, n: number) {
  return chuoiNgay(new Date(sangNgay(s).getTime() + n * MS_NGAY));
}
export function ddmm(s: string) {
  return `${s.slice(8, 10)}/${s.slice(5, 7)}`;
}
export const HOM_QUA = congNgay(HOM_NAY, -1);

// ---------- Quảng cáo ----------

export type QuangCaoGoc = {
  adId: string;
  tenAd: string;
  chienDich: string;
  nhanVien: string;
  khuVuc: string;
  dichVu: string;
  kenh: "Meta" | "TikTok";
  ngayBatDau: string;
  ngayKetThuc: string; // ngày chạy cuối
};

export type SoNgay = {
  ngay: string;
  adId: string;
  chiPhi: number;
  binhLuan: number;
  inbox: number;
  inboxMoi: number;
  khachMoi: number;
  khachMua: number;
  thucThuMoi: number; // tiền của khách mới
  thucThuCu: number; // tiền khách cũ quay lại qua quảng cáo
};

function taoBoSo() {
  const r = taoNgauNhien(42);
  const chon = <T,>(ds: T[]) => ds[Math.floor(r() * ds.length)];
  const ads: QuangCaoGoc[] = [];
  const ngay: SoNgay[] = [];
  const dauNam = sangNgay(`${NAM}-01-01`).getTime();
  const cuoi = sangNgay(HOM_QUA).getTime();
  const soNgayNam = Math.round((cuoi - dauNam) / MS_NGAY);

  for (let i = 0; i < 160; i++) {
    const nv = chon(NHAN_VIEN);
    const dv = chon(DICH_VU);
    const kv = chon(KHU_VUC);
    const kenh = r() < 0.85 ? "Meta" : "TikTok";
    const batDau = Math.floor(r() * soNgayNam);
    const doDai = 14 + Math.floor(r() * 75);
    const ketThuc = Math.min(soNgayNam, batDau + doDai);
    const sBatDau = chuoiNgay(new Date(dauNam + batDau * MS_NGAY));
    const ad: QuangCaoGoc = {
      adId: String(100000 + i * 37),
      tenAd: `${nv}_${dv.replace(/ /g, "")}.${chon(DANG_BAI)}-${sBatDau.slice(8, 10)}${sBatDau.slice(5, 7)}${sBatDau.slice(2, 4)}_C_OD_M`,
      chienDich: `CD ${dv} ${kv}`,
      nhanVien: nv,
      khuVuc: kv,
      dichVu: dv,
      kenh,
      ngayBatDau: sBatDau,
      ngayKetThuc: chuoiNgay(new Date(dauNam + ketThuc * MS_NGAY)),
    };
    ads.push(ad);

    // Mỗi ad có "độ tốt" riêng: ad tốt ra khách rẻ, ad dở đốt tiền
    const doTot = 0.3 + r() * 1.4;
    const nganSach = kenh === "TikTok" ? 60_000 + r() * 150_000 : 150_000 + r() * 900_000;
    const giaKhach = 350_000 + r() * 1_800_000;
    for (let d = batDau; d <= ketThuc; d++) {
      const chiPhi = Math.round((nganSach * (0.6 + r() * 0.8)) / 1000) * 1000;
      const tuongTac = chiPhi / (90_000 + r() * 130_000);
      const binhLuan = Math.floor(tuongTac * 0.06 + r() * 0.6);
      const inbox = Math.max(0, Math.round(tuongTac * (0.85 + r() * 0.3)));
      const inboxMoi = Math.round(inbox * (0.55 + r() * 0.25));
      const khachMoi = kenh === "TikTok" ? (r() < 0.05 ? 1 : 0) : Math.floor(inboxMoi * 0.16 * doTot + r() * 0.7);
      const khachMua = Math.min(khachMoi, Math.round(khachMoi * (0.75 + r() * 0.25)));
      const thucThuMoi = Math.round((khachMua * giaKhach * (0.7 + r() * 0.6) * doTot) / 1000) * 1000;
      const thucThuCu = r() < 0.15 ? Math.round((300_000 + r() * 2_000_000) / 1000) * 1000 : 0;
      ngay.push({
        ngay: chuoiNgay(new Date(dauNam + d * MS_NGAY)),
        adId: ad.adId,
        chiPhi,
        binhLuan,
        inbox,
        inboxMoi,
        khachMoi,
        khachMua,
        thucThuMoi,
        thucThuCu,
      });
    }
  }
  return { ads, ngay };
}

const BO_SO = taoBoSo();
export const QUANG_CAO = BO_SO.ads;
export const SO_THEO_NGAY = BO_SO.ngay;
const AD_THEO_ID = new Map(QUANG_CAO.map((a) => [a.adId, a]));
export function layAd(id: string) {
  return AD_THEO_ID.get(id)!;
}

// Tổng hợp chỉ số — một cách tính dùng chung cho mọi màn
export type ChiSo = {
  chiPhi: number;
  binhLuan: number;
  inbox: number;
  inboxMoi: number;
  tuongTac: number;
  khachMoi: number;
  khachMua: number;
  thucThuMoi: number;
  thucThu: number;
  cpTuongTac: number | null;
  cpKhachMoi: number | null;
  muaTrenDen: number | null;
  roas: number | null;
};

export function congChiSo(ds: SoNgay[]): ChiSo {
  let chiPhi = 0, binhLuan = 0, inbox = 0, inboxMoi = 0, khachMoi = 0, khachMua = 0, thucThuMoi = 0, thucThuCu = 0;
  for (const s of ds) {
    chiPhi += s.chiPhi;
    binhLuan += s.binhLuan;
    inbox += s.inbox;
    inboxMoi += s.inboxMoi;
    khachMoi += s.khachMoi;
    khachMua += s.khachMua;
    thucThuMoi += s.thucThuMoi;
    thucThuCu += s.thucThuCu;
  }
  const tuongTac = binhLuan + inbox;
  const thucThu = thucThuMoi + thucThuCu;
  return {
    chiPhi,
    binhLuan,
    inbox,
    inboxMoi,
    tuongTac,
    khachMoi,
    khachMua,
    thucThuMoi,
    thucThu,
    cpTuongTac: tuongTac ? chiPhi / tuongTac : null,
    cpKhachMoi: khachMoi ? chiPhi / khachMoi : null,
    muaTrenDen: khachMoi ? khachMua / khachMoi : null,
    roas: chiPhi ? thucThu / chiPhi : null,
  };
}

export function locSo(dieuKien: { tu?: string; den?: string; khuVuc?: string; nhanVien?: string; kenh?: string; dichVu?: string }) {
  return SO_THEO_NGAY.filter((s) => {
    if (dieuKien.tu && s.ngay < dieuKien.tu) return false;
    if (dieuKien.den && s.ngay > dieuKien.den) return false;
    const a = layAd(s.adId);
    if (dieuKien.khuVuc && a.khuVuc !== dieuKien.khuVuc) return false;
    if (dieuKien.nhanVien && a.nhanVien !== dieuKien.nhanVien) return false;
    if (dieuKien.kenh && a.kenh !== dieuKien.kenh) return false;
    if (dieuKien.dichVu && a.dichVu !== dieuKien.dichVu) return false;
    return true;
  });
}

export function nhomTheo<K extends string>(ds: SoNgay[], khoa: (s: SoNgay) => K) {
  const m = new Map<K, SoNgay[]>();
  for (const s of ds) {
    const k = khoa(s);
    const cu = m.get(k);
    if (cu) cu.push(s);
    else m.set(k, [s]);
  }
  return m;
}

// Tháng có số: "2026-01" … tháng của hôm qua
export function cacThang() {
  const cuoi = Number(HOM_QUA.slice(5, 7));
  return Array.from({ length: cuoi }, (_, i) => `${NAM}-${String(i + 1).padStart(2, "0")}`);
}
export function tenThang(t: string) {
  return `Tháng ${Number(t.slice(5, 7))}/${t.slice(0, 4)}`;
}
export function ngayCuoiThang(t: string) {
  const [y, m] = t.split("-").map(Number);
  return chuoiNgay(new Date(Date.UTC(y, m, 0)));
}

// ---------- Bài đăng tự nhiên ----------

export type BaiDang = {
  ngayDang: string;
  gio: string;
  tieuDe: string;
  loai: "Ảnh" | "Album" | "Video";
  kenh: "Facebook" | "TikTok";
  content: string;
  design: string;
  reach: number;
  luotXem: number;
  camXuc: number;
  binhLuan: number;
  chiaSe: number;
  luotBam: number;
  doDaiVideo: number | null;
  xemTB: number | null;
};

const CHU_DE = [
  "3 sai lầm khi tự trị mụn tại nhà",
  "Vì sao vùng da thâm lâu mờ?",
  "Quy trình chăm sóc da 6 bước",
  "Hỏi nhanh – đáp gọn: da dầu có cần dưỡng ẩm?",
  "Một ngày làm việc của kỹ thuật viên",
  "Trước khi peel da cần biết gì?",
  "Lịch chăm da mùa hanh khô",
  "Hiểu đúng về chống nắng",
  "Review buổi trải nghiệm đầu tiên",
  "Ưu đãi cuối tuần",
];

function taoBaiDang(): BaiDang[] {
  const r = taoNgauNhien(7);
  const chon = <T,>(ds: T[]) => ds[Math.floor(r() * ds.length)];
  const ds: BaiDang[] = [];
  for (let i = 0; i < 90; i++) {
    const ngay = congNgay(HOM_QUA, -Math.floor(i * 0.9));
    const loai = chon(["Ảnh", "Album", "Video", "Video"] as const);
    const kenh = loai === "Video" && r() < 0.4 ? "TikTok" : "Facebook";
    const reach = Math.round(80 + r() * (kenh === "TikTok" ? 3000 : 1200));
    const doDai = loai === "Video" ? Math.round(20 + r() * 90) : null;
    ds.push({
      ngayDang: ngay,
      gio: chon(["08:00", "11:00", "19:30", "21:00"]),
      tieuDe: `${chon(CHU_DE)} (#${90 - i})`,
      loai,
      kenh,
      content: chon(["Người content A", "Người content B"]),
      design: chon(["Người design A", "Người design B", "Người media A"]),
      reach,
      luotXem: Math.round(reach * (1.2 + r() * 0.8)),
      camXuc: Math.floor(reach * r() * 0.012),
      binhLuan: Math.floor(r() * 4),
      chiaSe: Math.floor(r() * 2.5),
      luotBam: Math.floor(r() * 8),
      doDaiVideo: doDai,
      xemTB: doDai ? Math.round(doDai * (0.04 + r() * 0.15) * 10) / 10 : null,
    });
  }
  return ds;
}

export const BAI_DANG = taoBaiDang();

// ---------- Công việc ----------

export type Viec = {
  ma: string;
  noiDung: string;
  nhom: "Order Content" | "Order Design" | "Order Media" | "Order Digital" | "Order Khác";
  uuTien: "Khẩn cấp" | "Ưu tiên cao" | "Bình thường" | "Ưu tiên thấp";
  trangThai: "Chưa làm" | "Đang làm" | "Chờ duyệt" | "Đã duyệt" | "Bị trả về";
  nguoiGiao: string;
  nguoiLam: string;
  ngayGiao: string;
  han: string;
  gioDuKien: number; // giờ
};

function taoViec(): Viec[] {
  const r = taoNgauNhien(99);
  const chon = <T,>(ds: readonly T[]) => ds[Math.floor(r() * ds.length)];
  const viecMau = [
    "Thiết kế 1 hình ads",
    "Dựng video 30 giây",
    "Viết text bài fanpage",
    "Quay buổi trải nghiệm dịch vụ",
    "Lên plan bài tuần sau",
    "Cắt 3 clip ngắn từ buổi quay",
    "Kiểm tra số ads tuần",
    "Viết brief order design",
  ];
  return Array.from({ length: 36 }, (_, i) => {
    const giao = congNgay(HOM_NAY, -Math.floor(r() * 21));
    const han = congNgay(giao, 2 + Math.floor(r() * 7));
    const qua = han < HOM_NAY;
    const trangThai = qua
      ? chon(["Đã duyệt", "Đã duyệt", "Chờ duyệt", "Đang làm"] as const)
      : chon(["Chưa làm", "Đang làm", "Chờ duyệt", "Bị trả về"] as const);
    return {
      ma: `CV-${String(1000 + i)}`,
      noiDung: `${chon(viecMau)} · ${chon(DICH_VU)}`,
      nhom: chon(["Order Content", "Order Design", "Order Media", "Order Digital", "Order Khác"] as const),
      uuTien: chon(["Khẩn cấp", "Ưu tiên cao", "Bình thường", "Bình thường", "Ưu tiên thấp"] as const),
      trangThai,
      nguoiGiao: chon(["Quản lý (mẫu)", "NV1", "NV2"]),
      nguoiLam: chon(["Người design A", "Người design B", "Người media A", "Người content A"]),
      ngayGiao: giao,
      han,
      gioDuKien: [1, 1.5, 2, 3, 4, 6][Math.floor(r() * 6)],
    };
  });
}

export const VIEC = taoViec();
