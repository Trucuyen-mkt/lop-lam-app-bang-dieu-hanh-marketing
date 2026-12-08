"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Columns3, Download, Filter, X } from "lucide-react";

export type Cot<T> = {
  khoa: string;
  ten: string;
  lay: (dong: T) => string | number | null;
  kieu?: "so" | "tien" | "phan-tram" | "chu";
  // Hiện ô theo cách riêng (màu, nhãn…). Không có thì in giá trị đã định dạng.
  hien?: (dong: T) => React.ReactNode;
  anMacDinh?: boolean;
  // Cộng ở dòng tổng (chỉ cho cột số)
  congTong?: boolean;
};

const fmtSo = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });

export function dinhDang(v: string | number | null, kieu: Cot<unknown>["kieu"] = "chu") {
  if (v === null || v === undefined || v === "") return "—";
  if (typeof v === "number") {
    if (!Number.isFinite(v)) return "—";
    if (kieu === "phan-tram") return `${fmtSo.format(v * 100)}%`;
    if (kieu === "tien") return fmtSo.format(Math.round(v));
    return fmtSo.format(v);
  }
  return String(v);
}

function soSanh(a: string | number | null, b: string | number | null) {
  if (a === null || a === undefined) return 1;
  if (b === null || b === undefined) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), "vi");
}

