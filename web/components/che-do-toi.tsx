"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export const KHOA_GIAO_DIEN = "bdh-giao-dien";

// Chạy trước khi trang hiện để không bị nháy sáng khi đang ở chế độ tối.
export const SCRIPT_GIAO_DIEN = `(function(){try{var t=localStorage.getItem('${KHOA_GIAO_DIEN}');if(t==='toi'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`;

export function NutCheDoToi() {
  const [toi, setToi] = useState(false);

  useEffect(() => {
    setToi(document.documentElement.classList.contains("dark"));
  }, []);

  function doi() {
    const moi = !toi;
    document.documentElement.classList.toggle("dark", moi);
    localStorage.setItem(KHOA_GIAO_DIEN, moi ? "toi" : "sang");
    setToi(moi);
  }

  return (
    <button
      onClick={doi}
      className="nut-icon"
      title={toi ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối"}
      aria-label={toi ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối"}
    >
      {toi ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
