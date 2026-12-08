"use client";

import { useMemo, useState } from "react";
import { BangDuLieu, dinhDang, type Cot } from "@/components/bang-du-lieu";
import { ChonDanhSach, NhomNut, TheSo, TieuDeMan } from "@/components/giao-dien";
import {
  cacThang,
  congChiSo,
  ddmm,
  HOM_QUA,
  KHU_VUC,
  layAd,
  locSo,
  ngayCuoiThang,
  NHAN_VIEN,
  nhomTheo,
  tenThang,
  type ChiSo,
} from "@/lib/du-lieu-gia";

type Dong = ChiSo & { moc: string; khuVuc: string };

const COT: Cot<Dong>[] = [
  { khoa: "moc", ten: "Ngày", lay: (d) => d.moc },
  { khoa: "khuVuc", ten: "Khu vực", lay: (d) => d.khuVuc },
  { khoa: "chiPhi", ten: "Chi phí", lay: (d) => d.chiPhi, kieu: "tien", congTong: true },
  { khoa: "binhLuan", ten: "Bình luận", lay: (d) => d.binhLuan, kieu: "so", congTong: true },
  { khoa: "inbox", ten: "IB", lay: (d) => d.inbox, kieu: "so", congTong: true },
  { khoa: "inboxMoi", ten: "IB mới", lay: (d) => d.inboxMoi, kieu: "so", congTong: true },
  { khoa: "tuongTac", ten: "Tổng tương tác", lay: (d) => d.tuongTac, kieu: "so", congTong: true },
  { khoa: "cpTuongTac", ten: "CP/Tương tác", lay: (d) => d.cpTuongTac, kieu: "tien" },
];

const THANG = cacThang();

export function ManDoiSoatChi() {
  const [thang, setThang] = useState(THANG[THANG.length - 1]);
  const [kenh, setKenh] = useState<"Meta" | "TikTok">("Meta");
  const [nhanVien, setNhanVien] = useState("");
  const [khuVuc, setKhuVuc] = useState("");

  const { tong, dong } = useMemo(() => {
    const den = ngayCuoiThang(thang) < HOM_QUA ? ngayCuoiThang(thang) : HOM_QUA;
    const so = locSo({ tu: `${thang}-01`, den, kenh, nhanVien: nhanVien || undefined, khuVuc: khuVuc || undefined });
    const dong: Dong[] = [...nhomTheo(so, (s) => `${s.ngay}|${layAd(s.adId).khuVuc}`)].map(([k, ds]) => {
      const [ngay, kv] = k.split("|");
      return { moc: ddmm(ngay) + "/" + ngay.slice(0, 4), khuVuc: kv, ...congChiSo(ds) };
    });
    return { tong: congChiSo(so), dong };
  }, [thang, kenh, nhanVien, khuVuc]);

  return (
    <div className="space-y-4">
      <TieuDeMan
        ten="Đối soát chi"
        moTa="Chỉ số quảng cáo theo ngày: chi phí, bình luận, IB, IB mới, tổng tương tác và chi phí trên tương tác. Chọn khu vực và nhân sự để xem đúng phạm vi mình phụ trách."
      />
      <div className="space-y-2">
        <NhomNut nhan="Kênh" giaTri={kenh} doi={setKenh} luaChon={[{ gt: "Meta", ten: "Facebook" }, { gt: "TikTok", ten: "TikTok" }]} />
        <NhomNut nhan="Khu vực" giaTri={khuVuc} doi={setKhuVuc} luaChon={[{ gt: "", ten: "Tất cả" }, ...KHU_VUC.map((k) => ({ gt: k, ten: k }))]} />
        <NhomNut nhan="Nhân sự" giaTri={nhanVien} doi={setNhanVien} luaChon={[{ gt: "", ten: "Tất cả" }, ...NHAN_VIEN.map((k) => ({ gt: k, ten: k }))]} />
        <ChonDanhSach nhan="Thời gian" giaTri={thang} doi={setThang} luaChon={THANG.map((t) => ({ gt: t, ten: tenThang(t) }))} />
      </div>

      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <TheSo ten="Chi phí" gt={dinhDang(tong.chiPhi, "tien")} />
        <TheSo ten="Tổng tương tác" gt={dinhDang(tong.tuongTac, "so")} phu={`${dinhDang(tong.binhLuan)} bình luận · ${dinhDang(tong.inbox)} IB`} />
        <TheSo ten="CP/Tương tác" gt={dinhDang(tong.cpTuongTac, "tien")} />
        <TheSo ten="IB mới" gt={dinhDang(tong.inboxMoi, "so")} />
      </div>

      <BangDuLieu cot={COT} duLieu={dong} tenTep={`doi-soat-chi-${thang}`} sapXepMacDinh={{ khoa: "moc", giam: false }} />
    </div>
  );
}
