import { motion, type Easing, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "./cn";

export const EASE: Easing = [0.22, 1, 0.36, 1];

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/** Single scroll-reveal block with an optional delay. */
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

/** Container whose motion children (using fadeUpItem) stagger in on scroll. */
export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

/** A motion child for use inside <Stagger>. */
export function Item({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-flame-400/70" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-flame-300/90">
        {children}
      </span>
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-flame-400/70" />
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.03em] text-stone-100 sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-pretty text-base leading-relaxed text-stone-400 sm:text-lg">
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function Divider() {
  return (
    <div
      aria-hidden
      className={cn("h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent")}
    />
  );
}
