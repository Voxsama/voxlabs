import { motion } from "framer-motion";
import { Cpu, Languages, MoonStar, ShieldCheck, SlidersHorizontal, WandSparkles } from "lucide-react";
import { EditorMock } from "./EditorMock";
import { CountUp } from "./CountUp";
import { Divider, Item, Reveal, SectionHeader, Stagger, EASE, inViewOpts } from "./Reveal";

const MINIS = [
  {
    icon: WandSparkles,
    title: "Sentence-level retakes",
    body: "Highlight any line and render it again with different pacing or emphasis — the rest of the chapter stays untouched.",
  },
  {
    icon: SlidersHorizontal,
    title: "Performance controls",
    body: "Pace, pitch, stability and emotion per paragraph, with presets for dialogue, introspection and exposition.",
  },
  {
    icon: MoonStar,
    title: "Overnight render queue",
    body: "Queue a whole project and let Voxlabs work through it, line by line, unattended.",
  },
];

const STATS = [
  { value: 44, suffix: "", label: "languages, Hindi included" },
  { value: 6, suffix: "", label: "export formats" },
  { value: 0, suffix: "", label: "bytes sent to the cloud", zero: true },
];

const FLOATERS = [
  {
    icon: Cpu,
    label: "Rendering on-device",
    className: "-left-8 top-24 lg:-left-14",
    delay: "0s",
  },
  {
    icon: Languages,
    label: "हिन्दी + 43 languages",
    className: "-right-6 top-14 lg:-right-12",
    delay: "-2.4s",
  },
  {
    icon: ShieldCheck,
    label: "Nothing leaves your machine",
    className: "-bottom-5 right-16 lg:right-24",
    delay: "-4.8s",
  },
];

export function Showcase() {
  // Hoisted out of the FLOATERS.map callback — inViewOpts reads a context.
  const floaterViewport = inViewOpts({ margin: "-60px" });

  return (
    <section id="product" className="relative scroll-mt-24 py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-flame-500/[0.07] blur-[130px]"
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="The editor"
          title={
            <>
              Direct every sentence like a{" "}
              <span className="lp-text-flame-gradient font-serif font-normal italic">studio session.</span>
            </>
          }
          sub="A chapter-aware editor built for long-form narration. Highlight a line, re-render it, keep moving — no uploads, no waiting on someone else's server."
        />

        {/* editor mock with floating chips */}
        <Reveal delay={0.15} className="relative mt-16">
          <div
            aria-hidden
            className="absolute -inset-x-10 -top-12 -z-10 h-56 bg-gradient-to-r from-flame-500/15 via-flame-400/10 to-violet-500/10 blur-[90px]"
          />
          {FLOATERS.map((f) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={floaterViewport}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
              className={`lp-glass absolute z-10 hidden animate-float items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium text-stone-200 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.8)] lg:flex ${f.className}`}
              style={{ animationDelay: f.delay }}
            >
              <f.icon className="h-4 w-4 text-flame-300" />
              {f.label}
            </motion.div>
          ))}
          <EditorMock />
        </Reveal>

        {/* mini features */}
        <Stagger className="mt-16 grid gap-4 sm:grid-cols-3">
          {MINIS.map((m) => (
            <Item key={m.title}>
              <div className="lp-card group h-full p-6">
                <span className="lp-icon-tile">
                  <m.icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={2} />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold tracking-tight text-stone-100">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{m.body}</p>
              </div>
            </Item>
          ))}
        </Stagger>

        {/* stats */}
        <Reveal delay={0.1}>
          <div className="mt-16 grid grid-cols-3 gap-y-10 border-t border-white/[0.06] pt-10">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p
                  className={`text-4xl font-semibold tracking-tight sm:text-5xl ${
                    s.zero ? "lp-text-flame-gradient" : "text-stone-100"
                  }`}
                >
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-stone-500">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="mt-24 sm:mt-32">
        <Divider />
      </div>
    </section>
  );
}
