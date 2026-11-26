"use client";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import UserAvatars from "./UserAvatars";
import Image from "next/image";

export default function WaitlistForm({
  email,
  setEmail,
  onSubmit,
  status,
}: {
  email: string;
  setEmail: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  status: string;
}) {
  return (
    <div className="glass-surface relative z-10 mx-auto flex w-full max-w-xl flex-col items-center space-y-5 rounded-[2rem] px-6 py-12 text-center shadow-[0_24px_80px_-38px_rgba(35,30,24,0.4)] dark:border-stone-700/80 dark:bg-stone-900/70 sm:px-12 sm:py-16">
      <h1 className="editorial-heading text-4xl text-stone-800 dark:text-stone-200 sm:text-5xl">
        Join the waitlist
      </h1>
      <p className="editorial-copy max-w-md text-base text-stone-600 dark:text-stone-400">
        A considered calendar for planning well and keeping what matters.
      </p>

      <form onSubmit={onSubmit} className="mt-6 w-full max-w-md">
        <div className="flex flex-row items-center justify-center gap-3">
          <Input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-12 min-w-0 flex-grow rounded-full border border-stone-400/55 bg-white/45 px-5 text-sm text-stone-800 shadow-inner shadow-stone-900/[0.025] placeholder:text-stone-500/70 focus-visible:border-stone-600 focus-visible:ring-2 focus-visible:ring-stone-600/10 dark:border-stone-700 dark:bg-white/[0.04] dark:text-stone-200"
          />
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.9 }}
            type="submit"
            aria-label="Join the waitlist"
            className="flex h-12 min-w-12 items-center justify-center rounded-full border border-stone-800 bg-stone-900 py-2 text-lg text-stone-100 shadow-md shadow-stone-900/10 transition-all hover:-translate-y-0.5 hover:bg-[#773f38] dark:border-stone-500 dark:bg-stone-900 dark:text-stone-100"
          >
            <motion.div
              animate={
                status === "loading"
                  ? {
                      rotate: 360,
                    }
                  : { rotate: 0 }
              }
              transition={
                status === "loading"
                  ? {
                      repeat: Infinity,
                      repeatType: "loop",
                      duration: 2,
                      ease: "linear",
                    }
                  : { duration: 0.3 }
              }
              className="flex items-start justify-center"
            >
              <Image
                src="/kleoLogo2.svg"
                alt="Kleo"
                width={26}
                height={26}
                className="opacity-95 brightness-0 invert"
                unoptimized
              />
            </motion.div>
          </motion.button>
        </div>
      </form>
      <UserAvatars />
    </div>
  );
}
