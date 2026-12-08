// Số liệu GIẢ để dựng và thử giao diện. Không có dữ liệu thật của khách hay doanh nghiệp nào.
// Cố định theo "hạt giống" để mỗi lần mở đều ra cùng một bộ số.

function taoNgauNhien(hatGiong: number) {
  let s = hatGiong;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export const KHU_VUC = ["Khu vực 1", "Khu vực 2", "Khu vực 3"];
export const DICH_VU = ["MỤN", "THÂM", "LÔNG", "HIFU", "MESO", "PEEL", "TẮM TRẮNG"];
const DANG_BAI = ["REVIEW", "QUYTRINH", "CHUYENGIA", "FLASHSALE", "ASMR"];
const NHAN_VIEN = ["NV1", "NV2", "NV3", "NV4"];

export type QuangCao = {
  adId: string;
  tenAd: string;
  chienDich: string;
  nhanVien: string;
  khuVuc: string;
  dichVu: string;
  trangThai: "Đang chạy" | "Đã tắt";
  chiPhi: number;
  tuongTac: number;
  khachMoi: number;
  thucThu: number;
};

export function taoQuangCao(soLuong = 120): QuangCao[] {
  const r = taoNgauNhien(42);
  const chon = <T,>(ds: T[]) => ds[Math.floor(r() * ds.length)];
  return Array.from({ length: soLuong }, (_, i) => {
    const nv = chon(NHAN_VIEN);
    const dv = chon(DICH_VU);
    const db = chon(DANG_BAI);
    const ngay = String(1 + Math.floor(r() * 28)).padStart(2, "0") + String(1 + Math.floor(r() * 11)).padStart(2, "0") + "26";
    const chiPhi = Math.round((200_000 + r() * 4_800_000) / 1000) * 1000;
    const tuongTac = Math.max(1, Math.round(chiPhi / (90_000 + r() * 120_000)));
    const khachMoi = Math.floor(tuongTac * r() * 0.35);
    const thucThu = khachMoi === 0 ? 0 : Math.round((khachMoi * (300_000 + r() * 2_500_000)) / 1000) * 1000;
    return {
      adId: String(100000 + i * 37),
      tenAd: `${nv}_${dv.replace(/ /g, "")}.${db}-${ngay}_C_OD_M`,
      chienDich: `CD ${dv} ${chon(KHU_VUC)}`,
      nhanVien: nv,
      khuVuc: chon(KHU_VUC),
      dichVu: dv,
      trangThai: r() > 0.3 ? "Đang chạy" : "Đã tắt",
      chiPhi,
      tuongTac,
      khachMoi,
      thucThu,
    };
  });
}
