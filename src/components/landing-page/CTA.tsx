"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const router = useRouter();
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (
      !scene ||
      window.matchMedia("(min-width: 1024px)").matches === false ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const runway = scene.parentElement?.classList.contains("story-runway")
      ? scene.parentElement
      : scene;
    const copy = scene.querySelector<HTMLElement>(".cta-story-copy");
    const button = scene.querySelector<HTMLElement>(".cta-story-button");
    const story = gsap.timeline({
      scrollTrigger: {
        trigger: runway,
        start: "top bottom",
        end: "top top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    if (copy)
      story.fromTo(
        copy,
        { y: 100, scale: 0.88, autoAlpha: 0.18, rotateX: 8 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          rotateX: 0,
          duration: 0.58,
          ease: "none",
          immediateRender: false,
        },
        0.08,
      );
    if (button)
      story.fromTo(
        button,
        { y: 28, scale: 0.82, autoAlpha: 0.2 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.42,
          ease: "none",
          immediateRender: false,
        },
        0.36,
      );
    return () => {
      story.kill();
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className="story-scene relative isolate z-0 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 lg:h-screen lg:min-h-0"
    >
      <div className="cta-story-copy relative z-20 mx-auto -mt-8 flex max-w-3xl flex-col items-center justify-center space-y-5 py-16 text-center lg:-mt-12 lg:py-28">
        <p className="editorial-heading max-w-2xl text-[1.75rem] text-stone-800 dark:text-stone-200 sm:text-[2.75rem]">
          Make room for the parts of life a calendar usually misses.
        </p>

        <button
          onClick={() => router.push("/waitlist")}
          className="cta-story-button join-button group relative isolate my-4 inline-flex items-center gap-2 overflow-hidden rounded-full border border-stone-800/80 bg-stone-900 px-8 py-3.5 text-stone-50 shadow-lg shadow-stone-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 focus-visible:ring-offset-2 dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900"
        >
          <span className="join-button-sheen" aria-hidden="true" />
          <span className="eyebrow relative z-10 inline-flex items-center gap-2 transition-transform duration-150 group-active:scale-[0.97]">
            <span>Join the waitlist</span>
            <ArrowUpRight
              size={15}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </button>
      </div>
    </div>
  );
}
