"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { brand } from "@/lib/content";

// Full-bleed slide backgrounds live in /public/profile/<key>.jpg
const slides = [
  { key: "starch-powder", title: "Modified Starches", fallback: "#78350f" },
  { key: "plant", title: "Our Plant", fallback: "#1f2937" },
  { key: "automation", title: "Automation", fallback: "#134e4a" },
];

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [i]); // restart timer when user picks a slide

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-white">
      {slides.map((s, idx) => (
        <div
          key={s.key}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: idx === i ? 1 : 0, background: s.fallback }}
          aria-hidden={idx !== i}
        >
          <Image
            src={`/profile/${s.key}.jpg`}
            alt={s.title}
            fill
            priority={idx === 0}
            sizes="100vw"
            className={`object-cover transition-transform duration-[6000ms] ease-out ${s.key === "automation" ? "object-[35%_50%]" : "object-right"} ${
              idx === i ? "scale-105" : "scale-100"
            }`}
          />
        </div>
      ))}
      {/* Darken the left side so the headline stays readable */}
      <div className="absolute inset-0 bg-black/65 md:bg-transparent md:bg-gradient-to-r md:from-black/80 md:via-black/55 md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="container-x relative pb-28 pt-28 md:py-32">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-brand-light">
            Bonding Experts
          </p>
          <h1 className="text-[2.6rem] font-extrabold uppercase leading-[1.05] sm:text-6xl md:text-7xl">
            {brand.tagline.split(" ")[0]}
            <br />
            <span className="text-brand-light">{brand.tagline.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className="mt-5 max-w-lg text-base text-white/85 md:mt-6 md:text-lg">
            High-performance modified starch adhesives for corrugated boxes, laminated boards, paper tubes and paper cups.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 md:mt-10 md:gap-4">
            <a href="#enquire" className="btn-primary">Enquire Now</a>
            <a href="#industries" className="btn-outline">Explore Markets</a>
          </div>
        </div>
      </div>

      {/* Slide label + controls */}
      <div className="container-x absolute inset-x-0 bottom-6 flex items-end justify-between gap-4 md:bottom-10">
        <div className="flex gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.key}
              onClick={() => setI(idx)}
              aria-label={`Show ${s.title}`}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-12 bg-brand" : "w-6 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
        <p key={i} className="animate-[fadeUp_.6s_ease-out] whitespace-nowrap text-right text-xs font-semibold uppercase tracking-[0.15em] text-white/80 sm:text-sm sm:tracking-[0.25em]">
          <span className="text-brand-light">0{i + 1}</span> / {slides[i].title}
        </p>
      </div>
    </section>
  );
}
