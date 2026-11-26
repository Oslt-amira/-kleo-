"use client";

import { Hero } from "@/components/landing-page/Hero";
import { NavBar } from "@/components/landing-page/NavBar";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import NumberedSection from "@/components/landing-page/NumberedSection";

import Loader from "@/components/landing-page/Loader";

import CanvasCursor from "@/components/landing-page/Canvas-cursor";
import CTA from "@/components/landing-page/CTA";
import Integrations from "@/components/landing-page/Integrations";
import MemorySearchSection from "@/components/landing-page/MemorySearchSection";
import FAQ from "@/components/landing-page/FAQ";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const featureViewportRef = useRef<HTMLDivElement>(null);
  const featureTrackRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Handle custom cursor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Release the loader into the page, then turn the feature archive into one
  // continuous, scroll-driven horizontal journey on larger screens.
  useEffect(() => {
    const media = gsap.matchMedia();
    const loaderTimeline = gsap.timeline();
    loaderTimeline.to(".loader", {
      yPercent: -100,
      duration: 0.9,
      delay: 0.35,
      ease: "power4.inOut",
    });

    media.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const viewport = featureViewportRef.current;
        const track = featureTrackRef.current;
        if (!viewport || !track) return;

        const panels = gsap.utils.toArray<HTMLElement>(
          ".horizontal-section",
          track,
        );
        const getTravel = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);
        const horizontalJourney = gsap.to(track, {
          x: () => -getTravel(),
          ease: "none",
          scrollTrigger: {
            trigger: viewport,
            start: "top top",
            end: () => `+=${getTravel()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: 1 / Math.max(1, panels.length - 1),
              duration: { min: 0.15, max: 0.4 },
              delay: 0.05,
              ease: "power1.inOut",
            },
          },
        });

        panels.slice(1).forEach((panel) => {
          const copy = panel.querySelectorAll(
            ".feature-copy-title, .feature-copy-description",
          );
          const images = panel.querySelectorAll<HTMLElement>(
            ".feature-media-item",
          );

          gsap.fromTo(
            copy,
            {
              autoAlpha: 0.25,
              y: 34,
              rotateX: -4,
              transformOrigin: "50% 100%",
            },
            {
              autoAlpha: 1,
              y: 0,
              rotateX: 0,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalJourney,
                start: "left 88%",
                end: "left 48%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );

          images.forEach((image, index) => {
            gsap.fromTo(
              image,
              {
                autoAlpha: 0.3,
                scale: 0.78,
                rotate: index % 2 === 0 ? -5 : 5,
                y: 28,
              },
              {
                autoAlpha: 1,
                scale: 1,
                rotate: 0,
                y: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: horizontalJourney,
                  start: "left 92%",
                  end: "left 42%",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          });
        });
      },
    );

    media.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        const track = featureTrackRef.current;
        if (!track) return;

        gsap
          .utils.toArray<HTMLElement>(".horizontal-section", track)
          .slice(1)
          .forEach((panel) => {
            gsap.fromTo(
              panel.querySelectorAll(
                ".feature-copy-title, .feature-copy-description",
              ),
              { autoAlpha: 0.35, y: 24 },
              {
                autoAlpha: 1,
                y: 0,
                stagger: 0.08,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  start: "top 82%",
                  end: "top 42%",
                  scrub: true,
                },
              },
            );

            gsap.fromTo(
              panel.querySelectorAll<HTMLElement>(".feature-media-item"),
              { autoAlpha: 0.45, scale: 0.88, y: 18 },
              {
                autoAlpha: 1,
                scale: 1,
                y: 0,
                stagger: 0.06,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  start: "top 78%",
                  end: "top 38%",
                  scrub: true,
                },
              },
            );
          });
      },
    );

    return () => {
      loaderTimeline.kill();
      media.revert();
    };
  }, []);

  return (
    <div>
      <div
        className="pointer-events-none fixed z-50 hidden h-4 w-4 rounded-full border border-white opacity-70 mix-blend-difference sm:block [@media(pointer:coarse)]:hidden"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      />
      <Loader />
      <NavBar />
      <Hero />

      <CanvasCursor />

      {/* Features Section - Horizontal Scroll */}
      <section
        id="features"
        className="horizontal-container relative mt-10"
      >
        <div
          ref={featureViewportRef}
          className="horizontal-viewport lg:h-screen lg:overflow-hidden"
        >
          <div
            ref={featureTrackRef}
            className="horizontal-sections-wrapper flex max-lg:flex-col lg:h-screen"
          >
            <section className="horizontal-section flex h-full w-full shrink-0 flex-col justify-center px-5 py-8 sm:p-8 lg:h-screen">
              <div className="max-w-xl">
                <h1 className="feature-title editorial-heading text-3xl sm:text-5xl">
                  Kleo’s collection of curated features
                </h1>
                <p className="editorial-copy mt-3 text-lg italic text-stone-600 dark:text-stone-400">
                  Beyond Scheduling
                </p>
              </div>
            </section>

            <NumberedSection
              index={0}
              title="Multimedia Calendar Entries"
              description="Add photos, audio, notes, and small details to an event. Over time, your calendar becomes a record of how each day felt."
              media={[
                {
                  type: "image",
                  src: "/hero/kleoVideo.png",
                  alt: "video",
                },
                {
                  type: "image",
                  src: "/hero/music.png",
                  alt: "Media example",
                },
                {
                  type: "image",
                  src: "/hero/kleoNote.png",
                  alt: "note",
                },
              ]}
            />

            <NumberedSection
              index={1}
              title="Zine-Style Layouts"
              description="Choose a layout that suits the moment, from an open timeline to a scrapbook of images and notes. Your plans can take the shape of your life."
              media={[
                {
                  type: "image",
                  src: "/hero/kleoCalT.png",
                  alt: "Scrapbook view",
                },
              ]}
            />

            <NumberedSection
              index={2}
              title="AI Memory Companion"
              description="Kleo learns from the patterns in your schedule and can suggest adjustments to your routine, helping you make space for the things that matter."
              media={[
                {
                  type: "image",
                  src: "/hero/kleoMsg.png",
                  alt: "AI companion",
                },
              ]}
            />

            <NumberedSection
              index={3}
              title="Kleo Rewind"
              description="Look back on the year through the moments you saved: creative bursts, passing thoughts, meaningful days, and things you want to remember."
              media={[
                {
                  type: "image",
                  src: "/hero/kleoRewind.png",
                  alt: "event",
                },
                {
                  type: "image",
                  src: "/hero/kleoEvent.png",
                  alt: "event",
                },
                {
                  type: "image",
                  src: "/hero/voiceMemo.png",
                  alt: "voice",
                },
              ]}
            />
          </div>
        </div>
      </section>
      <MemorySearchSection />
      <Integrations />
      <div className="relative w-full overflow-x-hidden">
        <FAQ />
        <CTA />
      </div>
    </div>
  );
}
