"use client";

import { useMemo, useState } from "react";
import { BangDuLieu, dinhDang, type Cot } from "@/components/bang-du-lieu";
import { ChonDanhSach, OROAS, SoSanh, TheSo, TieuDeMan } from "@/components/giao-dien";
import { cacThang, congChiSo, HOM_QUA, locSo, ngayCuoiThang, tenThang, type ChiSo } from "@/lib/du-lieu-gia";

type Dong = ChiSo & { thang: string; ky: string; truoc: ChiSo | null };

const COT: Cot<Dong>[] = [
  { khoa: "thang", ten: "Tháng", lay: (d) => d.thang },
  { khoa: "ky", ten: "Kỳ tính", lay: (d) => d.ky },
  { khoa: "chiPhi", ten: "Chi ads", lay: (d) => d.chiPhi, kieu: "tien" },
  { khoa: "ssChiPhi", ten: "so tháng trước", lay: () => null, hien: (d) => <SoSanh moi={d.chiPhi} cu={d.truoc?.chiPhi ?? null} nguoc /> },
  { khoa: "tuongTac", ten: "Tổng tương tác", lay: (d) => d.tuongTac, kieu: "so" },
  { khoa: "cpTuongTac", ten: "CP/Tương tác", lay: (d) => d.cpTuongTac, kieu: "tien" },
  { khoa: "ssCpTT", ten: "so tháng trước", lay: () => null, hien: (d) => <SoSanh moi={d.cpTuongTac} cu={d.truoc?.cpTuongTac ?? null} nguoc /> },
  { khoa: "khachMoi", ten: "Khách MKT mới", lay: (d) => d.khachMoi, kieu: "so" },
  { khoa: "ssKhach", ten: "so tháng trước", lay: () => null, hien: (d) => <SoSanh moi={d.khachMoi} cu={d.truoc?.khachMoi ?? null} /> },
  { khoa: "cpKhachMoi", ten: "CP/Khách MKT", lay: (d) => d.cpKhachMoi, kieu: "tien" },
  { khoa: "thucThuMoi", ten: "Thực thu khách MKT mới", lay: (d) => d.thucThuMoi, kieu: "tien" },
  { khoa: "roasMoi", ten: "ROAS khách mới", lay: (d) => (d.chiPhi ? d.thucThuMoi / d.chiPhi : null), kieu: "so", hien: (d) => <OROAS v={d.chiPhi ? d.thucThuMoi / d.chiPhi : null} /> },
];

const THANG = cacThang();
const NGAY_MAC_DINH = Number(HOM_QUA.slice(8, 10));

export function ManSoCungKy() {
  const [ngayN, setNgayN] = useState(String(NGAY_MAC_DINH));

  const dong = useMemo(() => {
    const n = Number(ngayN);
    let truoc: ChiSo | null = null;
    return THANG.map((t) => {
      const cuoiThang = ngayCuoiThang(t);
      let den = `${t}-${String(n).padStart(2, "0")}`;
      if (den > cuoiThang) den = cuoiThang;
      if (den > HOM_QUA) den = HOM_QUA;
      const c = congChiSo(locSo({ tu: `${t}-01`, den }));
      const d: Dong = { ...c, thang: tenThang(t), ky: `01/${t.slice(5)} → ${den.slice(8)}/${t.slice(5)}`, truoc };
      truoc = c;
      return d;
    });
  }, [ngayN]);

  const nay = dong[dong.length - 1];

  return (
    <div className="space-y-4">
      <TieuDeMan
        ten="So cùng kỳ"
        moTa="So luỹ kế tới ngày N của tháng này với cũng ngày N của các tháng trước. Mỗi tháng chỉ cộng từ mùng 1 tới đúng ngày đó — so tháng đủ với tháng mới chạy vài ngày là so sai. Mặc định lấy tới hôm qua."
      />
      <ChonDanhSach
        nhan="Mốc so sánh (ngày trong tháng)"
        giaTri={ngayN}
        doi={setNgayN}
        luaChon={Array.from({ length: 31 }, (_, i) => ({ gt: String(i + 1), ten: `Ngày ${i + 1}` }))}
      />
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <TheSo ten={`Chi ads tới ngày ${ngayN}`} gt={dinhDang(nay.chiPhi, "tien")} phu={nay.thang} />
        <TheSo ten="Tổng tương tác" gt={dinhDang(nay.tuongTac, "so")} phu={`CP/Tương tác ${dinhDang(nay.cpTuongTac, "tien")}`} />
        <TheSo ten="Khách MKT mới" gt={dinhDang(nay.khachMoi, "so")} phu={`CP/khách ${dinhDang(nay.cpKhachMoi, "tien")}`} />
        <TheSo ten="Thực thu khách MKT mới" gt={dinhDang(nay.thucThuMoi, "tien")} phu={<>ROAS khách mới <OROAS v={nay.chiPhi ? nay.thucThuMoi / nay.chiPhi : null} /></>} />
      </div>
      <BangDuLieu cot={COT} duLieu={dong} tenTep={`so-cung-ky-ngay-${ngayN}`} />
    </div>
  );
}
