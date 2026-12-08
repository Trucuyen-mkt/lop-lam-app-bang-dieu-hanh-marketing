// Vai trò và quyền xem màn. Bản đầu: tài khoản mẫu lưu trên trình duyệt.
// Sau này thay bằng đăng nhập thật (Supabase) — xem docs/lo-trinh.md.

import { DANH_SACH_MAN, type ManHinh, type NhomMan } from "./man-hinh";

export type VaiTro = "ads" | "content" | "quan-ly";

export const TEN_VAI_TRO: Record<VaiTro, string> = {
  ads: "Nhân viên chạy ads",
  content: "Nhân viên content",
  "quan-ly": "Quản lý",
};

const NHOM_DUOC_XEM: Record<VaiTro, NhomMan[]> = {
  ads: ["digital-ads", "cong-viec", "he-thong"],
  content: ["content", "cong-viec", "he-thong"],
  "quan-ly": ["digital-ads", "content", "cong-viec", "he-thong"],
};

// Một số màn chỉ quản lý mới mở được
const CHI_QUAN_LY = new Set(["kpi-thuong", "duyet-ket-qua"]);

export function duocXem(vaiTro: VaiTro, man: ManHinh) {
  if (CHI_QUAN_LY.has(man.slug) && vaiTro !== "quan-ly") return false;
  return NHOM_DUOC_XEM[vaiTro].includes(man.nhom);
}

export function manDuocXem(vaiTro: VaiTro) {
  return DANH_SACH_MAN.filter((m) => duocXem(vaiTro, m));
}

export type NguoiDung = {
  ma: string;
  ten: string;
  vaiTro: VaiTro;
};

// Tài khoản mẫu — tên giả, không phải người thật.
export const TAI_KHOAN_MAU: NguoiDung[] = [
  { ma: "NV-ADS", ten: "Nhân viên Ads (mẫu)", vaiTro: "ads" },
  { ma: "NV-CT", ten: "Nhân viên Content (mẫu)", vaiTro: "content" },
  { ma: "QL", ten: "Quản lý (mẫu)", vaiTro: "quan-ly" },
];
