"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { BarChart3, LogIn } from "lucide-react";
import { usePhien } from "@/components/phien";
import { TAI_KHOAN_MAU, TEN_VAI_TRO } from "@/lib/quyen";
import { NutCheDoToi } from "@/components/che-do-toi";

export default function TrangDangNhap() {
  const { nguoiDung, daNap, dangNhap } = usePhien();
  const router = useRouter();

  useEffect(() => {
    if (daNap && nguoiDung) router.replace("/");
  }, [daNap, nguoiDung, router]);

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="absolute top-4 right-4">
        <NutCheDoToi />
      </div>
      <div className="the w-full max-w-md p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--chinh)] text-white dark:text-[#0b1020]">
            <BarChart3 size={22} />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Bảng điều hành Marketing</h1>
            <p className="text-sm chu-phu">Đăng nhập để tiếp tục</p>
          </div>
        </div>

        <p className="text-sm mb-3">
          Bản thử: chọn một tài khoản mẫu. Mỗi vai trò thấy các màn khác nhau.
        </p>
        <div className="flex flex-col gap-2">
          {TAI_KHOAN_MAU.map((tk) => (
            <button
              key={tk.ma}
              onClick={() => {
                dangNhap(tk);
                router.replace("/");
              }}
              className="nut justify-between py-3"
            >
              <span className="text-left">
                <span className="block font-medium">{tk.ten}</span>
                <span className="block text-xs chu-phu">{TEN_VAI_TRO[tk.vaiTro]}</span>
              </span>
              <LogIn size={18} />
            </button>
          ))}
        </div>
        <p className="text-xs chu-phu mt-6">
          Đăng nhập bằng email và mật khẩu thật sẽ có khi nối Supabase (bước sau trong lộ trình).
        </p>
      </div>
    </main>
  );
}
