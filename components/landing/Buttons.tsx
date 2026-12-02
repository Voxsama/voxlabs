"use client";
import { FolderOpen, LogIn } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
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

/** "Sign in" link, shown only to signed-out visitors — hidden once a session exists. */
export function SignInButton({ className }: { className?: string }) {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    // Public endpoint: 200 with the user for a valid session, 401 otherwise.
    fetch("/api/auth/me")
      .then((r) => setSignedIn(r.status === 200))
      .catch(() => {});
  }, []);
  if (signedIn) return null;
  return (
    <Link href="/login" className={cn("lp-btn-ghost group", className)}>
      <LogIn className="h-4 w-4 text-stone-400 transition-colors duration-200 group-hover:text-flame-300" aria-hidden />
      <span>Sign in</span>
    </Link>
  );
}
