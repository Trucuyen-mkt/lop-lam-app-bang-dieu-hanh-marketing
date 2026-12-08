"use client";

import { dinhDang } from "./bang-du-lieu";

export function TieuDeMan({ ten, moTa, ghiChu }: { ten: string; moTa: string; ghiChu?: string }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold">{ten}</h1>
      <p className="chu-phu text-sm mt-1 max-w-3xl">{moTa}</p>
      <p className="text-xs mt-2 inline-block px-2 py-1 rounded bg-[var(--chinh-nhat)] text-[var(--chinh)]">
        Số liệu GIẢ để thử giao diện{ghiChu ? ` · ${ghiChu}` : ""}
      </p>
    </div>
  );
}

export function TheSo({ ten, gt, phu }: { ten: string; gt: React.ReactNode; phu?: React.ReactNode }) {
  return (
    <div className="the p-4">
      <div className="text-xs chu-phu">{ten}</div>
      <div className="text-xl font-semibold mt-1 tabular-nums">{gt}</div>
      {phu && <div className="text-xs chu-phu mt-1">{phu}</div>}
    </div>
  );
}

export function NhomNut<T extends string>({
  nhan,
  giaTri,
  luaChon,
  doi,
}: {
  nhan: string;
  giaTri: T;
  luaChon: { gt: T; ten: string }[];
  doi: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 items-center text-sm">
      <span className="chu-phu w-20 shrink-0">{nhan}</span>
      {luaChon.map((l) => (
        <button key={l.gt} onClick={() => doi(l.gt)} className={`nut ${giaTri === l.gt ? "nut-chinh" : ""}`}>
          {l.ten}
        </button>
      ))}
    </div>
  );
}

export function ChonDanhSach({
  nhan,
  giaTri,
  luaChon,
  doi,
}: {
  nhan: string;
  giaTri: string;
  luaChon: { gt: string; ten: string }[];
  doi: (v: string) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="chu-phu">{nhan}</span>
      <select className="o-nhap" value={giaTri} onChange={(e) => doi(e.target.value)}>
        {luaChon.map((l) => (
          <option key={l.gt} value={l.gt}>
            {l.ten}
          </option>
        ))}
      </select>
    </label>
  );
}

// Ô ROAS tô màu theo ngưỡng — sau này đọc ngưỡng từ Thiết lập hệ thống
export function OROAS({ v }: { v: number | null }) {
  if (v === null) return <span className="chu-phu">—</span>;
  const mau = v >= 1.5 ? "var(--tot)" : v >= 0.8 ? "var(--canh-bao)" : "var(--xau)";
  return (
    <span style={{ color: mau }} className="font-medium">
      {dinhDang(v)}
    </span>
  );
}

// ▲▼% so với kỳ trước
export function SoSanh({ moi, cu, nguoc }: { moi: number | null; cu: number | null; nguoc?: boolean }) {
  if (moi === null || cu === null || cu === 0) return <span className="chu-phu">—</span>;
  const pt = (moi - cu) / Math.abs(cu);
  const tang = pt >= 0;
  // nguoc = chỉ số càng thấp càng tốt (chi phí trên khách…)
  const tot = nguoc ? !tang : tang;
  return (
    <span style={{ color: tot ? "var(--tot)" : "var(--xau)" }} className="text-xs whitespace-nowrap">
      {tang ? "▲" : "▼"} {Math.abs(Math.round(pt * 100))}%
    </span>
  );
}

// Biểu đồ cột đôi đơn giản (không cần thư viện)
export function BieuDoCotDoi({
  nhom,
  ten1,
  ten2,
}: {
  nhom: { ten: string; a: number; b: number }[];
  ten1: string;
  ten2: string;
}) {
  const max = Math.max(1, ...nhom.flatMap((n) => [n.a, n.b]));
  return (
    <div>
      <div className="flex gap-4 text-xs chu-phu mb-3">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-[var(--chinh)]" /> {ten1}
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-[var(--tot)]" /> {ten2}
        </span>
      </div>
      <div className="flex items-end gap-8 h-48 border-b border-[var(--vien)] px-2">
        {nhom.map((n) => (
          <div key={n.ten} className="flex-1 flex items-end justify-center gap-1.5 h-full">
            <Cot gt={n.a} max={max} mau="var(--chinh)" ten={`${ten1}: ${dinhDang(n.a, "tien")}`} />
            <Cot gt={n.b} max={max} mau="var(--tot)" ten={`${ten2}: ${dinhDang(n.b, "tien")}`} />
          </div>
        ))}
      </div>
      <div className="flex gap-8 px-2 mt-2">
        {nhom.map((n) => (
          <div key={n.ten} className="flex-1 text-center text-xs chu-phu">
            {n.ten}
          </div>
        ))}
      </div>
    </div>
  );
}

function Cot({ gt, max, mau, ten }: { gt: number; max: number; mau: string; ten: string }) {
  return (
    <div
      title={ten}
      className="w-8 rounded-t"
      style={{ height: `${Math.max(2, (gt / max) * 100)}%`, background: mau }}
    />
  );
}
