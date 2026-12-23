"use client";

import HorizontalScroll from "./HorizontalScroll";
import { process } from "@/lib/content";

// Simple line-art icons, one per step (swap for your own SVGs).
const icons = [
  // Concept: lightbulb over box
  <g key="c">
    <path d="M30 60l30-14 30 14-30 14-30-14z" />
    <path d="M30 60v34l30 14 30-14V60M60 74v34" />
    <path d="M60 14a12 12 0 00-7 22v6h14v-6a12 12 0 00-7-22zM55 46h10" />
  </g>,
  // Design: box with pencil
  <g key="d">
    <path d="M28 50l32-14 32 14-32 14-32-14z" />
    <path d="M28 50v40l32 14 32-14V50M60 64v40" />
    <path d="M78 20l10 10-24 24-12 2 2-12z" />
  </g>,
  // Development: open box with magnifier
  <g key="v">
    <path d="M36 48h48v58H36zM60 48v58" />
    <path d="M36 48l-10-10h24M84 48l10-10H70M50 30c2-10 20-12 26-6" />
    <circle cx="64" cy="70" r="10" />
    <path d="M71 77l8 12" />
  </g>,
  // Testing: box with check panel
  <g key="t">
    <path d="M34 42l26-12 26 12v52L60 106 34 94z" />
    <path d="M34 42l26 12 26-12M60 54v52" />
    <path d="M66 62l14-6v28l-14 6z" />
    <path d="M42 70l5 5 8-10" />
  </g>,
  // Brand experience: gift-style box with heart
  <g key="b">
    <path d="M30 50h60v56H30zM26 38h68v12H26zM60 38v68" />
    <path d="M60 38c-6-12-22-12-18-2 2 4 10 2 18 2zM60 38c6-12 22-12 18-2-2 4-10 2-18 2z" />
  </g>,
];

export default function Process() {
  return (
    <HorizontalScroll
      className="bg-[#fcf1f2]"
      header={<h2 className="section-title max-w-2xl tracking-tight">What Happens BEYOND PACKAGING?</h2>}
    >
      {process.map((p, idx) => (
            <article
              key={p.no}
              className="flex h-full w-[82vw] shrink-0 flex-col rounded-3xl bg-white p-6 shadow-sm sm:w-[420px] sm:p-8 lg:w-[520px] lg:p-10"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-3xl font-medium text-brand md:text-4xl">{p.no}</span>
                <h3 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">{p.title}</h3>
              </div>

              <div className="flex min-h-0 flex-1 items-center justify-center py-4">
                <svg
                  viewBox="0 0 120 120"
                  className="h-full max-h-44 w-auto min-h-0 text-brand"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  {icons[idx]}
                </svg>
              </div>

              <p className="text-base leading-relaxed text-ink/70 md:text-lg">{p.text}</p>
            </article>
          ))}
    </HorizontalScroll>
  );
}
