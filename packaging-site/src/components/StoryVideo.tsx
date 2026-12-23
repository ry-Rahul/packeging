"use client";

import Image from "next/image";
import { useState } from "react";

// Put your film at /public/story.mp4 (or swap the <video> for a YouTube iframe).
export default function StoryVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="bg-ink py-16 text-white md:py-24">
      <div className="container-x text-center">
        <p className="eyebrow">Watch</p>
        <h2 className="section-title text-white">Our Story in Motion</h2>

        <div className="relative mx-auto mt-8 md:mt-12 aspect-video max-w-5xl overflow-hidden rounded-xl md:rounded-2xl bg-gradient-to-br from-brand-dark via-ink to-black shadow-2xl">
          {playing ? (
            <video className="h-full w-full" src="/story.mp4" poster="/images/story-poster.jpg" controls autoPlay />
          ) : (
            <>
            <Image
              src="/images/story-poster.jpg"
              alt="Printing press running packaging sheets"
              fill
              sizes="(min-width:1024px) 64rem, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/35" />
            <button
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 grid place-items-center"
              aria-label="Play video"
            >
              <span className="relative grid h-16 w-16 place-items-center rounded-full bg-brand md:h-24 md:w-24 transition group-hover:scale-110">
                <span className="absolute inset-0 animate-ping rounded-full bg-brand/50" />
                <svg viewBox="0 0 24 24" className="relative ml-1 h-7 w-7 md:h-10 md:w-10" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
