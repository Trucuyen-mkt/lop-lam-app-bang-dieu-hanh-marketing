"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BarChart3,
  Bell,
  BookOpen,
  ChevronDown,
  Home,
  LogOut,
  Menu,
  PanelLeftClose,
  X,
} from "lucide-react";
import { usePhien } from "./phien";
import { NutCheDoToi } from "./che-do-toi";
import { duongDan, TEN_NHOM, type NhomMan } from "@/lib/man-hinh";
import { manDuocXem, TEN_VAI_TRO } from "@/lib/quyen";

const THU_TU_NHOM: NhomMan[] = ["digital-ads", "content", "cong-viec", "he-thong"];

export function KhungApp({ children }: { children: React.ReactNode }) {
  const { nguoiDung, daNap, dangXuat } = usePhien();
  const router = useRouter();
  const pathname = usePathname();
  const [thuGon, setThuGon] = useState(false);
  const [moDiDong, setMoDiDong] = useState(false);
  const [nhomDong, setNhomDong] = useState<Set<NhomMan>>(new Set());

  useEffect(() => {
    if (daNap && !nguoiDung) router.replace("/dang-nhap");
  }, [daNap, nguoiDung, router]);

  useEffect(() => setMoDiDong(false), [pathname]);

  if (!daNap || !nguoiDung) {
    return <div className="min-h-screen flex items-center justify-center chu-phu">Đang tải…</div>;
  }

  const cacMan = manDuocXem(nguoiDung.vaiTro);
  const manHienTai = cacMan.find((m) => duongDan(m) === pathname);
  const tabCungNhom = manHienTai ? cacMan.filter((m) => m.nhom === manHienTai.nhom) : [];

  function doiNhom(n: NhomMan) {
    setNhomDong((cu) => {
      const moi = new Set(cu);
      if (moi.has(n)) moi.delete(n);
      else moi.add(n);
      return moi;
    });
  }

  const menu = (
    <nav className="flex flex-col h-full text-[var(--menu-chu)]">
      <div className="flex items-center justify-between px-4 h-14 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2 text-white font-semibold">
          <BarChart3 size={20} />
          {!thuGon && <span>Bảng điều hành</span>}
        </Link>
        <button
          className="hidden lg:inline-flex p-1 rounded hover:bg-white/10"
          onClick={() => setThuGon(!thuGon)}
          aria-label="Thu gọn menu"
          title="Thu gọn menu"
        >
          <PanelLeftClose size={18} className={thuGon ? "rotate-180" : ""} />
        </button>
        <button className="lg:hidden p-1" onClick={() => setMoDiDong(false)} aria-label="Đóng menu">
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-3 text-sm">
        <MucMenu href="/" icon={<Home size={18} />} ten="Trang chủ" dangChon={pathname === "/"} thuGon={thuGon} />
        {THU_TU_NHOM.map((nhom) => {
          const ds = cacMan.filter((m) => m.nhom === nhom);
          if (ds.length === 0) return null;
          const dong = nhomDong.has(nhom);
          return (
            <div key={nhom} className="mt-3">
              {thuGon && (
                <button
                  onClick={() => setThuGon(false)}
                  title={TEN_NHOM[nhom]}
                  className="mx-2 w-12 py-1.5 rounded-md text-[11px] font-semibold hover:bg-white/10 hover:text-white"
                >
                  {TEN_NHOM[nhom].split(" ").map((t) => t[0]).join("")}
                </button>
              )}
              {!thuGon && (
                <button
                  onClick={() => doiNhom(nhom)}
                  className="w-full flex items-center justify-between px-4 py-1 text-[11px] uppercase tracking-wider text-white/60 hover:text-white"
                >
                  {TEN_NHOM[nhom]}
                  <ChevronDown size={14} className={dong ? "-rotate-90" : ""} />
                </button>
              )}
              {!dong &&
                !thuGon &&
                ds.map((m) => (
                  <MucMenu
                    key={m.slug}
                    href={duongDan(m)}
                    ten={m.ten}
                    dangChon={pathname === duongDan(m)}
                    thuGon={false}
                    thut
                  />
                ))}
            </div>
          );
        })}
      </div>

      <div className="border-t border-white/10 p-3 text-sm">
        {!thuGon && (
          <div className="mb-2">
            <div className="text-white font-medium truncate">{nguoiDung.ten}</div>
            <div className="text-xs text-white/60">{TEN_VAI_TRO[nguoiDung.vaiTro]}</div>
          </div>
        )}
        <button
          onClick={() => {
            dangXuat();
            router.replace("/dang-nhap");
          }}
          className="flex items-center gap-2 text-xs hover:text-white"
        >
          <LogOut size={14} /> {!thuGon && "Đăng xuất"}
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen flex">
      {/* Menu trái — máy tính */}
      <aside
        className={`hidden lg:block shrink-0 bg-[var(--menu)] sticky top-0 h-screen transition-all ${
          thuGon ? "w-16" : "w-64"
        }`}
      >
        {menu}
      </aside>

      {/* Menu trái — điện thoại */}
      {moDiDong && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="w-64 bg-[var(--menu)]">{menu}</div>
          <button className="flex-1 bg-black/40" onClick={() => setMoDiDong(false)} aria-label="Đóng menu" />
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 flex items-center justify-between gap-3 px-4 border-b border-[var(--vien)] bg-[var(--the)] sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button className="lg:hidden nut-icon" onClick={() => setMoDiDong(true)} aria-label="Mở menu">
              <Menu size={18} />
            </button>
            <div className="text-sm truncate">
              {manHienTai ? (
                <>
                  <span className="chu-phu">{TEN_NHOM[manHienTai.nhom]} / </span>
                  <span className="font-medium">{manHienTai.ten}</span>
                </>
              ) : (
                <span className="font-medium">Tổng quan</span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/he-thong/so-luat" className="nut-icon" title="Sổ luật" aria-label="Sổ luật">
              <BookOpen size={18} />
            </Link>
            <button className="nut-icon" title="Thông báo" aria-label="Thông báo">
              <Bell size={18} />
            </button>
            <NutCheDoToi />
          </div>
        </header>

        {tabCungNhom.length > 1 && (
          <div className="border-b border-[var(--vien)] bg-[var(--the)] overflow-x-auto">
            <div className="flex gap-1 px-4 text-sm whitespace-nowrap">
              {tabCungNhom.map((m) => {
                const chon = duongDan(m) === pathname;
                return (
                  <Link
                    key={m.slug}
                    href={duongDan(m)}
                    className={`px-3 py-2.5 border-b-2 ${
                      chon
                        ? "border-[var(--chinh)] text-[var(--chinh)] font-medium"
                        : "border-transparent chu-phu hover:text-[var(--chu)]"
                    }`}
                  >
                    {m.ten}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}

function MucMenu({
  href,
  ten,
  icon,
  dangChon,
  thuGon,
  thut,
}: {
  href: string;
  ten: string;
  icon?: React.ReactNode;
  dangChon: boolean;
  thuGon: boolean;
  thut?: boolean;
}) {
  return (
    <Link
      href={href}
      title={ten}
      className={`flex items-center gap-2 mx-2 px-2 py-1.5 rounded-md ${thut ? "pl-4" : ""} ${
        dangChon ? "bg-white/15 text-white" : "hover:bg-white/10 hover:text-white"
      }`}
    >
      {icon}
      {!thuGon && <span className="truncate">{ten}</span>}
    </Link>
  );
}
