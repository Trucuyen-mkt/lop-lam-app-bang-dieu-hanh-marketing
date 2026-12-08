"use client";

import Link from "next/link";
import { usePhien } from "@/components/phien";
import { duongDan, TEN_NHOM, type NhomMan } from "@/lib/man-hinh";
import { manDuocXem, TEN_VAI_TRO } from "@/lib/quyen";

const THU_TU: NhomMan[] = ["digital-ads", "content", "cong-viec", "he-thong"];

export default function TrangChu() {
  const { nguoiDung } = usePhien();
  if (!nguoiDung) return null;
  const cacMan = manDuocXem(nguoiDung.vaiTro);

  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl font-semibold">Xin chào, {nguoiDung.ten}</h1>
      <p className="chu-phu text-sm mt-1">
        Vai trò <b>{TEN_VAI_TRO[nguoiDung.vaiTro]}</b> · các màn bạn được mở nằm dưới đây và ở menu bên trái.
        Cần thêm màn nào thì báo người quản trị.
      </p>

      <div className="grid gap-4 mt-6 md:grid-cols-2 xl:grid-cols-4">
        {THU_TU.map((nhom) => {
          const ds = cacMan.filter((m) => m.nhom === nhom);
          if (ds.length === 0) return null;
          return (
            <section key={nhom} className="the p-4">
              <h2 className="font-semibold mb-3">{TEN_NHOM[nhom]}</h2>
              <ul className="space-y-2 text-sm">
                {ds.map((m) => (
                  <li key={m.slug}>
                    <Link href={duongDan(m)} className="text-[var(--chinh)] hover:underline">
                      {m.ten} →
                    </Link>
                    {m.daLam && (
                      <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-[var(--chinh-nhat)] text-[var(--chinh)]">
                        có số mẫu
                      </span>
                    )}
                    <p className="chu-phu text-xs mt-0.5">{m.moTa}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
