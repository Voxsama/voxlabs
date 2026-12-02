import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import {
  AudioWaveform,
  ChevronDown,
  CloudOff,
  Download,
  Pause,
  Play,
  Scissors,
  SkipBack,
  SkipForward,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { cn } from "./cn";
import { EASE, inViewOpts } from "./Reveal";

type Chapter = {
  n: string;
  title: string;
  dur: string;
  paras: string[][];
};

const CHAPTERS: Chapter[] = [
  {
    n: "01",
    title: "Prologue — The Mapmaker",
    dur: "08:12",
    paras: [
      [
        "Every map is a confession.",
        "The cartographer drew the coastline twice, and both times the sea had moved.",
      ],
      [
        "He hid the second map inside the binding of his daughter's atlas.",
        "She was seven, and she already knew that some borders exist only to be crossed.",
      ],
    ],
  },
  {
    n: "02",
    title: "The Long Road North",
    dur: "14:47",
    paras: [
      [
        "They left before the thaw, when the passes were still arguments between mountains.",
        "Mara counted the days in knots on a cord she wore beneath her coat.",
      ],
      [
        "On the ninth morning the wind changed, and with it, the direction of every story they had been told.",
      ],
    ],
  },
  {
    n: "03",
    title: "Letters Never Sent",
    dur: "11:03",
    paras: [
      [
        "The drawer held forty-one letters, each one beginning with the same three words.",
        "She read them by lamplight and answered none of them.",
      ],
      ["Some silences, she decided, were also a kind of reply."],
    ],
  },
  {
    n: "04",
    title: "The River at Dusk",
    dur: "12:47",
    paras: [
      [
        "The river did not hurry, and neither, for the first time in years, did she.",
        "At dusk the water turned the color of weak tea, and the herons came down one by one.",
        "She sat on the flat stone where they had swum as children and let the cold settle into her bones.",
      ],
      [
        "A voice from the far bank called her name, and for a moment she let it be someone else's.",
        "Then the voice called again, closer, and she stood up.",
      ],
    ],
  },
  {
    n: "05",
    title: "What the Forest Kept",
    dur: "16:21",
    paras: [
      [
        "The forest kept everything: the lost coins, the broken compass, the names whispered under breath.",
        "Nothing was ever truly lost here — only lent to the moss.",
      ],
      ["She walked until the light ran out, and then a little further, because the dark was honest."],
    ],
  },
];

const SLIDERS = [
  { label: "Speed", value: "1.00×", pct: 42 },
  { label: "Pitch", value: "+2 st", pct: 58 },
  { label: "Emotion", value: "Warm", pct: 72 },
  { label: "Stability", value: "81%", pct: 81 },
];

const TOTAL = 2 * 3600 + 58 * 60 + 40; // 02:58:40

function fmt(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`
    : `${m}:${String(ss).padStart(2, "0")}`;
}

export function EditorMock() {
  const [active, setActive] = useState(3);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(754); // 12:34, mid-chapter
  // Hoisted viewport options — inViewOpts reads context, so it can't live
  // inside the SLIDERS.map callback below.
  const sliderViewport = inViewOpts({ margin: "-60px" });

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((v) => Math.min(v + 1, TOTAL)), 1000);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (t >= TOTAL) setPlaying(false);
  }, [t]);

  const bars = useMemo(
    () =>
      Array.from({ length: 72 }, (_, i) => {
        const h = 14 + (Math.abs(Math.sin(i * 0.9) * 55 + Math.sin(i * 0.37) * 29) % 86);
        return {
          h: Math.min(Math.round(h), 100),
          del: (((i * 37) % 100) / 100) * 0.9,
          dur: 0.7 + (((i * 53) % 100) / 100) * 0.9,
        };
      }),
    []
  );

  const chapter = CHAPTERS[active];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#14110F]/95 shadow-[0_50px_140px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/5 backdrop-blur">
      {/* title bar */}
      <div className="flex h-11 items-center gap-3 border-b border-white/[0.06] px-4">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/70" />
        </div>
        <p className="flex-1 truncate text-center text-xs text-stone-500">
          the-cartographers-daughter.voxl — Voxlabs
        </p>
        <div className="flex items-center gap-2">
          <span className="lp-chip border-flame-400/25 bg-flame-400/10 text-flame-300">
            <Sparkles className="h-3 w-3" /> Sonic 3.6
          </span>
          <span className="lp-chip hidden border-emerald-400/20 bg-emerald-400/10 text-emerald-300 sm:inline-flex">
            <CloudOff className="h-3 w-3" /> Offline
          </span>
        </div>
      </div>

      {/* body */}
      <div className="grid md:grid-cols-[215px_1fr_250px]">
        {/* chapters sidebar */}
        <aside className="hidden border-r border-white/[0.06] p-3 md:block">
          <p className="px-2 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-600">
            Chapters
          </p>
          <div className="space-y-1">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.n}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "group flex w-full items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 text-left transition-all duration-200",
                  i === active
                    ? "border-flame-400/25 bg-flame-400/10"
                    : "hover:border-white/[0.06] hover:bg-white/[0.04]"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    i === active ? "text-flame-300" : "text-stone-600 group-hover:text-stone-500"
                  )}
                >
                  {c.n}
                </span>
                <span
                  className={cn(
                    "flex-1 truncate text-xs font-medium",
                    i === active ? "text-flame-100" : "text-stone-400"
                  )}
                >
                  {c.title}
                </span>
                <span className="font-mono text-[10px] text-stone-600">{c.dur}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-stone-600">Render queue</p>
            <p className="mt-1.5 text-[11px] text-stone-400">8 chapters queued · local</p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.07]">
              <div className="lp-render-fill h-full w-2/3 rounded-full bg-gradient-to-r from-flame-600 to-flame-300" />
            </div>
          </div>
        </aside>

        {/* manuscript editor */}
        <div className="relative min-h-[340px] border-b border-white/[0.06] px-6 py-6 sm:px-8 md:border-b-0">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-stone-100">
                {chapter.n} · {chapter.title}
              </h3>
              <p className="mt-0.5 text-[11px] text-stone-500">
                {chapter.dur} · voice: Meera (hi-IN / en-IN) · 1.00×
              </p>
            </div>
            <span className="lp-chip hidden sm:inline-flex">
              <WandSparkles className="h-3 w-3 text-flame-300" /> 3 versions kept
            </span>
          </div>

          <div className="space-y-5 pt-8">
            {chapter.paras.map((para, pi) => (
              <p key={pi} className="max-w-xl text-[15px] leading-8 text-stone-300/90">
                {para.map((s, si) => {
                  const selected = pi === 0 && si === 1;
                  return (
                    <span
                      key={si}
                      className={cn(
                        "relative transition-colors duration-300",
                        selected &&
                          "rounded-md bg-flame-400/15 px-1 py-0.5 text-flame-100 underline decoration-flame-400/70 decoration-2 underline-offset-4"
                      )}
                    >
                      {s}{" "}
                      {selected && (
                        <>
                          {/* floating sentence toolbar */}
                          <span className="absolute -top-11 left-0 z-10 hidden items-center gap-1 rounded-lg border border-white/10 bg-[#1C1815]/95 p-1 shadow-2xl backdrop-blur sm:flex">
                            {[
                              { icon: WandSparkles, label: "Regenerate" },
                              { icon: Sparkles, label: "Emphasis" },
                              { icon: Scissors, label: "Trim" },
                            ].map((b) => (
                              <button
                                key={b.label}
                                type="button"
                                className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-medium text-stone-300 transition-colors hover:bg-flame-400/15 hover:text-flame-200"
                              >
                                <b.icon className="h-3 w-3 text-flame-300" />
                                {b.label}
                              </button>
                            ))}
                          </span>
                          <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.22em] animate-blink bg-flame-300" />
                        </>
                      )}
                    </span>
                  );
                })}
              </p>
            ))}
          </div>
        </div>

        {/* voice panel */}
        <aside className="hidden border-l border-white/[0.06] p-4 lg:block">
          <p className="pb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-600">
            Voice
          </p>

          <div className="rounded-xl border border-flame-400/20 bg-flame-400/[0.06] p-3">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-flame-300 to-flame-600 text-[#2a1503]">
                <AudioWaveform className="h-4 w-4" strokeWidth={2.4} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-stone-100">Sonic 3.6</p>
                <p className="truncate text-[10px] text-stone-500">Cartesia · local inference</p>
              </div>
              <span className="ml-auto rounded-full border border-flame-400/30 bg-flame-400/10 px-1.5 py-0.5 font-mono text-[9px] text-flame-300">
                v3.6
              </span>
            </div>
          </div>

          <button
            type="button"
            className="mt-3 flex w-full items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] p-2.5 text-left transition-colors hover:border-white/[0.14] hover:bg-white/[0.06]"
          >
            <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-gradient-to-br from-violet-400 to-flame-500 text-[11px] font-bold text-[#1a0f06]">
              M
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-medium text-stone-200">Meera</span>
              <span className="block truncate text-[10px] text-stone-500">Hindi · India (hi-IN)</span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 flex-none text-stone-500" />
          </button>

          <div className="mt-4 space-y-3.5">
            {SLIDERS.map((s, i) => (
              <div key={s.label}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[11px] text-stone-500">{s.label}</span>
                  <span className="font-mono text-[10px] text-stone-400">{s.value}</span>
                </div>
                <div className="relative h-1.5 rounded-full bg-white/[0.08]">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-flame-600 to-flame-300"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.pct}%` }}
                    viewport={sliderViewport}
                    transition={{ duration: 1.2, delay: 0.25 + i * 0.12, ease: EASE }}
                  >
                    <span className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(255,190,130,0.8)]" />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {["EN", "HI", "ES", "+27"].map((l) => (
              <span
                key={l}
                className={cn(
                  "rounded-md border px-1.5 py-0.5 font-mono text-[10px]",
                  l === "HI"
                    ? "border-flame-400/30 bg-flame-400/10 text-flame-300"
                    : "border-white/[0.08] bg-white/[0.03] text-stone-500"
                )}
              >
                {l}
              </span>
            ))}
          </div>
        </aside>
      </div>

      {/* transport bar */}
      <div className="flex items-center gap-3 px-4 py-3 sm:gap-4">
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlaying((p) => !p)}
          className="grid h-10 w-10 flex-none place-items-center rounded-full bg-gradient-to-b from-flame-300 to-flame-600 text-[#2a1503] shadow-[0_8px_24px_-6px_rgba(255,138,61,0.7)] transition-all duration-200 hover:brightness-110 active:scale-90"
        >
          {playing ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          )}
        </button>
        <button
          type="button"
          aria-label="Previous chapter"
          className="hidden text-stone-500 transition-colors hover:text-stone-200 sm:block"
        >
          <SkipBack className="h-4 w-4" />
        </button>
        <span className="w-[86px] flex-none font-mono text-[11px] tabular-nums text-stone-400">
          {fmt(t)} <span className="text-stone-600">/ {fmt(TOTAL)}</span>
        </span>

        <div
          className={cn(
            "lp-waveform relative flex h-10 flex-1 items-center gap-[3px] overflow-hidden",
            playing && "playing"
          )}
        >
          {bars.map((b, i) => (
            <span
              key={i}
              className="lp-wave-bar"
              style={
                {
                  height: `${b.h}%`,
                  "--del": `${b.del}s`,
                  "--dur": `${b.dur}s`,
                } as CSSProperties
              }
            />
          ))}
          <span className="lp-playhead" />
        </div>

        <button
          type="button"
          aria-label="Next chapter"
          className="hidden text-stone-500 transition-colors hover:text-stone-200 sm:block"
        >
          <SkipForward className="h-4 w-4" />
        </button>
        <div className="hidden flex-none items-center gap-1.5 md:flex">
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-stone-300 transition-colors hover:border-flame-400/30 hover:text-flame-200"
          >
            <Scissors className="h-3 w-3" /> Trim
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-stone-300 transition-colors hover:border-flame-400/30 hover:text-flame-200"
          >
            <WandSparkles className="h-3 w-3" /> Regen
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg border border-flame-400/25 bg-flame-400/10 px-2.5 py-1.5 text-[11px] font-semibold text-flame-200 transition-colors hover:bg-flame-400/20"
          >
            <Download className="h-3 w-3" /> Export
          </button>
        </div>
      </div>
    </div>
  );
}
