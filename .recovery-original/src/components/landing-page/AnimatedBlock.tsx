"use client";

import MediaRotator from "./MediaRouter";

export default function AnimatedBlock() {
  return (
    <div className="hero-outro invisible pointer-events-none absolute inset-0 z-30 flex h-full w-full flex-col items-center justify-center gap-5 px-5 text-center opacity-0">
      <p className="hero-outro-line editorial-heading max-w-3xl text-3xl text-stone-800 dark:text-stone-200 sm:text-5xl lg:text-6xl">
        Plan with intention. Keep what you want to remember.
      </p>

      <p className="editorial-copy hero-outro-line flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-light text-stone-600/75 dark:text-stone-300/75 sm:text-base">
        A calendar with room for
        <span className="inline-block min-w-[10ch]">
          <MediaRotator />
        </span>
      </p>
    </div>
  );
}
