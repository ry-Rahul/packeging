"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

/**
 * Pins its content while the page scrolls vertically and slides the
 * `children` track horizontally instead. Used by Process and Industries.
 */
export default function HorizontalScroll({
  header,
  children,
  className = "",
  id,
}: {
  header: ReactNode;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [x, setX] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const scrollable = section.offsetHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(Math.max(-rect.top / scrollable, 0), 1) : 0;
        setX(-progress * distance);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [distance]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative ${className}`}
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-6 pt-24 md:pb-10 md:pt-28">
        <div className="container-x shrink-0">{header}</div>
        <div
          ref={trackRef}
          className="mt-6 flex min-h-0 max-h-[600px] w-max flex-1 gap-4 px-5 will-change-transform sm:gap-6 md:mt-10 md:gap-8 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
          style={{ transform: `translate3d(${x}px,0,0)` }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
