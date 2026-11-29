import { MonitorSmartphone, ShieldCheck } from "lucide-react";
import { OpenProjectsButton, SignInButton } from "./Buttons";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section id="open" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] px-6 py-20 text-center sm:px-16 sm:py-28">
            {/* ambient layers */}
            <div aria-hidden className="absolute inset-0">
              <div className="absolute inset-0 lp-bg-grid opacity-60 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_100%,black,transparent)]" />
              <div className="absolute -bottom-48 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-flame-500/20 blur-[120px]" />
              <div className="absolute -top-32 right-0 h-[300px] w-[300px] rounded-full bg-violet-600/10 blur-[100px]" />
              <div className="absolute bottom-10 left-1/2 h-[300px] w-[300px] -translate-x-1/2">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="absolute inset-0 animate-ring rounded-full border border-flame-300/[0.16]"
                    style={{ animationDelay: `${i * 1.8}s` }}
                  />
                ))}
              </div>
            </div>

            <div className="relative">
              <span className="lp-glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-stone-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-flame-400" />
                Free while in beta · no telemetry, no cloud account
              </span>
              <h2 className="mx-auto mt-7 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-stone-50 sm:text-6xl">
                Your next audiobook starts{" "}
                <span className="lp-text-flame-gradient font-serif font-normal italic">
                  on your desktop.
                </span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-stone-400 sm:text-lg">
                Open Voxlabs, drop in your manuscript, pick a voice, press render.
                The whole studio is a folder on your machine — and it's already
                there.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <OpenProjectsButton className="px-8 py-4 text-base" />
                <SignInButton className="px-8 py-4 text-base" />
              </div>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-stone-500">
                <span className="flex items-center gap-2">
                  <MonitorSmartphone className="h-4 w-4 text-flame-400/90" />
                  Windows 10/11 · macOS 13+ · Linux
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-flame-400/90" />
                  Your text never leaves your machine
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
