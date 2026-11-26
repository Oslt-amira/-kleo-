"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import AnimatedBlock from "./AnimatedBlock";
import FloatingGallery from "./FloatingGallery";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const journeyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const world = journey.querySelector<HTMLElement>(".hero-world");
      const portal = journey.querySelector<HTMLElement>(".hero-vortex");
      const logo = journey.querySelector<HTMLElement>(".hero-logo");
      const tagline = journey.querySelector<HTMLElement>(".hero-tagline");
      const outro = journey.querySelector<HTMLElement>(".hero-outro");
      const planes = gsap.utils.toArray<HTMLElement>(
        ".hero-orbit-plane",
        journey,
      );
      const fragments = gsap.utils.toArray<HTMLImageElement>(
        ".hero-fragment",
        journey,
      );

      if (!world || !portal || !logo || !tagline || !outro) return;

      gsap.set(portal, { autoAlpha: 0, scale: 0.08, rotate: -70 });
      gsap.set(outro, {
        autoAlpha: 0,
        y: 54,
        scale: 0.94,
        filter: "blur(14px)",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: journey,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.to(
        world,
        {
          scale: 1.55,
          filter: "blur(2px)",
          duration: 0.58,
          ease: "none",
          transformOrigin: "50% 50%",
        },
        0,
      );

      timeline.to(
        logo,
        {
          scale: 2.25,
          y: -24,
          autoAlpha: 0,
          filter: "blur(10px)",
          duration: 0.36,
          ease: "none",
          transformOrigin: "50% 50%",
        },
        0.28,
      );

      timeline.to(
        tagline,
        {
          y: -42,
          autoAlpha: 0,
          filter: "blur(8px)",
          duration: 0.25,
          ease: "none",
        },
        0.2,
      );

      planes.forEach((plane, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        const scale = [2.1, 3.25, 4.7][index] ?? 4.7;
        timeline.to(
          plane,
          {
            scale,
            rotate: direction * (18 + index * 9),
            autoAlpha: 0,
            filter: `brightness(${0.72 - index * 0.08}) blur(${5 + index * 3}px)`,
            duration: 0.7,
            ease: "none",
          },
          0.08 + index * 0.035,
        );
      });

      fragments.forEach((fragment, index) => {
        const left = Number.parseFloat(fragment.style.left || "50");
        const top = Number.parseFloat(fragment.style.top || "50");
        timeline.to(
          fragment,
          {
            x: () => (left / 100 - 0.5) * window.innerWidth * 1.6,
            y: () => (top / 100 - 0.5) * window.innerHeight * 1.6,
            scale: 1.25,
            rotate: index % 2 === 0 ? 10 : -10,
            autoAlpha: 0,
            duration: 0.55,
            ease: "none",
          },
          0.17 + (index % 7) * 0.012,
        );
      });

      const coverScale = () =>
        Math.hypot(window.innerWidth, window.innerHeight) /
          Math.max(1, portal.offsetWidth * 0.72) +
        0.3;

      timeline.to(
        portal,
        {
          scale: coverScale,
          rotate: 250,
          autoAlpha: 0.94,
          filter: "blur(0px)",
          duration: 0.52,
          ease: "none",
        },
        0.18,
      );

      timeline.to(
        world,
        {
          scale: 2.2,
          autoAlpha: 0,
          filter: "blur(18px)",
          duration: 0.22,
          ease: "none",
        },
        0.58,
      );

      timeline.to(
        portal,
        {
          autoAlpha: 0,
          scale: () => coverScale() * 1.12,
          filter: "blur(22px)",
          duration: 0.17,
          ease: "none",
        },
        0.65,
      );

      timeline.to(
        outro,
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.22,
          ease: "none",
        },
        0.78,
      );

      return () => timeline.scrollTrigger?.kill();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={journeyRef}
      className="hero-journey relative h-[260svh] lg:h-[320svh]"
      aria-label="Enter Kleo"
    >
      <div className="hero-stage sticky top-0 h-[100svh] overflow-hidden">
        <div className="hero-world absolute inset-0">
          <FloatingGallery />
          <div className="hero-brand absolute inset-0 z-20 flex flex-col items-center justify-center pb-10">
            <div className="hero-logo ml-4 w-[55vw] max-w-xs sm:-mb-8 sm:w-[35vw] lg:w-[19vw]">
              <Image
                src="/kleoTextLogo.svg"
                alt="Kleo"
                width={120}
                height={80}
                className="h-auto w-full opacity-90 dark:invert"
                unoptimized
              />
            </div>
            <div className="hero-tagline relative mx-auto flex max-w-xl flex-col items-center gap-3 px-5 text-center text-stone-800 dark:text-stone-300">
              <p className="font-serif text-lg tracking-[0.01em] opacity-90 sm:text-xl">
                Productivity as a creative archive.
              </p>
            </div>
          </div>
        </div>

        <div className="hero-vortex pointer-events-none absolute left-1/2 top-1/2 z-20 aspect-square w-[min(48vw,11rem)] rounded-full" />
        <AnimatedBlock />
      </div>
    </section>
  );
}
