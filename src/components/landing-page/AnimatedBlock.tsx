"use client";

import MediaRotator from "./MediaRouter";

export default function AnimatedBlock() {
  return (
    <>
      <div className="hero-story-video pointer-events-none absolute left-[29%] top-[77%] z-40 h-[22%] w-[42%] overflow-hidden rounded-3xl border border-white/35 bg-stone-950 shadow-[0_24px_80px_-18px_rgba(0,0,0,0.65)] ring-1 ring-black/10 opacity-0 lg:left-[38%] lg:w-[24%]">
        <div className="hero-story-video-depth absolute inset-0">
          <video
            src="/mannifestoo.mp4"
            className="h-full w-full object-cover"
            muted
            autoPlay
            loop
            playsInline
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="hero-outro pointer-events-none invisible absolute inset-0 z-50 flex h-full w-full flex-col items-center justify-center gap-5 px-5 text-center opacity-0">
        <p className="hero-outro-title editorial-heading max-w-3xl text-3xl text-stone-800 dark:text-stone-200 sm:text-5xl lg:text-6xl">
          Plan with intention. Keep what you want to remember.
        </p>

        <p className="hero-outro-support editorial-copy flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-light text-stone-600/75 dark:text-stone-300/75 sm:text-base">
          <span className="hero-outro-support-copy">A calendar with room for</span>
          <span className="hero-outro-media-pill inline-block min-w-[10ch]">
            <MediaRotator />
          </span>
        </p>
      </div>
    </>
  );
}
