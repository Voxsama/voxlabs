import { FolderOpen, LogIn } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "./cn";

export function OpenProjectsButton({
  className,
  children = "Open projects",
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Link href="/projects" className={cn("lp-btn-primary", className)}>
      <FolderOpen className="h-[1.05em] w-[1.05em]" strokeWidth={2.2} aria-hidden />
      <span>{children}</span>
    </Link>
  );
}

export function SignInButton({ className }: { className?: string }) {
  return (
    <Link href="/login" className={cn("lp-btn-ghost group", className)}>
      <LogIn className="h-4 w-4 text-stone-400 transition-colors duration-200 group-hover:text-flame-300" aria-hidden />
      <span>Sign in</span>
    </Link>
  );
}
