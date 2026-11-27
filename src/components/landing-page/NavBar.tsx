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

  const handleManifestoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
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
  };

  return (
    <motion.div className="fixed inset-x-0 top-0 z-[100] flex w-full flex-row justify-center pointer-events-none lg:min-w-fit">
      <motion.nav
        aria-label="Main navigation"
        className="glass-surface pointer-events-auto relative mx-2 mt-3 flex min-h-12 w-[calc(100%-1rem)] max-w-[28rem] items-center justify-between rounded-full px-2 py-1 shadow-lg shadow-stone-900/5 dark:border-white/10 dark:bg-stone-900/65 sm:mt-5 lg:hidden"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="flex items-center font-semibold text-stone-800 dark:text-stone-100">
          <a href="#top" aria-label="Back to top">
            <Image
              src="/kleoLogo2.svg"
              alt="Kleo"
              width={40}
              height={40}
              className="h-7 w-7 opacity-75 filter dark:invert lg:h-10 lg:w-10"
              unoptimized
            />
          </a>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-1">
          <ul className="relative z-10 flex min-w-0 flex-1 items-center justify-center gap-0.5 text-[0.6rem] font-normal min-[375px]:text-xs">
            {navItems.map((item, index) => (
              <li key={item}>
                <motion.a
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={itemVariants}
                  href={item === "Manifesto" ? "#manifesto" : `#${item.toLowerCase()}`}
                  onClick={item === "Manifesto" ? handleManifestoClick : undefined}
                  className="flex min-h-11 items-center whitespace-nowrap rounded-full px-1 text-stone-600/80 transition-colors hover:bg-stone-900/5 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/10 dark:hover:text-white sm:px-1.5"
                >
                  {item}
                </motion.a>
              </li>
            ))}
          </ul>

          <motion.button
            whileHover={{
              scale: 1.035,
              y: -1.5,
              transition: { type: "spring", stiffness: 420, damping: 24 },
            }}
            whileTap={{ scale: 0.96, y: 0, transition: { type: "spring", stiffness: 600, damping: 26 } }}
            className="join-button group relative isolate flex min-h-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-stone-800/80 bg-stone-900 px-4 py-1.5 text-center text-[0.58rem] text-stone-50 shadow-sm dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900"
            onClick={() => router.push("/waitlist")}
          >
            <span className="join-button-sheen" aria-hidden="true" />
            <span className="eyebrow relative z-10">Join</span>
          </motion.button>
        </div>
      </motion.nav>
      <motion.nav
        aria-label="Main navigation"
        className="glass-surface pointer-events-auto relative mt-5 hidden h-12 w-[37rem] justify-between overflow-hidden rounded-full px-0 shadow-lg shadow-stone-900/5 dark:border-white/10 dark:bg-stone-900/65 lg:flex"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="flex items-center font-semibold text-stone-800 dark:text-stone-100">
          <a href="#top" aria-label="Back to top">
            <Image
              src="/kleoLogo2.svg"
              alt="Kleo"
              width={40}
              height={40}
              className="h-auto w-auto opacity-75 filter dark:invert"
              unoptimized
            />
          </a>
        </div>

        <ul className="relative z-10 flex items-center gap-2.5 text-xs font-normal">
          {navItems.map((item, index) => (
            <motion.a
              key={item}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              href={item === "Manifesto" ? "#manifesto" : `#${item.toLowerCase()}`}
              onClick={item === "Manifesto" ? handleManifestoClick : undefined}
              className="cursor-pointer text-stone-600/80 transition-colors hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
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
          className="join-button group relative isolate flex items-center justify-center overflow-hidden rounded-full border border-stone-800/80 bg-stone-900 px-6 py-1.5 text-center text-[0.58rem] text-stone-50 shadow-sm dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900"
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
