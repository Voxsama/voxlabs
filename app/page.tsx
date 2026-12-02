"use client";
import { useEffect, useRef } from "react";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./landing.css";
import { Hero } from "@/components/landing/Hero";
import { Showcase } from "@/components/landing/Showcase";
import { Features } from "@/components/landing/Features";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { ScrollRootContext } from "@/components/landing/Reveal";

export default function LandingPage() {
  // The app shell scrolls the landing page inside this nested overflow-auto
  // div, not the window. Framer-motion's whileInView / useInView default to
  // the window as their IntersectionObserver root, so below-fold reveals
  // never fired. We pass this scroller down as the observer root instead.
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "studio");
  }, []);
  return (
    <div
      ref={scrollRef}
      className="relative h-full overflow-auto bg-[var(--lp-bg)] font-sans text-stone-200 antialiased"
    >
      <ScrollRootContext.Provider value={scrollRef}>
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(240,115,15,0.10), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 50%, rgba(124,58,237,0.07), transparent 55%)",
          }}
        />
        <div aria-hidden className="lp-noise pointer-events-none fixed inset-0 z-[70] opacity-[0.05]" />
        <main className="relative z-10">
          <Hero />
          <Showcase />
          <Features />
          <FinalCTA />
          <Footer />
        </main>
      </ScrollRootContext.Provider>
    </div>
  );
}
