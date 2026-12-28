import Image from "next/image";
import Link from "next/link";
import { customization, productBenefits, products } from "@/lib/content";

export default function Products() {
  return (
    <section id="products" className="scroll-mt-20 bg-white py-16 md:py-24">
      <div className="container-x">
        <p className="eyebrow">What we manufacture</p>
        <h2 className="section-title max-w-3xl">Adhesive Systems Designed for Performance and Reliability</h2>

        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group block overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-lg"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width:1024px) 400px, (min-width:768px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-ink transition group-hover:text-brand">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{p.text}</p>
              </div>
            </Link>
          ))}
        </div>

        <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {productBenefits.map((b) => (
            <li key={b} className="border-l-4 border-brand pl-3 text-sm font-semibold text-ink">
              {b}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-ink/70">{customization}</p>
      </div>
    </section>
  );
}
