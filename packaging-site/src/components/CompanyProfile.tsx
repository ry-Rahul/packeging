import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { process, profile, stats } from "@/lib/content";

function Block({ title, tinted = false, aside, footer, children }: { title: string; tinted?: boolean; aside: ReactNode; footer?: ReactNode; children: ReactNode }) {
  return (
    <section className={`py-16 md:py-24 ${tinted ? "bg-paper" : "bg-white"}`}>
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">{title}</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-ink/70">{children}</div>
        </div>
        <div className="space-y-10">{aside}</div>
      </div>
      {footer}
    </section>
  );
}

const paragraphs = (items: string[]) => items.map((t) => <p key={t}>{t}</p>);

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-ink">{title}</h3>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/70 marker:text-brand">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </div>
  );
}

function Rows({ title, items }: { title: string; items: { label: string; value: string }[] }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-ink">{title}</h3>
      <dl className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
        {items.map((i) => (
          <div key={i.label} className="flex justify-between gap-6 py-3">
            <dt className="text-ink/70">{i.label}</dt>
            <dd className="text-right font-semibold text-ink">{i.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Figures({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-8">
      {items.map((i) => (
        <div key={i.label} className="flex flex-col-reverse justify-end border-l-4 border-brand pl-3 sm:pl-5">
          <dt className="mt-1 text-xs font-medium uppercase tracking-wide text-ink/60 sm:text-sm">{i.label}</dt>
          <dd className="text-3xl font-extrabold text-ink sm:text-4xl">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Gallery() {
  return (
    <div className="container-x mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
      {profile.gallery.map((g) => (
        <figure key={g.src}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white ring-1 ring-black/5">
            <Image
              src={g.src}
              alt={g.label}
              fill
              sizes="(min-width:768px) 400px, 50vw"
              className={g.src.includes("/bag-") ? "object-contain p-2" : "object-cover"}
            />
          </div>
          <figcaption className="mt-2 text-sm text-ink/70">{g.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function CompanyProfile() {
  const figures = stats.map((s) => ({
    label: s.label,
    value: `${s.value.toLocaleString("en-US", { useGrouping: s.grouped ?? false })}${s.suffix === "MT" ? " MT" : s.suffix}`,
  }));

  return (
    <>
      <Block title="Who We Are" aside={<Figures items={figures} />}>
        {paragraphs(profile.about)}
        <p className="font-semibold text-ink">“{profile.motto}”</p>
        <Link href="/#products" className="btn-primary">What We Manufacture</Link>
      </Block>

      <Block
        tinted
        title="Our Manufacturing Process"
        footer={<Gallery />}
        aside={
          <>
            <List title="Production Workflow" items={process.map((p) => p.title)} />
            <List title="Operational Priorities" items={profile.priorities} />
          </>
        }
      >
        {paragraphs(profile.manufacturing)}
      </Block>

      <Block
        title="Operational Excellence"
        aside={
          <>
            <Figures items={profile.performance} />
            <Rows title="Business Benefits" items={profile.benefits} />
          </>
        }
      >
        <p className="font-semibold text-ink">“{profile.excellenceQuote}”</p>
        {paragraphs(profile.excellence)}
      </Block>

      <Block
        tinted
        title="Industry Landscape"
        aside={
          <>
            <Rows title="Packaging Industry Insights" items={profile.indicators} />
            <List title="Key Industry Trends" items={profile.trends} />
          </>
        }
      >
        {paragraphs(profile.industry)}
      </Block>

      <Block title="Manufacturing the Future" aside={<List title="Our Focus" items={profile.futureFocus} />}>
        {paragraphs(profile.future)}
        <p className="font-semibold text-ink">“{profile.closing}”</p>
      </Block>
    </>
  );
}
