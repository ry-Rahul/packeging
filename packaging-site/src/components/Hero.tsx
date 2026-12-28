"use client";

import { useLayoutEffect, useRef } from "react";
import { brand, heroVideo } from "@/lib/content";

/** Full-width film under the white header. It carries its own text and logo, so nothing is placed over it. */
export default function Hero() {
  const ref = useRef<HTMLVideoElement>(null);

  // Started here rather than with `autoPlay`, so it respects reduced motion and stops when another page is shown
  // (Next.js keeps the homepage in the document, hidden).
  useLayoutEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true; // browsers only allow automatic playback without sound
    video.play().catch(() => {}); // blocked (e.g. phone in low power mode): the poster stays
    return () => video.pause();
  }, []);

  return (
    <section className="bg-white pt-20">
      <h1 className="sr-only">
        {brand.name}: {brand.tagline}
      </h1>
      {/* Phones show the whole 16:9 film. Larger screens take the window height minus the header (5rem) and the client
          logo strip, so both fit on the first screen. More is cropped from the film's top than its bottom:
          that drops its small corner labels but keeps the big words and contact details. */}
      <video ref={ref} className="block aspect-video w-full bg-paper object-cover object-[50%_57%] md:aspect-auto md:h-[calc(100svh-5rem-6.5rem)] md:max-h-[56.25vw] md:min-h-[33vw] min-[105.0625rem]:h-[calc(100svh-5rem-10.25rem)]" poster={heroVideo.poster} muted loop playsInline preload="auto" aria-hidden="true">
        <source src={heroVideo.mobile} media="(max-width: 640px)" />
        <source src={heroVideo.desktop} />
      </video>
    </section>
  );
}
