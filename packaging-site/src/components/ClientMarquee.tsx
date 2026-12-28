import Image from "next/image";
import { clients } from "@/lib/content";

export default function ClientMarquee() {
  return (
    <section id="clients" className="border-b bg-white py-10 md:pb-8 md:pt-5">
      <p className="mb-8 text-center md:mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-ink/50">
        Trusted by leading brands
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        {/* Two identical halves, each with its own trailing space, so the -50% loop has no jump. */}
        <div className="flex w-max animate-marquee [animation-duration:30s] min-[1681px]:[animation-duration:40s]">
          {[0, 1].map((half) => (
            <ul key={half} aria-hidden={half === 1} className="flex shrink-0 items-center">
              {clients.map(({ name, src, width, height }) => (
                <li key={src} className="mr-10 shrink-0">
                  {/* eager: lazy images would pop in as they slide into the clipped row */}
                  <Image
                    src={src}
                    alt={half === 0 ? name : ""}
                    width={width}
                    height={height}
                    loading="eager"
                    className="h-[calc(var(--logo-h)*0.4)] w-auto max-w-none min-[1681px]:h-(--logo-h)"
                    style={{ "--logo-h": `${height}px` } as React.CSSProperties}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
