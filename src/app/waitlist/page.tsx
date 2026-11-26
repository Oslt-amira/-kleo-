"use client";
import Loader from "@/components/landing-page/Loader";
import WaitlistComponent from "@/components/landing-page/Waitlist";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Page() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main className="flex min-h-[100svh] lg:h-screen lg:min-h-0 items-center justify-center">
      <Suspense fallback={<Loader />}>
        <Link
          href="/"
          aria-label="Back to Kleo home"
          className="glass-surface group fixed left-4 top-4 z-40 inline-flex h-11 items-center gap-2 rounded-full p-1.5 pr-3 text-xs font-medium text-stone-700 shadow-lg shadow-stone-900/10 transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 dark:text-stone-100 sm:left-8 sm:top-8"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-stone-100 transition-transform duration-200 group-hover:-translate-x-0.5 dark:bg-stone-100 dark:text-stone-900">
            <ArrowLeft size={16} strokeWidth={1.8} />
          </span>
          <span>Back to Kleo</span>
        </Link>

        <div
          ref={cursorRef}
          className="pointer-events-none fixed z-50 hidden h-4 w-4 rounded-full border border-white opacity-70 mix-blend-difference sm:block [@media(pointer:coarse)]:hidden"
          style={{
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`,
            transform: "translate(-50%, -50%)",
          }}
        />

        <WaitlistComponent />
      </Suspense>
    </main>
  );
}
