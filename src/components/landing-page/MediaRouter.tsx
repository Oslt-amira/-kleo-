"use client";

import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";

export default function MediaRotator() {
  const [currentWord, setCurrentWord] = useState("images");
  const words = ["images", "notes", "audio", "sketches", "memories"];
  const containerRef = useRef<HTMLSpanElement>(null);
  const wordIndexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          wordIndexRef.current = (wordIndexRef.current + 1) % words.length;
          setCurrentWord(words[wordIndexRef.current]);

          gsap.to(containerRef.current, {
            opacity: 1,
            duration: 0.3,
          });
        },
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="mx-2 inline-flex min-w-[8ch] items-center justify-center rounded-full border border-stone-800/80 bg-stone-900 px-4 py-1 text-center text-[0.68rem] font-medium text-stone-50 shadow-sm dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900">
      <span ref={containerRef} className="mx-1 text-current">
        {currentWord}
      </span>
    </span>
  );
}
