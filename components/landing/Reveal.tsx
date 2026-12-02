import { createContext, useContext, type RefObject } from "react";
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

/**
 * The app shell scrolls the landing page inside a nested `overflow-auto` div,
 * not the window. IntersectionObserver-based reveals (framer-motion's
 * `whileInView` / `useInView`) default to the window as root, so they never
 * fired for below-fold content. We expose the actual scroller through this
 * context and pass it as `root` to every in-view observer.
 */
export const ScrollRootContext = createContext<RefObject<Element | null> | null>(null);

export function useScrollRoot() {
  return useContext(ScrollRootContext);
}

/** viewport option carrying the custom scroll root when available. */
export function inViewOpts(overrides: { margin?: string; amount?: "some" | "all" | number } = {}) {
  const root = useScrollRoot();
  return { once: true, ...overrides, ...(root ? { root } : {}) };
}

/** Single scroll-reveal block with an optional delay. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const variants: Variants = {
    hidden: { opacity: 0, y },
    show: (d: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, delay: d, ease: EASE },
    }),
  };
  return (
    <motion.div
      className={className}
      variants={variants}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={inViewOpts({ margin: "-70px" })}
    >
      {children}
    </motion.div>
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
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={inViewOpts({ margin: "-70px" })}
    >
      {children}
    </motion.div>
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
    <motion.div className={className} variants={fadeUpItem}>
      {children}
    </motion.div>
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
