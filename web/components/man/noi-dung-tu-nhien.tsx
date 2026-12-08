"use client";

import { useMemo, useState } from "react";
import { BangDuLieu, dinhDang, type Cot } from "@/components/bang-du-lieu";
import { NhomNut, TheSo, TieuDeMan } from "@/components/giao-dien";
import { BAI_DANG, ddmm, type BaiDang } from "@/lib/du-lieu-gia";

const tongTT = (b: BaiDang) => b.camXuc + b.binhLuan + b.chiaSe;
const xemHet = (b: BaiDang) => (b.doDaiVideo && b.xemTB !== null ? b.xemTB / b.doDaiVideo : null);

const COT: Cot<BaiDang>[] = [
  { khoa: "ngayDang", ten: "Ngày đăng", lay: (b) => b.ngayDang, hien: (b) => `${ddmm(b.ngayDang)} ${b.gio}` },
  { khoa: "tieuDe", ten: "Tiêu đề bài", lay: (b) => b.tieuDe },
  { khoa: "loai", ten: "Loại", lay: (b) => b.loai },
  { khoa: "kenh", ten: "Kênh", lay: (b) => b.kenh },
  { khoa: "content", ten: "Content", lay: (b) => b.content, anMacDinh: true },
  { khoa: "design", ten: "Design/Media", lay: (b) => b.design, anMacDinh: true },
  { khoa: "reach", ten: "Reach", lay: (b) => b.reach, kieu: "so", congTong: true },
  { khoa: "luotXem", ten: "Lượt xem", lay: (b) => b.luotXem, kieu: "so", congTong: true },
  { khoa: "camXuc", ten: "Cảm xúc", lay: (b) => b.camXuc, kieu: "so", congTong: true },
  { khoa: "binhLuan", ten: "Bình luận", lay: (b) => b.binhLuan, kieu: "so", congTong: true },
  { khoa: "chiaSe", ten: "Chia sẻ", lay: (b) => b.chiaSe, kieu: "so", congTong: true },
  { khoa: "tongTT", ten: "Tổng TT", lay: tongTT, kieu: "so", congTong: true },
  { khoa: "tyLeTT", ten: "Tỷ lệ TT", lay: (b) => tongTT(b) / b.reach, kieu: "phan-tram" },
  { khoa: "luotBam", ten: "Lượt bấm", lay: (b) => b.luotBam, kieu: "so", anMacDinh: true },
  { khoa: "doDaiVideo", ten: "Video (giây)", lay: (b) => b.doDaiVideo, kieu: "so" },
  { khoa: "xemTB", ten: "Xem TB (giây)", lay: (b) => b.xemTB, kieu: "so" },
  { khoa: "xemHet", ten: "% xem hết", lay: xemHet, kieu: "phan-tram" },
];

export function ManNoiDungTuNhien() {
  const [kenh, setKenh] = useState("");
  const [loai, setLoai] = useState("");

  const ds = useMemo(() => BAI_DANG.filter((b) => (!kenh || b.kenh === kenh) && (!loai || b.loai === loai)), [kenh, loai]);

  const tong = useMemo(() => {
    const reach = ds.reduce((s, b) => s + b.reach, 0);
    const tt = ds.reduce((s, b) => s + tongTT(b), 0);
    const video = ds.filter((b) => b.doDaiVideo);
    const anh = ds.filter((b) => !b.doDaiVideo);
    const tb = (x: BaiDang[]) => (x.length ? x.reduce((s, b) => s + b.reach, 0) / x.length : null);
    const xh = video.map(xemHet).filter((v): v is number => v !== null);
    return {
      reachTB: tb(ds),
      tyLeTT: reach ? tt / reach : null,
      xemHet: xh.length ? xh.reduce((a, b) => a + b, 0) / xh.length : null,
      reachAnh: tb(anh),
      reachVideo: tb(video),
    };
  }, [ds]);

  return (
    <div className="space-y-4">
      <TieuDeMan ten="Nội dung tự nhiên" moTa="Số từng bài fanpage và TikTok. Khi nối API, máy sẽ lấy số mỗi sáng." />
      <div className="space-y-2">
        <NhomNut nhan="Kênh" giaTri={kenh} doi={setKenh} luaChon={[{ gt: "", ten: "Tất cả" }, { gt: "Facebook", ten: "Facebook" }, { gt: "TikTok", ten: "TikTok" }]} />
        <NhomNut nhan="Loại" giaTri={loai} doi={setLoai} luaChon={[{ gt: "", ten: "Tất cả" }, { gt: "Album", ten: "Album" }, { gt: "Ảnh", ten: "Ảnh" }, { gt: "Video", ten: "Video" }]} />
      </div>
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <TheSo ten="Reach TB" gt={dinhDang(tong.reachTB, "tien")} phu={`${ds.length} bài`} />
        <TheSo ten="Tỷ lệ tương tác toàn hệ" gt={dinhDang(tong.tyLeTT, "phan-tram")} phu="Tổng tương tác ÷ tổng reach" />
        <TheSo ten="% xem hết video" gt={dinhDang(tong.xemHet, "phan-tram")} phu="Xem TB ÷ độ dài video" />
        <TheSo ten="Reach TB ảnh" gt={dinhDang(tong.reachAnh, "tien")} phu={`Video: ${dinhDang(tong.reachVideo, "tien")}`} />
      </div>
      <BangDuLieu cot={COT} duLieu={ds} tenTep="noi-dung-tu-nhien" sapXepMacDinh={{ khoa: "ngayDang", giam: true }} />
    </div>
  );
}
