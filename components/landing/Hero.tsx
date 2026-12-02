import { useRef } from "react";
import { motion, type Variants } from "framer-motion";
import {
  MonitorSmartphone,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import { OpenProjectsButton, SignInButton } from "./Buttons";
import { EASE } from "./Reveal";

const LANGS = [
  "English",
  "हिन्दी",
  "Español",
  "Français",
  "Deutsch",
  "Português",
  "Italiano",
  "日本語",
  "한국어",
  "中文",
  "العربية",
  "Türkçe",
  "Русский",
  "Nederlands",
  "Polski",
  "ไทย",
  "Ελληνικά",
  "Svenska",
  "Čeština",
  "Magyar",
];

const TRUST = [
  { icon: MonitorSmartphone, label: "Windows · macOS · Linux" },
  { icon: WifiOff, label: "Local-first design" },
  { icon: ShieldCheck, label: "Nothing leaves your machine" },
];

const heroStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 34, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.95, ease: EASE },
  },
};

export function Hero() {
  const spotRef = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = spotRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="top" onMouseMove={onMove} className="relative overflow-hidden">
      {/* ambient background */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 lp-bg-grid [mask-image:radial-gradient(ellipse_78%_62%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-44 left-1/2 h-[560px] w-[920px] -translate-x-1/2 rounded-full bg-flame-500/[0.13] blur-[130px]" />
        <div className="absolute -left-44 top-48 h-[430px] w-[430px] animate-drift rounded-full bg-flame-600/[0.1] blur-[110px]" />
        <div className="absolute -right-44 top-72 h-[470px] w-[470px] animate-drift rounded-full bg-violet-600/[0.1] blur-[120px]" style={{ animationDelay: "-6s" }} />
        <div className="absolute left-1/2 top-[190px] h-[380px] w-[380px] -translate-x-1/2">
          <span className="absolute inset-0 animate-ring rounded-full border border-flame-300/[0.14]" style={{ animationDelay: "0s" }} />
          <span className="absolute inset-0 animate-ring rounded-full border border-flame-300/[0.14]" style={{ animationDelay: "1.8s" }} />
          <span className="absolute inset-0 animate-ring rounded-full border border-flame-300/[0.14]" style={{ animationDelay: "3.6s" }} />
        </div>
      </div>

      {/* cursor spotlight */}
      <div ref={spotRef} className="lp-spotlight absolute inset-0" />

      {/* main content — staggered blur-in entrance (on-load, not scroll-gated) */}
      <div className="relative mx-auto max-w-6xl px-6 pb-10 pt-24 text-center sm:pt-32">
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center"
        >
          <motion.div variants={heroItem}>
            <span className="lp-glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-stone-300 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.8)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-flame-400" />
              </span>
              Local-first audiobook studio
            </span>
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="mt-8 max-w-4xl text-balance text-[2.9rem] font-semibold leading-[1.03] tracking-[-0.04em] text-stone-50 sm:text-6xl lg:text-[5.2rem]"
          >
            Studio-grade audiobooks,<br />
            <span className="lp-text-flame-gradient font-serif text-[1.05em] font-normal italic tracking-[-0.01em]">
              entirely on your machine.
            </span>
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-stone-400 sm:text-lg"
          >
            Voxlabs is a self-hosted audiobook studio that runs on your machine.
            Import the manuscript, direct Cartesia&nbsp;Sonic&nbsp;3.6 voices in
            44 languages — Hindi included — and render a finished audiobook.
            Your text, projects and audio never leave your disk.
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
          >
            <OpenProjectsButton className="px-7 py-3.5 text-[15px]" />
            <SignInButton className="px-7 py-3.5 text-[15px]" />
          </motion.div>

          <motion.div
            variants={heroItem}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          >
            {TRUST.map((t) => (
              <span
                key={t.label}
                className="flex items-center gap-2 text-sm text-stone-500 transition-colors hover:text-stone-300"
              >
                <t.icon className="h-4 w-4 text-flame-400/90" strokeWidth={2.1} />
                {t.label}
              </span>
            ))}
          </motion.div>

          <motion.div variants={heroItem} className="mt-16 border-t border-white/[0.06] pt-8">
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]">
              <div className="animate-marquee flex w-max whitespace-nowrap">
                {[...LANGS, ...LANGS].map((l, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-4 whitespace-nowrap pr-10 text-sm text-stone-500 transition-colors hover:text-stone-300"
                  >
                    <span className="text-[9px] text-flame-500/60">✦</span>
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
