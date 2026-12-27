"use client";

import Image from "next/image";
import { useState } from "react";
import { brand, productInterests } from "@/lib/content";

export default function Enquiry() {
  const [selected, setSelected] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const toggle = (v: string) =>
    setSelected((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));

  return (
    <section id="enquire" className="relative overflow-hidden bg-brand py-16 text-white md:py-24">
      <Image src="/profile/connect.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-brand/85 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand/90 via-brand/60 to-brand/30" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-black/10" />

      <div className="container-x relative grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2 className="text-3xl font-extrabold uppercase sm:text-4xl md:text-6xl">{brand.tagline}</h2>
          <p className="mt-6 max-w-md text-white/80">
            Tell us about your production and we&apos;ll get back with the right adhesive solution.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-2xl bg-white p-5 text-ink shadow-2xl sm:p-8"
        >
          <h3 className="text-2xl font-bold">Get in Touch</h3>
          <p className="mt-4 text-sm font-semibold text-ink/70">Want to know about:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {productInterests.map((p) => (
              <button
                type="button"
                key={p}
                onClick={() => toggle(p)}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  selected.includes(p)
                    ? "border-brand bg-brand text-white"
                    : "border-ink/20 text-ink/70 hover:border-brand hover:text-brand"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <input required placeholder="Full name" className="input" />
            <input required type="email" placeholder="Email" className="input" />
            <input placeholder="Phone" className="input" />
            <input placeholder="Company" className="input" />
            <textarea placeholder="Message" rows={3} className="input sm:col-span-2" />
          </div>

          <button type="submit" className="btn-primary mt-6 w-full justify-center">
            {sent ? "Thank you! We'll be in touch." : "Submit Enquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}
