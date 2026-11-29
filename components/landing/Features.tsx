import type { ReactNode } from "react";
import {
  ArrowUpRight,
  AudioLines,
  AudioWaveform,
  BookOpenText,
  Disc3,
  FileCheck,
  FileText,
  Folder,
  HardDriveDownload,
  Languages,
  Lock,
  Scissors,
  ShieldCheck,
} from "lucide-react";
import { Item, SectionHeader, Stagger } from "./Reveal";

function Card({
  span,
  icon: Icon,
  title,
  body,
  children,
}: {
  span: string;
  icon: typeof AudioWaveform;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <div className={`lp-card group p-6 sm:p-7 ${span}`}>
      <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 text-flame-300 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
      <span className="lp-icon-tile">
        <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={2} />
      </span>
      <h3 className="mt-4 pr-6 text-lg font-semibold tracking-tight text-stone-100">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-400">{body}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

function Chips({ items, hot }: { items: string[]; hot?: string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((c) => (
        <span
          key={c}
          className={
            c === hot
              ? "lp-chip border-flame-400/30 bg-flame-400/10 font-medium text-flame-200"
              : "lp-chip text-stone-400"
          }
        >
          {c}
        </span>
      ))}
    </div>
  );
}

const FILE_TREE = [
  { icon: FileText, name: "manuscript.epub", meta: "2.1 MB" },
  { icon: Folder, name: "chapters/", meta: "12 items" },
  { icon: AudioLines, name: "audio/", meta: "12 × WAV" },
  { icon: FileCheck, name: "project.voxl", meta: "84 KB" },
];

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Why Voxlabs"
          title={
            <>
              Everything a studio needs.{" "}
              <span className="lp-text-flame-gradient font-serif font-normal italic">
                Nothing in the cloud.
              </span>
            </>
          }
          sub="Built for independent audiobook producers and self-publishing authors who want studio-grade TTS control — without sending a single page of their manuscript to someone else's server."
        />

        <Stagger className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          <Item className="md:col-span-2 lg:col-span-4">
            <Card
              span="h-full"
              icon={HardDriveDownload}
              title="Local-first, by design"
              body="Your manuscript, chapters, voice settings and rendered audio live in a single folder on your disk. Unplug the network cable — Voxlabs keeps working."
            >
              <div className="rounded-xl border border-white/[0.07] bg-black/40 p-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-2 pb-2 text-[11px] text-stone-500">
                  <span>~/Voxlabs/the-cartographers-daughter/</span>
                  <span className="flex items-center gap-1.5 text-flame-300/90">
                    <Lock className="h-3 w-3" /> on-device only
                  </span>
                </div>
                <div className="mt-1.5 space-y-1">
                  {FILE_TREE.map((f) => (
                    <div
                      key={f.name}
                      className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-stone-400 transition-colors hover:bg-white/[0.04] hover:text-stone-200"
                    >
                      <f.icon className="h-3.5 w-3.5 text-flame-400/70" />
                      <span className="flex-1">{f.name}</span>
                      <span className="text-stone-600">{f.meta}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </Item>

          <Item className="lg:col-span-2">
            <Card
              span="h-full"
              icon={AudioWaveform}
              title="Cartesia Sonic 3.6"
              body="State-of-the-art voice synthesis with expressive, human pacing — powered by the Cartesia Sonic 3.6 engine."
            >
              <Chips items={["Meera", "Aarav", "Nova", "Elias", "Yuki", "+115 voices"]} />
            </Card>
          </Item>

          <Item className="lg:col-span-2">
            <Card
              span="h-full"
              icon={Languages}
              title="44 languages, Hindi included"
              body="Native prosody and code-switching — mix English narration with Hindi dialogue inside the same paragraph."
            >
              <Chips
                hot="हिन्दी"
                items={["English", "हिन्दी", "Español", "Français", "Deutsch", "日本語", "العربية", "+37"]}
              />
            </Card>
          </Item>

          <Item className="lg:col-span-2">
            <Card
              span="h-full"
              icon={BookOpenText}
              title="Manuscripts to chapters"
              body="Import TXT, Markdown or DOCX files — or zip up a whole manuscript. Voxlabs turns each file into a chapter, in reading order."
            />
          </Item>

          <Item className="lg:col-span-2">
            <Card
              span="h-full"
              icon={Scissors}
              title="Waveform-level editing"
              body="Trim silences, apply fades, re-render a single sentence. Every edit is non-destructive — chapter history keeps every version."
            />
          </Item>

          <Item className="md:col-span-2 lg:col-span-3">
            <Card
              span="h-full"
              icon={Disc3}
              title="Export like a mastering house"
              body="One click produces an M4B audiobook with chapters, cover art and metadata — or per-chapter MP3, WAV and FLAC. EBU R128 loudness normalization included."
            >
              <div className="flex flex-wrap items-center gap-2">
                <Chips items={["M4B", "MP3", "WAV", "FLAC"]} />
                <span className="ml-auto font-mono text-[10px] text-stone-500">
                  rendering ch. 04/12 — on-device
                </span>
              </div>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                <div className="lp-render-fill h-full w-[64%] rounded-full bg-gradient-to-r from-flame-600 to-flame-300" />
              </div>
            </Card>
          </Item>

          <Item className="md:col-span-2 lg:col-span-3">
            <Card
              span="h-full"
              icon={ShieldCheck}
              title="Private by default, everywhere"
              body="No telemetry, no analytics, no cloud account — nothing leaves your machine. Your manuscript, projects and audio stay local; generation runs on the Cartesia Sonic 3.6 engine."
            >
              <Chips items={["Windows 10/11", "macOS 13+", "Linux · deb / AppImage"]} />
            </Card>
          </Item>
        </Stagger>
      </div>
    </section>
  );
}
