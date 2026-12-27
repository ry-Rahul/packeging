"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { features, stats } from "@/lib/content";

function Counter({ value, grouped = false }: { value: number; grouped?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const p = Math.min((t - start) / dur, 1);
          setN(value * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return <span ref={ref}>{Math.round(n).toLocaleString("en-US", { useGrouping: grouped })}</span>;
}

const icons = [
  <path key="q" d="M12 2l3 6 6 .9-4.5 4.4 1 6.7L12 17l-5.5 3 1-6.7L3 8.9 9 8z" />,
  <path key="t" d="M4 4h16v16H4zM4 10h16M10 4v16" />,
  <path key="l" d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z" />,
];

export default function Stats() {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-ink shadow-xl">
          <Image
            src="/profile/plant.jpg"
            alt="Stainless steel machinery at our plant"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
          <span className="absolute bottom-6 left-6 rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-ink">
            Our manufacturing facility
          </span>
        </div>

        <div>
          <p className="eyebrow">At a glance</p>
          <h2 className="section-title">The Scale Behind The Bonding</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-10 sm:gap-x-8 sm:gap-y-10">
            {stats.map((s) => (
              <div key={s.label} className="border-l-4 border-brand pl-3 sm:pl-5">
                <div className="text-3xl font-extrabold text-ink sm:text-4xl md:text-5xl">
                  <Counter value={s.value} grouped={s.grouped} />
                  <span className="ml-1 text-base text-brand sm:text-2xl">{s.suffix}</span>
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wide text-ink/60 sm:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container-x mt-14 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-6">
        {features.map((f, idx) => (
          <div key={f.title} className="flex gap-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                {icons[idx]}
              </svg>
            </span>
            <div>
              <h3 className="font-bold text-ink">{f.title}</h3>
              <p className="mt-1 text-sm text-ink/60">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
