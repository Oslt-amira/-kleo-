"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";
import { Search } from "lucide-react";
import { motion } from "motion/react";
gsap.registerPlugin(ScrollTrigger);

const images = [
  "/search/graphic1.jpg",
  "/search/graphic2.jpg",
  "/search/graphic3.jpg",
  "/search/graphic4.jpg",
  "/search/graphic5.jpg",
];

export default function MemorySearchSection() {
  const sectionRef = useRef(null);
  const searchBarRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const phrase = " March Graphic designs";
  const [displayedText, setDisplayedText] = useState("");
  const indexRef = useRef(0);
  const typingDirection = useRef<1 | -1>(1);
  const isAnimating = useRef(false);

  // Typing + animation sync
  useEffect(() => {
    const interval = setInterval(async () => {
      if (isAnimating.current) return;

      const currentIndex = indexRef.current;

      setDisplayedText(phrase.slice(0, currentIndex));

      if (typingDirection.current === 1 && currentIndex >= phrase.length) {
        isAnimating.current = true;
        await explodeImages();
        typingDirection.current = -1;
        setTimeout(() => (isAnimating.current = false), 300);
      } else if (typingDirection.current === -1 && currentIndex <= 0) {
        isAnimating.current = true;
        await revertImages();
        typingDirection.current = 1;
        setTimeout(() => (isAnimating.current = false), 300);
      }

      indexRef.current += typingDirection.current;
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".memory-text", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        stagger: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const explodeImages = () => {
    return Promise.all(
      imageRefs.current.map((img, i) => {
        if (!img) return;
        const angle = (Math.PI * 2 * i) / images.length;
        const desktopRadius = i % 2 === 0 ? 300 : 250;
        const isMobile = window.innerWidth < 1024;
        const mobileArc = [
          { x: -0.35, y: -0.24 },
          { x: -0.2, y: -0.39 },
          { x: 0, y: -0.45 },
          { x: 0.2, y: -0.39 },
          { x: 0.35, y: -0.24 },
        ][i];
        const mobileVerticalSpread = Math.min(window.innerWidth, 420);
        const radius = isMobile ? window.innerWidth : desktopRadius;
        return gsap
          .to(img, {
            x: isMobile ? window.innerWidth * mobileArc.x : Math.cos(angle) * radius,
            y: isMobile
              ? mobileVerticalSpread * mobileArc.y
              : Math.sin(angle) * radius,
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
          })
          .then();
      }),
    );
  };

  const revertImages = () => {
    return Promise.all(
      imageRefs.current.map((img) => {
        if (!img) return;
        return gsap
          .to(img, {
            x: 0,
            y: 0,
            scale: 0,
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
          })
          .then();
      }),
    );
  };

  return (
    <section
      ref={sectionRef}
      className="story-scene relative flex min-h-[38rem] w-full items-center justify-center overflow-hidden max-lg:isolate sm:min-h-[40rem] lg:h-screen lg:min-h-0"
    >
      {/* Left Text */}
      <div className="absolute left-5 right-5 top-12 z-10 max-w-md sm:left-8 lg:right-auto lg:top-32">
        <motion.h2
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="relative editorial-heading text-[2rem] text-stone-800 dark:text-stone-200 sm:text-[3.25rem]"
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Search your <br />
          memories instantly
        </motion.h2>
        <motion.p
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="memory-text editorial-copy mt-5 max-w-sm text-base text-stone-600 dark:text-stone-400"
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Find a date, image, note, or half-remembered moment. Bring it back into
          view.
        </motion.p>
      </div>

      {/* Right: Typing + Images */}
      <div className="absolute left-1/2 top-[75%] z-10 -translate-x-1/2 -translate-y-1/2 sm:top-[78%] lg:left-auto lg:right-64 lg:top-1/2 lg:translate-x-0">
        {/* Typing */}
        <div
          ref={searchBarRef}
          role="search"
          aria-label="Search your memories"
          className="glass-surface flex w-[min(22rem,calc(100vw-2.5rem))] items-center gap-3 rounded-full p-2.5 pr-5 shadow-xl shadow-stone-900/[0.09] transition-shadow duration-500 hover:shadow-2xl hover:shadow-stone-900/[0.12]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-400/30 bg-white/45 text-stone-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-300">
            <Search size={17} strokeWidth={1.5} />
          </span>
          <motion.span className="min-w-0 flex-1 whitespace-pre text-sm font-medium tracking-[0.01em] text-stone-700 dark:text-stone-200">
            {displayedText}
            <motion.span
              className="ml-0.5 inline-block h-[1em] w-[1px] bg-[#9b6659]"
              animate={{ opacity: [0, 1] }}
              transition={{
                repeat: Infinity,
                duration: 0.8,
                ease: "easeInOut",
              }}
            />
          </motion.span>
        </div>

        {/* Floating Images */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {images.map((src, i) => (
            <div
              key={i}
              className="absolute scale-0 opacity-0"
              ref={(el) => {
                imageRefs.current[i] = el;
              }}
            >
              <Image
                src={src}
                alt={`Memory ${i}`}
                width={140}
                height={180}
                className="rounded-xl shadow-lg shadow-stone-900/15 max-lg:h-auto max-lg:w-[min(18vw,3.75rem)] sm:max-lg:w-[min(14vw,6rem)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
