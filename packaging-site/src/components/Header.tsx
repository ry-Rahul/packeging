"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav } from "@/lib/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // White from the start on the homepage, where the film begins below the header.
  const solid = usePathname() === "/" || scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/" aria-label="Home">
          <Logo light={!solid} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) =>
            "children" in item ? (
              <div key={item.label} className="group relative">
                <button
                  className={`flex items-center gap-1 py-7 text-sm font-medium ${
                    solid ? "text-ink" : "text-white"
                  } hover:text-brand`}
                >
                  {item.label}
                  <svg className="h-3 w-3 transition group-hover:rotate-180" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M2 4l4 4 4-4z" />
                  </svg>
                </button>
                <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 translate-y-2 rounded-lg bg-white py-2 opacity-0 shadow-xl ring-1 ring-black/5 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className="block px-5 py-2 text-sm text-ink/80 hover:bg-brand/5 hover:text-brand"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-medium ${solid ? "text-ink" : "text-white"} hover:text-brand`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#enquire" className="btn-primary hidden sm:inline-flex">
            Enquire Now
          </a>
          <button
            className={`lg:hidden ${solid ? "text-ink" : "text-white"}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t bg-white lg:hidden">
          {nav.map((item) =>
            "children" in item ? (
              <div key={item.label} className="border-b">
                <button
                  className="flex w-full items-center justify-between px-6 py-4 font-medium text-ink"
                  onClick={() => setOpenSub(openSub === item.label ? null : item.label)}
                >
                  {item.label}
                  <span className="text-brand">{openSub === item.label ? "−" : "+"}</span>
                </button>
                {openSub === item.label && (
                  <div className="bg-gray-50 pb-2">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-10 py-2 text-sm text-ink/70"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block border-b px-6 py-4 font-medium text-ink"
              >
                {item.label}
              </Link>
            )
          )}
          <div className="p-6">
            <a href="#enquire" onClick={() => setMobileOpen(false)} className="btn-primary w-full justify-center">
              Enquire Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
