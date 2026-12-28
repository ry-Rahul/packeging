import Image from "next/image";
import Link from "next/link";

type Props = { image: string; alt: string; heading: string; text: string };

/** Photo, description and enquiry button, used by the market and product pages. */
export default function ImageDetails({ image, alt, heading, text }: Props) {
  return (
    <section className="container-x grid gap-8 py-16 md:grid-cols-2 md:items-center md:gap-14 md:py-24">
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl ring-1 ring-black/5">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width:1280px) 580px, (min-width:768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <h2 className="section-title">{heading}</h2>
        <p className="mt-6 leading-relaxed text-ink/70 md:text-lg">{text}</p>
        <Link href="/#enquire" className="btn-primary mt-8">
          Enquire Now
        </Link>
      </div>
    </section>
  );
}
