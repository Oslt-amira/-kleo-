"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import CrypticText from "./CrypticText";
type FAQItem = {
  id: number;
  title: string;
  description: string;
};

const faqItems: FAQItem[] = [
  {
    id: 1,
    title: "What exactly is Kleo?",
    description:
      "Kleo is a calendar for planning and remembering. Add events, notes, and media, then revisit them as a personal archive.",
  },
  {
    id: 2,
    title: "Who is Kleo for?",
    description:
      "For people who want their calendar to hold more than appointments: creative work, everyday rituals, and moments worth keeping.",
  },
  {
    id: 3,
    title: "How is Kleo different from other calendars?",
    description:
      "You can add photos, audio, sketches, and notes to your plans, so the calendar becomes a record of what happened as well as what’s next.",
  },
  {
    id: 4,
    title: "Can I stay productive using Kleo?",
    description:
      "Yes. Kleo combines calendar planning with scheduling suggestions informed by your routines, so you can shape a schedule that works for you.",
  },
  {
    id: 5,
    title: "What media can I add?",
    description:
      "Photos, videos, audio clips, voice notes, sketches, song links, and notes can all sit alongside an event.",
  },
  {
    id: 6,
    title: "Is Kleo private?",
    description:
      "Your entries are private unless you choose to share them. You can also make visual timelines to share, including zine-style layouts.",
  },
  {
    id: 7,
    title: "What happened to the old Kleo?",
    description:
      "Kleo began as a conventional productivity app. It has since grown into a more personal calendar, bringing planning, creative expression, and memory together.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(6);
  const containerVariants = {
    hidden: { opacity: 0, x: -250 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        staggerChildren: 0.15,
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  return (
    <div
      className="story-scene relative flex h-full min-h-0 w-full flex-col px-5 pt-10 pb-12 sm:px-8 sm:pt-12 sm:pb-14 lg:min-h-[100svh] lg:flex-row lg:pt-32 lg:pb-0"
      id="faq"
    >
      <motion.h2
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="editorial-heading relative z-20 mb-8 text-[2rem] text-stone-800 dark:text-stone-200 sm:text-[3.25rem] lg:mb-24"
      >
        Cut Through the Noise—
        <br />
        Get Straight Answers.
      </motion.h2>

      <div className="w-full space-y-3 lg:hidden">
        {faqItems.map((item) => (
          <details
            key={item.id}
            className="mb-2 rounded-2xl border border-stone-400/35 bg-white/35 px-4 py-2 shadow-sm shadow-stone-900/[0.03] backdrop-blur-sm sm:px-5 dark:border-stone-700/70 dark:bg-white/[0.035]"
          >
            <summary className="list-none cursor-pointer py-2 text-base leading-snug font-medium text-stone-800 marker:content-none [&::-webkit-details-marker]:hidden dark:text-stone-200">
              {item.title}
            </summary>
            <p className="editorial-copy pt-2 pb-2 text-sm text-stone-600 dark:text-stone-300">
              {item.description}
            </p>
          </details>
        ))}
      </div>

      <motion.div
        className="my-8 hidden h-[76vh] w-full items-start justify-end gap-2 pt-8 lg:flex"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
      >
        {faqItems.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <motion.div
              key={item.id}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(index)}
              animate={{
                width: isActive ? 320 : 54,
                opacity: isActive ? 1 : 0.72,
              }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              variants={itemVariants}
              className="flex h-full cursor-pointer items-center overflow-hidden rounded-[1.4rem] border border-stone-400/45 bg-white/35 px-2 shadow-sm shadow-stone-900/[0.04] backdrop-blur-xl dark:border-stone-700 dark:bg-stone-800/45"
            >
              <div className="flex h-full items-end justify-center py-4 pl-1">
                <p
                  className="rotate-180 transform whitespace-nowrap text-center text-base font-normal text-stone-600/80 dark:text-stone-300"
                  style={{ writingMode: "vertical-lr" }}
                >
                  {item.title}
                </p>
              </div>

              {/* Horizontal answer on hover */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    key="answer"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.8 }}
                    className="flex h-full flex-col justify-end px-4 py-6"
                  >
                    <span className="mb-1 text-lg text-stone-600/80 dark:text-stone-500">
                      0{item.id}
                    </span>

                    <p className="editorial-copy mt-2 max-w-xs text-sm text-stone-500/80 dark:text-stone-400">
                      {item.description}
                    </p>

                    {/* Underline detail */}
                    <motion.div
                      layoutId="underline"
                      className="mt-4 h-[2px] w-24 bg-stone-600/60 dark:bg-stone-200"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>

      <CrypticText
        text="Because clarity should never be boring."
        className="right-25 absolute top-[85%] hidden h-1/3 max-h-52 -translate-y-1/2 transform overflow-hidden text-wrap text-[0.7rem] italic tracking-wide text-neutral-500 lg:block"
        style={{ writingMode: "vertical-lr", textOrientation: "upright" }}
        speed={80}
        revealDirection="start"
        sequential
        useOriginalCharsOnly={false}
      />
    </div>
  );
}
