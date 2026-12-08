import { notFound } from "next/navigation";
import { DANH_SACH_MAN, timMan } from "@/lib/man-hinh";
import { HienMan } from "@/components/hien-man";

export function generateStaticParams() {
  return DANH_SACH_MAN.map((m) => ({ goc: m.goc, man: m.slug }));
}

export default async function TrangMan({ params }: { params: Promise<{ goc: string; man: string }> }) {
  const { goc, man } = await params;
  const m = timMan(goc, man);
  if (!m) notFound();
  return <HienMan goc={m.goc} slug={m.slug} />;
}
