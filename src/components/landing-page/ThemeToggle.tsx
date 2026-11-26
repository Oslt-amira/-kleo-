"use client";

import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { MoonStar, SunMedium } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const label = isDark ? "Dark mode" : "Light mode";

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="glass-surface pointer-events-auto fixed right-4 bottom-4 top-auto z-[110] inline-flex h-11 items-center gap-2 rounded-full p-1.5 pr-3 text-stone-700 shadow-lg shadow-stone-900/10 transition-colors dark:text-stone-100 sm:right-5 sm:bottom-auto sm:top-5"
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900">
        {isDark ? (
          <MoonStar size={18} strokeWidth={1.35} />
        ) : (
          <SunMedium size={18} strokeWidth={1.35} />
        )}
      </span>
      <span className="hidden text-xs font-medium sm:inline">{label}</span>
    </motion.button>
  );
}
