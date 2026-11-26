"use client";

import { useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const router = useRouter();

  return (
    <div className="story-scene relative isolate z-0 flex min-h-[100svh] flex-col lg:h-screen lg:min-h-0 items-center justify-center overflow-hidden px-4">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-20 mx-auto flex max-w-3xl flex-col items-center justify-center space-y-5 py-16 text-center lg:py-28"
      >
        <p className="editorial-heading max-w-2xl text-3xl text-stone-800 dark:text-stone-200 sm:text-5xl">
          Make room for the parts of life a calendar usually misses.
        </p>

        <button
          onClick={() => router.push("/waitlist")}
          className="eyebrow my-4 rounded-full border border-stone-800/80 bg-stone-900 px-8 py-3.5 text-stone-50 shadow-lg shadow-stone-900/10 transition-all hover:-translate-y-0.5 hover:bg-[#773f38] dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
        >
          Join the waitlist
        </button>
      </motion.div>
    </div>
  );
}
