import { clients } from "@/lib/content";

export default function ClientMarquee() {
  const row = [...clients, ...clients];
  return (
    <section id="clients" className="border-b bg-white py-10 md:py-14">
      <p className="mb-8 text-center text-sm font-semibold uppercase tracking-[0.25em] text-ink/50">
        Trusted by leading brands
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-10 md:gap-16">
          {row.map((name, idx) => (
            <span
              key={idx}
              className="whitespace-nowrap text-xl font-bold md:text-2xl text-ink/30 transition hover:text-brand"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
