"use client";

import { useMemo, useState } from "react";
import { BangDuLieu, dinhDang, type Cot } from "@/components/bang-du-lieu";
import { ChonDanhSach, NhomNut, OROAS, SoSanh, TheSo, TieuDeMan } from "@/components/giao-dien";
import {
  cacThang,
  congChiSo,
  HOM_QUA,
  KHU_VUC,
  layAd,
  locSo,
  ngayCuoiThang,
  nhomTheo,
  tenThang,
  type ChiSo,
  type QuangCaoGoc,
} from "@/lib/du-lieu-gia";

type Dong = QuangCaoGoc & ChiSo & { dangChay: boolean };

const COT: Cot<Dong>[] = [
  { khoa: "tenAd", ten: "Tên ad", lay: (q) => q.tenAd },
  { khoa: "adId", ten: "Ad ID", lay: (q) => q.adId, anMacDinh: true },
  { khoa: "chienDich", ten: "Chiến dịch", lay: (q) => q.chienDich, anMacDinh: true },
  { khoa: "kenh", ten: "Kênh", lay: (q) => q.kenh },
  { khoa: "nhanVien", ten: "Nhân viên", lay: (q) => q.nhanVien },
  { khoa: "khuVuc", ten: "Khu vực", lay: (q) => q.khuVuc },
  { khoa: "dichVu", ten: "Dịch vụ", lay: (q) => q.dichVu },
  {
    khoa: "trangThai",
    ten: "Trạng thái",
    lay: (q) => (q.dangChay ? "Đang chạy" : "Đã tắt"),
    hien: (q) => <span className={q.dangChay ? "text-[var(--tot)]" : "chu-phu"}>● {q.dangChay ? "Đang chạy" : "Đã tắt"}</span>,
  },
  { khoa: "chiPhi", ten: "Chi phí", lay: (q) => q.chiPhi, kieu: "tien", congTong: true },
  { khoa: "tuongTac", ten: "Tương tác", lay: (q) => q.tuongTac, kieu: "so", congTong: true },
  { khoa: "cpTuongTac", ten: "CP/Tương tác", lay: (q) => q.cpTuongTac, kieu: "tien", anMacDinh: true },
  { khoa: "khachMoi", ten: "Khách mới", lay: (q) => q.khachMoi, kieu: "so", congTong: true },
  { khoa: "cpKhachMoi", ten: "CP/Khách mới", lay: (q) => q.cpKhachMoi, kieu: "tien" },
  { khoa: "thucThu", ten: "Thực thu", lay: (q) => q.thucThu, kieu: "tien", congTong: true },
  { khoa: "roas", ten: "ROAS", lay: (q) => q.roas, kieu: "so", hien: (q) => <OROAS v={q.roas} /> },
];

const THANG = cacThang();