// Bảng kiểu Excel: ẩn/hiện cột, sắp xếp, lọc theo cột, phân trang, xuất CSV.
export function BangDuLieu<T>({
  cot,
  duLieu,
  tenTep = "bang",
  sapXepMacDinh,
}: {
  cot: Cot<T>[];
  duLieu: T[];
  tenTep?: string;
  sapXepMacDinh?: { khoa: string; giam: boolean };
}) {
  const [an, setAn] = useState<Set<string>>(() => new Set(cot.filter((c) => c.anMacDinh).map((c) => c.khoa)));
  const [sapXep, setSapXep] = useState(sapXepMacDinh ?? null);
  const [loc, setLoc] = useState<Record<string, string>>({});
  const [moLoc, setMoLoc] = useState(false);
  const [moCot, setMoCot] = useState(false);
  const [coTrang, setCoTrang] = useState(50);
  const [trang, setTrang] = useState(1);

  const cotHien = cot.filter((c) => !an.has(c.khoa));

  const daLoc = useMemo(() => {
    const dieuKien = Object.entries(loc).filter(([, v]) => v.trim() !== "");
    let ds = duLieu;
    if (dieuKien.length) {
      ds = ds.filter((d) =>
        dieuKien.every(([khoa, v]) => {
          const c = cot.find((x) => x.khoa === khoa);
          if (!c) return true;
          const gt = c.lay(d);
          const tim = v.trim().toLowerCase();
          // Cột số: cho gõ ">1000", "<2", "=5"
          if (typeof gt === "number") {
            const m = tim.match(/^([<>]=?|=)\s*(-?[\d.,]+)$/);
            if (m) {
              const n = Number(m[2].replace(/\./g, "").replace(",", "."));
              if (m[1] === ">") return gt > n;
              if (m[1] === ">=") return gt >= n;
              if (m[1] === "<") return gt < n;
              if (m[1] === "<=") return gt <= n;
              return gt === n;
            }
          }
          return dinhDang(gt, c.kieu).toLowerCase().includes(tim);
        }),
      );
    }
    if (sapXep) {
      const c = cot.find((x) => x.khoa === sapXep.khoa);
      if (c) {
        ds = [...ds].sort((a, b) => {
          const r = soSanh(c.lay(a), c.lay(b));
          return sapXep.giam ? -r : r;
        });
      }
    }
    return ds;
  }, [duLieu, loc, sapXep, cot]);

  const soTrang = Math.max(1, Math.ceil(daLoc.length / coTrang));
  const trangHien = Math.min(trang, soTrang);
  const dongTrang = daLoc.slice((trangHien - 1) * coTrang, trangHien * coTrang);
  const coDongTong = cotHien.some((c) => c.congTong);

  function bamTieuDe(khoa: string) {
    setSapXep((cu) => (cu?.khoa === khoa ? { khoa, giam: !cu.giam } : { khoa, giam: true }));
  }

  function xuatCsv() {
    const dongDau = cotHien.map((c) => c.ten);
    const dong = daLoc.map((d) =>
      cotHien.map((c) => {
        const v = c.lay(d);
        return typeof v === "number" ? String(v) : (v ?? "");
      }),
    );
    const csv = [dongDau, ...dong]
      .map((r) => r.map((o) => `"${String(o).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    // ﻿ để Excel đọc đúng tiếng Việt
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tenTep}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const soLoc = Object.values(loc).filter((v) => v.trim()).length;

  return (
    <div className="the overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 p-3 border-b border-[var(--vien)]">
        <div className="relative">
          <button className="nut" onClick={() => setMoCot(!moCot)}>
            <Columns3 size={15} /> Tùy chỉnh cột
          </button>
          {moCot && (
            <div className="absolute z-20 mt-1 the p-2 w-64 max-h-80 overflow-auto shadow-lg">
              {cot.map((c) => (
                <label key={c.khoa} className="flex items-center gap-2 text-sm px-2 py-1 rounded hover:bg-[var(--chinh-nhat)]">
                  <input
                    type="checkbox"
                    checked={!an.has(c.khoa)}
                    onChange={() =>
                      setAn((cu) => {
                        const moi = new Set(cu);
                        if (moi.has(c.khoa)) moi.delete(c.khoa);
                        else moi.add(c.khoa);
                        return moi;
                      })
                    }
                  />
                  {c.ten}
                </label>
              ))}
            </div>
          )}
        </div>
        <button className={`nut ${moLoc ? "border-[var(--chinh)]" : ""}`} onClick={() => setMoLoc(!moLoc)}>
          <Filter size={15} /> Lọc theo cột{soLoc > 0 && ` (${soLoc})`}
        </button>
        {soLoc > 0 && (
          <button className="nut" onClick={() => setLoc({})}>
            <X size={15} /> Xoá lọc
          </button>
        )}
        <button className="nut" onClick={xuatCsv}>
          <Download size={15} /> Xuất bảng
        </button>
        <span className="text-xs chu-phu ml-auto">
          {sapXep && `sắp theo ${cot.find((c) => c.khoa === sapXep.khoa)?.ten} ${sapXep.giam ? "↓" : "↑"} · `}
          {daLoc.length} dòng
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[var(--nen)]">
            <tr>
              {cotHien.map((c) => (
                <th
                  key={c.khoa}
                  onClick={() => bamTieuDe(c.khoa)}
                  className={`px-3 py-2 font-medium text-xs uppercase tracking-wide chu-phu cursor-pointer select-none whitespace-nowrap ${
                    c.kieu && c.kieu !== "chu" ? "text-right" : "text-left"
                  }`}
                >
                  {c.ten}
                  {sapXep?.khoa === c.khoa &&
                    (sapXep.giam ? <ArrowDown size={12} className="inline ml-1" /> : <ArrowUp size={12} className="inline ml-1" />)}
                </th>
              ))}
            </tr>
            {moLoc && (
              <tr>
                {cotHien.map((c) => (
                  <th key={c.khoa} className="px-2 pb-2">
                    <input
                      className="o-nhap w-full min-w-20 text-xs font-normal"
                      placeholder={c.kieu && c.kieu !== "chu" ? "vd >1000" : "tìm…"}
                      value={loc[c.khoa] ?? ""}
                      onChange={(e) => {
                        setLoc({ ...loc, [c.khoa]: e.target.value });
                        setTrang(1);
                      }}
                    />
                  </th>
                ))}
              </tr>
            )}
          </thead>
          <tbody>
            {dongTrang.map((d, i) => (
              <tr key={i} className="border-t border-[var(--vien)] hover:bg-[var(--chinh-nhat)]/50">
                {cotHien.map((c) => (
                  <td
                    key={c.khoa}
                    className={`px-3 py-2 whitespace-nowrap ${c.kieu && c.kieu !== "chu" ? "text-right tabular-nums" : ""}`}
                  >
                    {c.hien ? c.hien(d) : dinhDang(c.lay(d), c.kieu)}
                  </td>
                ))}
              </tr>
            ))}
            {dongTrang.length === 0 && (
              <tr>
                <td colSpan={cotHien.length} className="px-3 py-8 text-center chu-phu">
                  Không có dòng nào khớp bộ lọc.
                </td>
              </tr>
            )}
          </tbody>
          {coDongTong && daLoc.length > 0 && (
            <tfoot>
              <tr className="border-t-2 border-[var(--vien)] font-semibold">
                {cotHien.map((c, i) => {
                  if (i === 0) return <td key={c.khoa} className="px-3 py-2">TỔNG · {daLoc.length} dòng</td>;
                  if (!c.congTong) return <td key={c.khoa} />;
                  const tong = daLoc.reduce((s, d) => s + (Number(c.lay(d)) || 0), 0);
                  return (
                    <td key={c.khoa} className="px-3 py-2 text-right tabular-nums">
                      {dinhDang(tong, c.kieu)}
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      <div className="flex flex-wrap items-center gap-3 p-3 border-t border-[var(--vien)] text-xs chu-phu">
        <span>
          Hiện {daLoc.length === 0 ? 0 : (trangHien - 1) * coTrang + 1}–{Math.min(trangHien * coTrang, daLoc.length)} / {daLoc.length} dòng
        </span>
        <span className="ml-auto">Mỗi trang</span>
        <select
          className="o-nhap text-xs"
          value={coTrang}
          onChange={(e) => {
            setCoTrang(Number(e.target.value));
            setTrang(1);
          }}
        >
          {[50, 100, 200].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
        <span>
          Trang {trangHien}/{soTrang}
        </span>
        <button className="nut px-2 py-1" disabled={trangHien <= 1} onClick={() => setTrang(trangHien - 1)} aria-label="Trang trước">
          ‹
        </button>
        <button className="nut px-2 py-1" disabled={trangHien >= soTrang} onClick={() => setTrang(trangHien + 1)} aria-label="Trang sau">
          ›
        </button>
      </div>
    </div>
  );
}
