"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { NguoiDung } from "@/lib/quyen";

const KHOA = "bdh-phien";

type Phien = {
  nguoiDung: NguoiDung | null;
  daNap: boolean;
  dangNhap: (n: NguoiDung) => void;
  dangXuat: () => void;
};

const PhienContext = createContext<Phien | null>(null);

export function PhienProvider({ children }: { children: React.ReactNode }) {
  const [nguoiDung, setNguoiDung] = useState<NguoiDung | null>(null);
  const [daNap, setDaNap] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KHOA);
      if (raw) setNguoiDung(JSON.parse(raw));
    } catch {
      localStorage.removeItem(KHOA);
    }
    setDaNap(true);
  }, []);

  const dangNhap = useCallback((n: NguoiDung) => {
    localStorage.setItem(KHOA, JSON.stringify(n));
    setNguoiDung(n);
  }, []);

  const dangXuat = useCallback(() => {
    localStorage.removeItem(KHOA);
    setNguoiDung(null);
  }, []);

  return (
    <PhienContext.Provider value={{ nguoiDung, daNap, dangNhap, dangXuat }}>
      {children}
    </PhienContext.Provider>
  );
}

export function usePhien() {
  const ctx = useContext(PhienContext);
  if (!ctx) throw new Error("usePhien phải nằm trong PhienProvider");
  return ctx;
}
