"use client";

import Link from "next/link";
import { Construction, Lock } from "lucide-react";
import { usePhien } from "./phien";
import { timMan } from "@/lib/man-hinh";
import { duocXem } from "@/lib/quyen";
import { ManHieuQuaQuangCao } from "./man/hieu-qua-quang-cao";
import { ManBaoCaoThang } from "./man/bao-cao-thang";
import { ManDoiSoatChi } from "./man/doi-soat-chi";
import { ManSoCungKy } from "./man/so-cung-ky";
import { ManNoiDungTuNhien } from "./man/noi-dung-tu-nhien";
import { ManCongViec } from "./man/cong-viec";

const MAN_DA_LAM: Record<string, React.ComponentType> = {
  "hieu-qua-quang-cao": ManHieuQuaQuangCao,
  "bao-cao-thang": ManBaoCaoThang,
  "doi-soat-chi": ManDoiSoatChi,
  "so-cung-ky": ManSoCungKy,
  "noi-dung-tu-nhien": ManNoiDungTuNhien,
  "viec-cua-toi": () => <ManCongViec ten="Việc của tôi" moTa="Việc đang mở, quá hạn, chờ duyệt và giờ việc của bạn." />,
  "bang-viec": () => <ManCongViec ten="Bảng việc" moTa="Toàn bộ việc dạng bảng: lọc theo trạng thái, sắp theo hạn, ưu tiên, người làm." />,
};

export function HienMan({ goc, slug }: { goc: string; slug: string }) {
  const { nguoiDung } = usePhien();
  const m = timMan(goc, slug);
  if (!nguoiDung || !m) return null;

  if (!duocXem(nguoiDung.vaiTro, m)) {
    return (
      <div className="the p-8 max-w-xl">
        <Lock className="mb-3 chu-phu" />
        <h1 className="text-lg font-semibold">Bạn chưa được mở màn «{m.ten}»</h1>
        <p className="chu-phu text-sm mt-1">Cần xem màn này thì báo người quản trị.</p>
        <Link href="/" className="nut mt-4">← Về trang chủ</Link>
      </div>
    );
  }

  const Man = MAN_DA_LAM[m.slug];
  if (Man) return <Man />;

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold">{m.ten}</h1>
      <p className="chu-phu text-sm mt-1">{m.moTa}</p>
      <div className="the p-6 mt-6 flex gap-4 items-start">
        <Construction className="shrink-0 text-[var(--canh-bao)]" />
        <div className="text-sm">
          <p className="font-medium">Màn này đang xây dựng.</p>
          <p className="chu-phu mt-1">
            Khung, menu và phân quyền đã có. Nội dung màn sẽ làm ở các bước sau trong lộ trình (xem
            <code className="mx-1">docs/lo-trinh.md</code>).
          </p>
        </div>
      </div>
    </div>
  );
}
