import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { footerLinks } from "@/lib/content";

// Placeholder for every inner page linked from the nav/footer.
// Replace with real routes (e.g. src/app/careers/page.tsx) as you build them.
const pages = Object.values(footerLinks).flat();

export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.href.split("/").filter(Boolean) }));
}

export default async function InnerPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const page = pages.find((p) => p.href === "/" + slug.join("/"));
  if (!page) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-14 pt-32 text-white md:pb-20 md:pt-40">
        <Image src="/images/page-banner.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" />
        <div className="container-x relative">
          <p className="text-sm text-white/60">
            <Link href="/" className="hover:text-brand-light">Home</Link> / {page.label}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold md:text-6xl">{page.label}</h1>
        </div>
      </section>
      <section className="container-x py-16 text-ink/60 md:py-24">
        <p>Content for “{page.label}” goes here.</p>
      </section>
    </>
  );
}
