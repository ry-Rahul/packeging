import Image from "next/image";
import Link from "next/link";
import type { markets } from "@/lib/content";

export default function MarketDetails({ market }: { market: (typeof markets)[number] }) {
  return (
    <section className="container-x grid gap-8 py-16 md:grid-cols-2 md:items-center md:gap-14 md:py-24">
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl ring-1 ring-black/5">
        <Image
          src={market.image}
          alt={market.title}
          fill
          sizes="(min-width:1280px) 580px, (min-width:768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <h2 className="section-title">{market.product}</h2>
        <p className="mt-6 leading-relaxed text-ink/70 md:text-lg">{market.text}</p>
        <Link href="/#enquire" className="btn-primary mt-8">
          Enquire Now
        </Link>
      </div>
    </section>
  );
}
