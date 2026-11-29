import { ShieldCheck } from "lucide-react";
import { Logo } from "@/components/Logo";
import Link from "next/link";

const LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "Voices", href: "/voices" },
  { label: "Clone a voice", href: "/voices/clone" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <div className="flex items-center gap-3">
          <Logo className="h-7 w-auto" />
          <p className="text-xs text-stone-600">© 2026 Voxlabs</p>
        </div>

        <p className="flex items-center gap-2 text-xs text-stone-500">
          <ShieldCheck className="h-3.5 w-3.5 text-flame-400/80" aria-hidden />
          Your manuscripts never leave your machine.
        </p>

        <nav className="flex items-center gap-6">
          {LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-sm text-stone-500 transition-colors duration-200 hover:text-stone-100"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
