import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";
import Loader from "@/components/landing-page/Loader";
import Noise from "@/components/landing-page/Noise";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kleo",
  icons: {
    icon: "/kleofavicon.svg",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={`${geist.className} antialiased`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <Suspense fallback={<Loader />}>
              <div className="relative z-0 min-h-screen bg-[#f1ece2] text-stone-950 dark:bg-[#211f1c] dark:text-stone-300">
                <Noise
                  patternSize={250}
                  patternScaleX={1}
                  patternScaleY={1}
                  patternRefreshInterval={4}
                  patternAlpha={9}
                />

                <div className="pointer-events-none absolute inset-0 z-[-2] bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.55),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.045),transparent_65%)]" />
                {children}
              </div>
            </Suspense>

            {/* <WaitlistComponent /> */}
          </ThemeProvider>
          <Toaster />
      </body>
    </html>
  );
}