export function ManHieuQuaQuangCao() {
  const [thang, setThang] = useState(THANG[THANG.length - 1]);
  const [khuVuc, setKhuVuc] = useState("");

  const { dong, tong, tongTruoc } = useMemo(() => {
    const tu = `${thang}-01`;
    const den = ngayCuoiThang(thang) < HOM_QUA ? ngayCuoiThang(thang) : HOM_QUA;
    const so = locSo({ tu, den, khuVuc: khuVuc || undefined });
    const dong: Dong[] = [...nhomTheo(so, (s) => s.adId)].map(([id, ds]) => {
      const ad = layAd(id);
      return { ...ad, ...congChiSo(ds), dangChay: ad.ngayKetThuc >= HOM_QUA };
    });
    // So cùng kỳ: tháng trước cũng chỉ cộng tới đúng số ngày của kỳ đang xem
    const i = THANG.indexOf(thang);
    let tongTruoc = null;
    if (i > 0) {
      const t = THANG[i - 1];
      let denTruoc = `${t}-${den.slice(8, 10)}`;
      if (denTruoc > ngayCuoiThang(t)) denTruoc = ngayCuoiThang(t);
      tongTruoc = congChiSo(locSo({ tu: `${t}-01`, den: denTruoc, khuVuc: khuVuc || undefined }));
    }
    return { dong, tong: congChiSo(so), tongTruoc };
  }, [thang, khuVuc]);

  const top = [...dong].filter((d) => d.roas !== null && d.chiPhi >= 1_000_000).sort((a, b) => b.roas! - a.roas!);

  return (
    <div className="space-y-4">
      <TieuDeMan
        ten="Hiệu quả quảng cáo"
        moTa="Mỗi quảng cáo mang về bao nhiêu tiền so với tiền đã chi (ROAS = thực thu ÷ chi phí). So sánh trực tiếp giữa các quảng cáo."
        ghiChu={`số tới hết ${HOM_QUA.split("-").reverse().join("/")}`}
      />

      <div className="flex flex-wrap gap-4 items-center">
        <ChonDanhSach nhan="Thời gian" giaTri={thang} doi={setThang} luaChon={THANG.map((t) => ({ gt: t, ten: tenThang(t) }))} />
        <NhomNut
          nhan="Khu vực"
          giaTri={khuVuc}
          doi={setKhuVuc}
          luaChon={[{ gt: "", ten: "Tất cả" }, ...KHU_VUC.map((k) => ({ gt: k, ten: k }))]}
        />
      </div>

      <div className="grid gap-3 grid-cols-2 lg:grid-cols-5">
        <TheSo ten="Chi phí kỳ" gt={dinhDang(tong.chiPhi, "tien")} phu={<>{tongTruoc && <SoSanh moi={tong.chiPhi} cu={tongTruoc.chiPhi} nguoc />} so cùng kỳ tháng trước</>} />
        <TheSo ten="Khách đến mới" gt={dinhDang(tong.khachMoi, "so")} phu={<>{tongTruoc && <SoSanh moi={tong.khachMoi} cu={tongTruoc.khachMoi} />} so cùng kỳ tháng trước</>} />
        <TheSo ten="CP / Khách mới" gt={dinhDang(tong.cpKhachMoi, "tien")} phu={<>{tongTruoc && <SoSanh moi={tong.cpKhachMoi} cu={tongTruoc.cpKhachMoi} nguoc />} so cùng kỳ tháng trước</>} />
        <TheSo ten="Thực thu" gt={dinhDang(tong.thucThu, "tien")} phu={<>{tongTruoc && <SoSanh moi={tong.thucThu} cu={tongTruoc.thucThu} />} so cùng kỳ tháng trước</>} />
        <TheSo ten="ROAS toàn kênh" gt={<OROAS v={tong.roas} />} phu={<>{tongTruoc && <SoSanh moi={tong.roas} cu={tongTruoc.roas} />} so cùng kỳ tháng trước</>} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <TopAd ten="Top 5 ROAS cao nhất" ghi="chỗ đáng rót thêm tiền (ad chi từ 1 triệu)" ds={top.slice(0, 5)} />
        <TopAd ten="Top 5 ROAS thấp nhất" ghi="chỗ nên xem lại hoặc tắt" ds={top.slice(-5).reverse()} />
      </div>

      <BangDuLieu cot={COT} duLieu={dong} tenTep={`hieu-qua-quang-cao-${thang}`} sapXepMacDinh={{ khoa: "chiPhi", giam: true }} />
    </div>
  );
}

function TopAd({ ten, ghi, ds }: { ten: string; ghi: string; ds: Dong[] }) {
  return (
    <div className="the p-4">
      <div className="font-semibold text-sm">{ten}</div>
      <div className="text-xs chu-phu mb-2">{ghi}</div>
      <table className="w-full text-sm">
        <tbody>
          {ds.map((d) => (
            <tr key={d.adId} className="border-t border-[var(--vien)]">
              <td className="py-1.5 truncate max-w-56">{d.tenAd}</td>
              <td className="py-1.5 text-right tabular-nums chu-phu">{dinhDang(d.chiPhi, "tien")}</td>
              <td className="py-1.5 text-right w-16">
                <OROAS v={d.roas} />
              </td>
            </tr>
          ))}
          {ds.length === 0 && (
            <tr>
              <td className="py-3 chu-phu text-xs">Chưa có ad nào đủ chi.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
