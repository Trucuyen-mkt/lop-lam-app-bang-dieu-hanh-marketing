import { KhungApp } from "@/components/khung-app";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <KhungApp>{children}</KhungApp>;
}
