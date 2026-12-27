import Image from "next/image";
import { brand } from "@/lib/content";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2 font-bold tracking-tight">
      <Image src="/profile/logo.svg" alt="" width={500} height={366} className="h-11 w-auto" />
      <span className={`text-xl ${light ? "text-white" : "text-ink"}`}>{brand.name}</span>
    </span>
  );
}
