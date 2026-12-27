import Image from "next/image";
import Link from "next/link";
import HorizontalScroll from "./HorizontalScroll";
import { markets } from "@/lib/content";

export default function Industries() {
  return (
    <HorizontalScroll
      id="industries"
      className="bg-white"
      header={
        <div className="grid gap-3 sm:gap-6 lg:grid-cols-2 lg:items-start">
          <h2 className="section-title tracking-tight">Built for Every Industry</h2>
          <p className="text-sm leading-relaxed text-ink/70 sm:text-base md:text-lg">
            Every industry asks something different of its packaging: shelf life, compliance, safe transit,
            a great unboxing. From luxury goods to FMCG, we design around what your product needs to do.
          </p>
        </div>
      }
    >
      {markets.map((m) => (
        <Link
          key={m.slug}
          href={`/markets/${m.slug}`}
          className={`group relative block h-full w-[78vw] shrink-0 overflow-hidden rounded-3xl bg-gradient-to-br ${m.hue} sm:w-[360px] lg:w-[430px]`}
        >
          <Image
            src={m.image}
            alt={m.title}
            fill
            sizes="(min-width:1024px) 430px, (min-width:640px) 360px, 75vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          {/* Gradient keeps text readable over the photo (taller on phones, where the blurb is always shown) */}
          <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-black/80 via-black/60 to-transparent lg:h-64 lg:via-black/50" />

          {/* Red panel revealed on hover/focus */}
          <div className="absolute inset-0 hidden bg-brand opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block" />

          <div className="relative p-6 sm:p-8 lg:p-10">
            <h3 className="text-2xl font-bold tracking-tight text-white drop-shadow sm:text-3xl md:text-4xl">{m.title}</h3>
            <div className="mt-4 transition duration-500 lg:mt-6 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
              <p className="mb-2 font-semibold text-white">{m.product}</p>
              <p className="text-base leading-relaxed text-white sm:text-lg">{m.blurb}</p>
              <span className="mt-5 grid h-11 w-11 place-items-center rounded-full bg-white text-brand lg:mt-8 lg:h-14 lg:w-14">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </div>
        </Link>
      ))}
    </HorizontalScroll>
  );
}
