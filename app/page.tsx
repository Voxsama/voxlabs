"use client";
import { useEffect } from "react";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./landing.css";
import { Hero } from "@/components/landing/Hero";
import { Showcase } from "@/components/landing/Showcase";
import { Features } from "@/components/landing/Features";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "studio");
  }, []);
  return (
    <div className="relative h-full overflow-auto bg-[var(--lp-bg)] font-sans text-stone-200 antialiased">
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
    </div>
  );
}
