"use client";

import { useMemo, useState } from "react";
import { BangDuLieu, dinhDang, type Cot } from "@/components/bang-du-lieu";
import { NhomNut, TheSo, TieuDeMan } from "@/components/giao-dien";
import { ddmm, HOM_NAY, VIEC, type Viec } from "@/lib/du-lieu-gia";

const MAU_TRANG_THAI: Record<Viec["trangThai"], string> = {
  "Chưa làm": "var(--chu-phu)",
  "Đang làm": "var(--chinh)",
  "Chờ duyệt": "var(--canh-bao)",
  "Đã duyệt": "var(--tot)",
  "Bị trả về": "var(--xau)",
};

const quaHan = (v: Viec) => v.trangThai !== "Đã duyệt" && v.han < HOM_NAY;

const COT: Cot<Viec>[] = [
  { khoa: "ma", ten: "Mã", lay: (v) => v.ma },
  { khoa: "noiDung", ten: "Nội dung công việc", lay: (v) => v.noiDung },
  { khoa: "nhom", ten: "Nhóm CV", lay: (v) => v.nhom },
  { khoa: "uuTien", ten: "Ưu tiên", lay: (v) => v.uuTien },
  {
    khoa: "trangThai",
    ten: "Trạng thái",
    lay: (v) => v.trangThai,
    hien: (v) => <span style={{ color: MAU_TRANG_THAI[v.trangThai] }}>● {v.trangThai}</span>,
  },
  { khoa: "nguoiGiao", ten: "Người giao", lay: (v) => v.nguoiGiao },
  { khoa: "nguoiLam", ten: "Người làm", lay: (v) => v.nguoiLam },
  { khoa: "ngayGiao", ten: "Ngày giao", lay: (v) => v.ngayGiao, hien: (v) => ddmm(v.ngayGiao) },
  {
    khoa: "han",
    ten: "Hạn",
    lay: (v) => v.han,
    hien: (v) => <span className={quaHan(v) ? "text-[var(--xau)] font-medium" : ""}>{ddmm(v.han)}{quaHan(v) && " · quá hạn"}</span>,
  },
  { khoa: "gioDuKien", ten: "Giờ dự kiến", lay: (v) => v.gioDuKien, kieu: "so", congTong: true },
];

export function ManCongViec({ ten, moTa }: { ten: string; moTa: string }) {
  const [trangThai, setTrangThai] = useState("");
  const ds = useMemo(() => VIEC.filter((v) => !trangThai || v.trangThai === trangThai), [trangThai]);

  const dangMo = VIEC.filter((v) => v.trangThai !== "Đã duyệt" && v.trangThai !== "Chờ duyệt");
  const choDuyet = VIEC.filter((v) => v.trangThai === "Chờ duyệt");
  const gio = dangMo.reduce((s, v) => s + v.gioDuKien, 0);

  return (
    <div className="space-y-4">
      <TieuDeMan ten={ten} moTa={moTa} />
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <TheSo ten="Việc đang mở" gt={dangMo.length} phu="chưa xong, không tính việc chờ duyệt" />
        <TheSo ten="Quá hạn" gt={<span className="text-[var(--xau)]">{VIEC.filter(quaHan).length}</span>} phu="việc chưa duyệt đã qua hạn" />
        <TheSo ten="Chờ duyệt kết quả" gt={choDuyet.length} phu="đã gửi duyệt, chờ người duyệt" />
        <TheSo ten="Giờ việc đang mở" gt={`${dinhDang(gio)} giờ`} phu={`≈ ${dinhDang(gio / 8)} ngày (8 giờ = 1 ngày)`} />
      </div>
      <NhomNut
        nhan="Trạng thái"
        giaTri={trangThai}
        doi={setTrangThai}
        luaChon={[{ gt: "", ten: "Tất cả" }, ...(["Chưa làm", "Đang làm", "Chờ duyệt", "Bị trả về", "Đã duyệt"] as const).map((t) => ({ gt: t, ten: t }))]}
      />
      <BangDuLieu cot={COT} duLieu={ds} tenTep="cong-viec" sapXepMacDinh={{ khoa: "han", giam: false }} />
    </div>
  );
}
