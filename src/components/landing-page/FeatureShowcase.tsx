"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NumberedSection from "@/components/landing-page/NumberedSection";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "Multimedia Calendar Entries",
    description:
      "Layer each event with fragments — photos, scribbles, audio clips, notes ,videos and even textures. Curate your calendar like a living archive.",
    media: [
      { type: "image", src: "/hero/kleoVideo.png", alt: "video" },
      { type: "image", src: "/hero/music.png", alt: "Media example" },
      { type: "image", src: "/hero/kleoNote.png", alt: "note" },
    ],
  },
  {
    title: "Zine-Style Layouts",
    description:
      "Life isn't linear. Your calendar shouldn't be either. Explore time through scrapbook layouts, fluide timelines , fragmented memories, and layered visuals — where planning and documenting feel like art, not admin.",
    media: [
      { type: "image", src: "/hero/kleoCalT.png", alt: "Scrapbook view" },
    ],
  },
  {
    title: "AI Memory Companion",
    description:
      "Let the calendar adjust to you not the other way around. Kleo uses intelligent pattern recognition that intuitively learns your habits, suggests mindful shifts in your routine and life structre — turning data into self-knowledge.",
    media: [{ type: "image", src: "/hero/kleoMsg.png", alt: "AI companion" }],
  },
  {
    title: "Kleo Rewind",
    description:
      "Curate your story, not your stats.A collection of your past year's imprints — your most inspired days, creative bursts, forgotten thoughts and fulfilling achievements.  ",
    media: [
      { type: "image", src: "/hero/kleoRewind.png", alt: "event" },
      { type: "image", src: "/hero/kleoEvent.png", alt: "event" },
      { type: "image", src: "/hero/voiceMemo.png", alt: "voice" },
    ],
  },
];

export default function FeatureShowcase() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const container = document.querySelector<HTMLElement>(
        ".horizontal-container",
      );
      const introPanel = container?.querySelector<HTMLElement>(
        ".feature-intro-shell",
      );
      if (!container || !introPanel) return;

      gsap.fromTo(
        introPanel,
        { opacity: 0.99 },
        {
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 90%",
            end: "top 42%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    media.add("(min-width: 1024px)", () => {
      const container = document.querySelector<HTMLElement>(
        ".horizontal-container",
      );
      const sections = gsap.utils.toArray<HTMLElement>(
        ".horizontal-section",
        container ?? undefined,
      );
      if (!container || sections.length === 0) return;

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => `+=${container.offsetWidth}`,
        },
      });
    });
    return () => media.revert();
  }, []);

  return (
    <section
      id="features"
      className="horizontal-container relative flex flex-col lg:flex-row"
    >
      <section className="feature-intro-shell lg:min-w-screen flex h-full flex-col px-5 pt-5 pb-8 sm:p-8 sm:pt-6">
        <div className="max-w-xl">
          <h1 className="feature-title font-serif text-[2rem] sm:text-[3.25rem]">
            Kleo's curated features
          </h1>
          <p className="mt-2 text-lg font-thin italic">Beyond Scheduling</p>
        </div>
      </section>

      <div className="feature-sections-window lg:h-screen">
        <div className="horizontal-sections-wrapper flex">
          {features.map((feature, index) => (
            <NumberedSection key={feature.title} index={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
