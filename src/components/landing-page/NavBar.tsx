"use client";
import * as React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import { useRouter } from "next/navigation";
const navItems = ["Manifesto", "Features", "Integrations", "FAQ"];

const itemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.3,
      ease: "easeOut",
    },
  }),
};

export function NavBar() {
  const router = useRouter();

  return (
    <motion.div className="fixed inset-x-0 top-0 z-[100] flex w-full flex-row justify-center pointer-events-none lg:min-w-fit">
      <motion.nav
        className="glass-surface pointer-events-auto relative mt-3 flex justify-between rounded-full px-2 shadow-lg shadow-stone-900/5 dark:border-white/10 dark:bg-stone-900/65 max-lg:mx-3 max-lg:min-h-12 max-lg:items-center max-lg:gap-1 max-lg:py-1 max-[374px]:mx-2 max-[374px]:gap-0 max-sm:mx-0 max-sm:w-[90vw] sm:mt-5 sm:px-0 sm:max-lg:mx-0 sm:max-lg:min-w-[28rem] sm:max-lg:gap-4 lg:h-12 lg:w-[37rem] lg:overflow-hidden"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* Logo */}
        <div className="flex items-center font-semibold text-stone-800 dark:text-stone-100 max-lg:shrink-0 max-lg:px-1 sm:pl-2 lg:px-2">
          <a href="#top" aria-label="Back to top">
            <Image
              src="/kleoLogo2.svg"
              alt="Kleo"
              width={40}
              height={40}
              className="h-auto w-auto opacity-75 filter dark:invert max-[374px]:h-8 max-[374px]:w-8"
              unoptimized
            />
          </a>
        </div>

        {/* Navigation Items */}
        <ul className="relative z-10 flex items-center text-xs font-normal max-lg:gap-2 max-[374px]:gap-1 max-[374px]:text-[10px] sm:text-sm sm:max-lg:gap-4 lg:gap-2.5">
          {navItems.map((item, index) => (
            <motion.a
              key={item}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              href={item === "Manifesto" ? "#manifesto" : `#${item.toLowerCase()}`}
              onClick={item === "Manifesto" ? (event) => {
                event.preventDefault();
                const journey = document.getElementById("manifesto");
                if (!journey) return;

                const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                const top = journey.getBoundingClientRect().top + window.scrollY;

                window.history.replaceState(null, "", "#manifesto");
                window.scrollTo({
                  top,
                  behavior: reducedMotion ? "auto" : "smooth",
                });
              } : undefined}
              className="cursor-pointer text-stone-600/80 transition-colors hover:text-stone-900 dark:text-stone-300 dark:hover:text-white max-lg:flex max-lg:min-h-11 max-lg:items-center"
            >
              {item}
            </motion.a>
          ))}
        </ul>

        <motion.button
          whileHover={{
            scale: 1.035,
            y: -1.5,
            transition: { type: "spring", stiffness: 420, damping: 24 },
          }}
          whileTap={{ scale: 0.96, y: 0, transition: { type: "spring", stiffness: 600, damping: 26 } }}
          className="join-button group relative isolate flex items-center justify-center overflow-hidden rounded-full border border-stone-800/80 bg-stone-900 px-6 py-1.5 text-center text-[0.58rem] text-stone-50 shadow-sm dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900 max-lg:min-h-9 max-lg:shrink-0 max-[374px]:px-3"
          onClick={() => router.push("/waitlist")}
        >
          <span className="join-button-sheen" aria-hidden="true" />
          <span className="eyebrow relative z-10">Join</span>
        </motion.button>
      </motion.nav>
      <ThemeToggle />
    </motion.div>
  );
}
