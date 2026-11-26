"use client";

import { Hero } from "@/components/landing-page/Hero";
import { NavBar } from "@/components/landing-page/NavBar";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import FeatureShowcase from "@/components/landing-page/FeatureShowcase";

import Loader from "@/components/landing-page/Loader";

import EditorialCursor from "@/components/landing-page/EditorialCursor";
import CTA from "@/components/landing-page/CTA";
import Integrations from "@/components/landing-page/Integrations";
import MemorySearchSection from "@/components/landing-page/MemorySearchSection";
import FAQ from "@/components/landing-page/FAQ";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const cursorRef = useRef<HTMLDivElement>(null);

  // Keep pointer updates off React's render path while preserving the custom cursor.
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    gsap.set(cursor, { x: -24, y: -24, xPercent: -50, yPercent: -50 });
    const moveX = gsap.quickTo(cursor, "x", {
      duration: 0.16,
      ease: "power3.out",
    });
    const moveY = gsap.quickTo(cursor, "y", {
      duration: 0.16,
      ease: "power3.out",
    });
    const handlePointerMove = (event: PointerEvent) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;
      moveX(event.clientX);
      moveY(event.clientY);
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      gsap.killTweensOf(cursor);
    };
  }, []);

  // Release the loader and coordinate the page's scroll-led chapter changes.
  useEffect(() => {
    const media = gsap.matchMedia();
    const loaderTimeline = gsap.timeline();
    loaderTimeline.to(".loader", {
      autoAlpha: 0,
      scale: 1.025,
      filter: "blur(8px)",
      duration: 0.8,
      delay: 0.35,
      ease: "power2.inOut",
    });

    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".story-runway").forEach((runway) => {
        const scene = runway.querySelector<HTMLElement>(".story-scene");
        if (!scene) return;
        gsap.fromTo(
          scene,
          {
            y: 48,
            z: -100,
            scale: 0.94,
            autoAlpha: 0.45,
            rotateX: 3,
            filter: "blur(2px)",
          },
          {
            y: 0,
            z: 0,
            scale: 1,
            autoAlpha: 1,
            rotateX: 0,
            filter: "blur(0px)",
            transformPerspective: 1400,
            ease: "none",
            scrollTrigger: {
              trigger: runway,
              start: "top bottom",
              end: "top top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });

    return () => {
      loaderTimeline.kill();
      media.revert();
    };
  }, []);

  return (
    <div id="top">
      <div ref={cursorRef} className="editorial-cursor pointer-events-none fixed z-[9999] hidden sm:block [@media(pointer:coarse)]:hidden" aria-hidden="true">
      </div>
      <Loader />
      <NavBar />
      <Hero />

      <EditorialCursor />

      <FeatureShowcase />
      <div className="story-runway relative isolate z-30 lg:-mb-[25svh] lg:-mt-[25svh] lg:h-[150svh]">
        <MemorySearchSection />
      </div>
      <div className="story-runway relative isolate z-40 lg:-mb-[50svh] lg:h-[150svh]">
        <Integrations />
      </div>
      <div className="story-runway relative isolate z-50 lg:-mb-[50svh] lg:h-[150svh]">
        <FAQ />
      </div>
      <div className="story-runway relative isolate z-[60] lg:-mb-[50svh] lg:h-[150svh]">
        <CTA />
      </div>
    </div>
  );
}
