"use client";

import { useMemo, useState } from "react";
import { BangDuLieu, dinhDang, type Cot } from "@/components/bang-du-lieu";
import { BieuDoCotDoi, ChonDanhSach, OROAS, TheSo, TieuDeMan } from "@/components/giao-dien";
import { cacThang, congChiSo, HOM_QUA, KHU_VUC, layAd, locSo, ngayCuoiThang, nhomTheo, tenThang, type ChiSo } from "@/lib/du-lieu-gia";

type Dong = ChiSo & { nhanVien: string; khuVuc: string; kenh: string; soAd: number };

const COT: Cot<Dong>[] = [
  { khoa: "nhanVien", ten: "Nhân viên", lay: (d) => d.nhanVien },
  { khoa: "khuVuc", ten: "Khu vực", lay: (d) => d.khuVuc },
  { khoa: "kenh", ten: "Kênh", lay: (d) => d.kenh },
  { khoa: "soAd", ten: "Số ad", lay: (d) => d.soAd, kieu: "so", congTong: true },
  { khoa: "chiPhi", ten: "Chi phí ads", lay: (d) => d.chiPhi, kieu: "tien", congTong: true },
  { khoa: "cpTuongTac", ten: "CP/Tương tác", lay: (d) => d.cpTuongTac, kieu: "tien" },
  { khoa: "khachMoi", ten: "Khách đến mới", lay: (d) => d.khachMoi, kieu: "so", congTong: true },
  { khoa: "cpKhachMoi", ten: "CP/Khách mới", lay: (d) => d.cpKhachMoi, kieu: "tien" },
  { khoa: "muaTrenDen", ten: "Mua/Đến", lay: (d) => d.muaTrenDen, kieu: "phan-tram" },
  { khoa: "thucThu", ten: "Thực thu", lay: (d) => d.thucThu, kieu: "tien", congTong: true },
  { khoa: "thucThuMoi", ten: "Thực thu khách mới", lay: (d) => d.thucThuMoi, kieu: "tien", congTong: true },
  { khoa: "roas", ten: "ROAS", lay: (d) => d.roas, kieu: "so", hien: (d) => <OROAS v={d.roas} /> },
];

const THANG = cacThang();

export function ManBaoCaoThang() {
  const [thang, setThang] = useState(THANG[THANG.length - 1]);

  const { tong, theoKhuVuc, dong } = useMemo(() => {
    const den = ngayCuoiThang(thang) < HOM_QUA ? ngayCuoiThang(thang) : HOM_QUA;
    const so = locSo({ tu: `${thang}-01`, den });
    const theoKhuVuc = KHU_VUC.map((kv) => {
      const c = congChiSo(so.filter((s) => layAd(s.adId).khuVuc === kv));
      return { ten: kv, a: c.chiPhi, b: c.thucThu };
    });
    const dong: Dong[] = [...nhomTheo(so, (s) => {
      const a = layAd(s.adId);
      return `${a.nhanVien}|${a.khuVuc}|${a.kenh}`;
    })].map(([k, ds]) => {
      const [nhanVien, khuVuc, kenh] = k.split("|");
      return { nhanVien, khuVuc, kenh, soAd: new Set(ds.map((s) => s.adId)).size, ...congChiSo(ds) };
    });
    return { tong: congChiSo(so), theoKhuVuc, dong };
  }, [thang]);

  const pctCpThu = tong.thucThu ? tong.chiPhi / tong.thucThu : null;

  return (
    <div className="space-y-4">
      <TieuDeMan
        ten="Báo cáo tháng"
        moTa="Khu vực × nhân viên × kênh, đủ bộ chỉ số. Thực thu tách hai cột: tiền của khách mới (cùng tập với Khách đến mới) và thực thu toàn bộ (mới + cũ, mẫu số của %CP/Thu)."
      />
      <ChonDanhSach nhan="Thời gian" giaTri={thang} doi={setThang} luaChon={THANG.map((t) => ({ gt: t, ten: tenThang(t) }))} />

      <h2 className="font-semibold pt-2">Chi phí & tương tác</h2>
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <TheSo ten="Ngân sách" gt={dinhDang(tong.chiPhi, "tien")} />
        <TheSo ten="Tương tác" gt={dinhDang(tong.tuongTac, "so")} phu={`Bình luận ${dinhDang(tong.binhLuan)} · Inbox ${dinhDang(tong.inbox)} · Inbox mới ${dinhDang(tong.inboxMoi)}`} />
        <TheSo ten="CP/Tương tác" gt={dinhDang(tong.cpTuongTac, "tien")} />
        <TheSo ten="Tỉ lệ chốt đến" gt={dinhDang(tong.inboxMoi ? tong.khachMoi / tong.inboxMoi : null, "phan-tram")} phu="khách đến mới ÷ inbox mới" />
      </div>

      <h2 className="font-semibold pt-2">Khách & doanh thu</h2>
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-5">
        <TheSo ten="Khách đến mới" gt={dinhDang(tong.khachMoi, "so")} />
        <TheSo ten="Khách mua" gt={dinhDang(tong.khachMua, "so")} phu={`Mua/Đến ${dinhDang(tong.muaTrenDen, "phan-tram")}`} />
        <TheSo ten="Thực thu KH mới" gt={dinhDang(tong.thucThuMoi, "tien")} />
        <TheSo ten="Thực thu toàn bộ" gt={dinhDang(tong.thucThu, "tien")} phu="mới + cũ" />
        <TheSo ten="%CP/Thu" gt={dinhDang(pctCpThu, "phan-tram")} />
      </div>

      <div className="the p-4">
        <div className="font-semibold text-sm">Chi phí và thực thu theo khu vực</div>
        <div className="text-xs chu-phu mb-4">Cột nào thực thu thấp hơn hẳn chi phí là chỗ cần xem</div>
        <BieuDoCotDoi nhom={theoKhuVuc} ten1="Chi phí" ten2="Thực thu" />
      </div>

      <h2 className="font-semibold pt-2">Review theo nhân viên</h2>
      <BangDuLieu cot={COT} duLieu={dong} tenTep={`bao-cao-thang-${thang}`} sapXepMacDinh={{ khoa: "chiPhi", giam: true }} />
    </div>
  );
}
