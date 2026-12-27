import Link from "next/link";
import Logo from "./Logo";
import { brand, contact, footerLinks } from "@/lib/content";

const socials = [
  { label: "Facebook", d: "M14 8h3V4h-3a4 4 0 00-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z" },
  { label: "Instagram", d: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5h.01" },
  { label: "LinkedIn", d: "M4 9h4v12H4zM6 3a2 2 0 110 4 2 2 0 010-4zM10 9h4v2c.6-1.2 2-2.2 4-2.2 3 0 4 2 4 5V21h-4v-6c0-1.5-.5-2.5-2-2.5s-2 1-2 2.5v6h-4z" },
  { label: "YouTube", d: "M22 8s-.2-1.6-.9-2.3c-.8-.9-1.8-.9-2.2-1C15.8 4.5 12 4.5 12 4.5s-3.8 0-6.9.2c-.4.1-1.4.1-2.2 1C2.2 6.4 2 8 2 8s-.2 1.9-.2 3.8v1.7c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.8.9 1.9.8 2.4.9 1.7.2 7.1.2 7.1.2s3.8 0 6.9-.2c.4-.1 1.4-.1 2.2-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.7C22.2 9.9 22 8 22 8zM10 15V9l5 3-5 3z" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:gap-12 md:py-20 lg:grid-cols-5">
        <div className="col-span-2">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            High-performance, reliable, and application-focused modified starch adhesives for modern
            packaging industries.
          </p>
          <address className="mt-4 max-w-sm space-y-1 text-sm not-italic leading-relaxed">
            <p>{contact.address}</p>
            {contact.phones.map((p) => (
              <p key={p}>
                <a href={`tel:${p.replace(/\s/g, "")}`} className="transition hover:text-brand-light">{p}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${contact.email}`} className="transition hover:text-brand-light">{contact.email}</a>
            </p>
          </address>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">{heading}</h4>
            <ul className="space-y-2.5 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-brand-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-center text-xs md:flex-row">
          <span>© 2026 {brand.name}. All rights reserved.</span>
          <span>Made with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
