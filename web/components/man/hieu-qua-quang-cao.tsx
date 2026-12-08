"use client";

import { useMemo, useState } from "react";
import { BangDuLieu, dinhDang, type Cot } from "@/components/bang-du-lieu";
import { KHU_VUC, taoQuangCao, type QuangCao } from "@/lib/du-lieu-gia";

const TAT_CA = taoQuangCao();

const roas = (q: QuangCao) => (q.chiPhi > 0 ? q.thucThu / q.chiPhi : null);
const cpKhach = (q: QuangCao) => (q.khachMoi > 0 ? q.chiPhi / q.khachMoi : null);

// Ngưỡng màu ROAS — sau này đọc từ Thiết lập hệ thống
function OROAS({ v }: { v: number | null }) {
  if (v === null) return <span className="chu-phu">—</span>;
  const mau = v >= 1.5 ? "var(--tot)" : v >= 0.8 ? "var(--canh-bao)" : "var(--xau)";
  return <span style={{ color: mau }} className="font-medium">{dinhDang(v)}</span>;
}

const COT: Cot<QuangCao>[] = [
  { khoa: "tenAd", ten: "Tên ad", lay: (q) => q.tenAd },
  { khoa: "adId", ten: "Ad ID", lay: (q) => q.adId, anMacDinh: true },
  { khoa: "chienDich", ten: "Chiến dịch", lay: (q) => q.chienDich, anMacDinh: true },
  { khoa: "nhanVien", ten: "Nhân viên", lay: (q) => q.nhanVien },
  { khoa: "khuVuc", ten: "Khu vực", lay: (q) => q.khuVuc },
  { khoa: "dichVu", ten: "Dịch vụ", lay: (q) => q.dichVu },
  {
    khoa: "trangThai",
    ten: "Trạng thái",
    lay: (q) => q.trangThai,
    hien: (q) => (
      <span className={q.trangThai === "Đang chạy" ? "text-[var(--tot)]" : "chu-phu"}>● {q.trangThai}</span>
    ),
  },
  { khoa: "chiPhi", ten: "Chi phí", lay: (q) => q.chiPhi, kieu: "tien", congTong: true },
  { khoa: "tuongTac", ten: "Tương tác", lay: (q) => q.tuongTac, kieu: "so", congTong: true },
  { khoa: "khachMoi", ten: "Khách mới", lay: (q) => q.khachMoi, kieu: "so", congTong: true },
  { khoa: "cpKhach", ten: "CP/Khách mới", lay: cpKhach, kieu: "tien" },
  { khoa: "thucThu", ten: "Thực thu", lay: (q) => q.thucThu, kieu: "tien", congTong: true },
  { khoa: "roas", ten: "ROAS", lay: roas, kieu: "so", hien: (q) => <OROAS v={roas(q)} /> },
];

export function ManHieuQuaQuangCao() {
  const [khuVuc, setKhuVuc] = useState("tat-ca");

  const ds = useMemo(() => (khuVuc === "tat-ca" ? TAT_CA : TAT_CA.filter((q) => q.khuVuc === khuVuc)), [khuVuc]);

  const tong = useMemo(() => {
    const chiPhi = ds.reduce((s, q) => s + q.chiPhi, 0);
    const khachMoi = ds.reduce((s, q) => s + q.khachMoi, 0);
    const thucThu = ds.reduce((s, q) => s + q.thucThu, 0);
    return { chiPhi, khachMoi, thucThu, cpKhach: khachMoi ? chiPhi / khachMoi : null, roas: chiPhi ? thucThu / chiPhi : null };
  }, [ds]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Hiệu quả quảng cáo</h1>
        <p className="chu-phu text-sm mt-1">
          Mỗi quảng cáo mang về bao nhiêu tiền so với tiền đã chi (ROAS = thực thu ÷ chi phí).
        </p>
        <p className="text-xs mt-2 inline-block px-2 py-1 rounded bg-[var(--chinh-nhat)] text-[var(--chinh)]">
          Đang dùng số liệu GIẢ để thử giao diện
        </p>
      </div>

      <div className="flex flex-wrap gap-2 items-center text-sm">
        <span className="chu-phu">Khu vực</span>
        {["tat-ca", ...KHU_VUC].map((k) => (
          <button
            key={k}
            onClick={() => setKhuVuc(k)}
            className={`nut ${khuVuc === k ? "nut-chinh" : ""}`}
          >
            {k === "tat-ca" ? "Tất cả" : k}
          </button>
        ))}
      </div>

      <div className="grid gap-3 grid-cols-2 lg:grid-cols-5">
        <TheSo ten="Chi phí kỳ" gt={dinhDang(tong.chiPhi, "tien")} />
        <TheSo ten="Khách đến mới" gt={dinhDang(tong.khachMoi, "so")} />
        <TheSo ten="CP / Khách mới" gt={dinhDang(tong.cpKhach, "tien")} />
        <TheSo ten="Thực thu" gt={dinhDang(tong.thucThu, "tien")} />
        <TheSo ten="ROAS toàn kênh" gt={<OROAS v={tong.roas} />} />
      </div>

      <BangDuLieu cot={COT} duLieu={ds} tenTep="hieu-qua-quang-cao" sapXepMacDinh={{ khoa: "chiPhi", giam: true }} />
    </div>
  );
}

function TheSo({ ten, gt }: { ten: string; gt: React.ReactNode }) {
  return (
    <div className="the p-4">
      <div className="text-xs chu-phu">{ten}</div>
      <div className="text-xl font-semibold mt-1 tabular-nums">{gt}</div>
    </div>
  );
}
