import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CompanyProfile from "@/components/CompanyProfile";
import ContactDetails from "@/components/ContactDetails";
import ImageDetails from "@/components/ImageDetails";
import { footerLinks, markets, products } from "@/lib/content";

// Every inner page linked from the nav/footer, plus one page per product card. Pages without content show a placeholder.
// Replace with real routes (e.g. src/app/careers/page.tsx) as you build them.
const pages = [
  ...Object.values(footerLinks).flat(),
  ...products.map((p) => ({ label: p.short, href: `/products/${p.slug}` })),
];

export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.href.split("/").filter(Boolean) }));
}

type Params = PageProps<"/[...slug]">["params"];

async function getPage(params: Params) {
  const { slug } = await params;
  const page = pages.find((p) => p.href === "/" + slug.join("/"));
  if (!page) notFound();
  return page;
}

function Heading({ label }: { label: string }) {
  return (
    <>
      <p className="text-sm text-white/60">
        <Link href="/" className="hover:text-brand-light">Home</Link> / {label}
      </p>
      <h1 className="mt-4 text-4xl font-extrabold md:text-6xl">{label || "\u00a0"}</h1>
    </>
  );
}

async function PageHeading({ params }: { params: Params }) {
  const page = await getPage(params);
  return <Heading label={page.label} />;
}

async function PageBody({ params }: { params: Params }) {
  const page = await getPage(params);
  if (page.href === "/who-we-are") return <CompanyProfile />;
  if (page.href === "/contact") return <ContactDetails />;
  const market = markets.find((m) => page.href === `/markets/${m.slug}`);
  if (market) return <ImageDetails image={market.image} alt={market.title} heading={market.product} text={market.text} />;
  const product = products.find((p) => page.href === `/products/${p.slug}`);
  if (product) return <ImageDetails image={product.image} alt={product.title} heading={product.title} text={product.text} />;
  return (
    <section className="container-x py-16 text-ink/60 md:py-24">
      <p>Content for “{page.label}” goes here.</p>
    </section>
  );
}

// `params` is only read inside Suspense, so the banner is shared by every link and navigation is instant.
export default function InnerPage({ params }: PageProps<"/[...slug]">) {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-14 pt-32 text-white md:pb-20 md:pt-40">
        <Image src="/profile/automation.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" />
        <div className="container-x relative">
          <Suspense fallback={<Heading label="" />}>
            <PageHeading params={params} />
          </Suspense>
        </div>
      </section>
      <Suspense fallback={<div className="min-h-screen" />}>
        <PageBody params={params} />
      </Suspense>
    </>
  );
}
