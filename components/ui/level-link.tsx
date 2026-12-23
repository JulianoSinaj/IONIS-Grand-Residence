"use client";

import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";
import { visitLevel } from "@/lib/deck";

/** A way into the tower that stops at one floor. `label` is read aloud and names that floor. */
export function LevelLink({ level, label, children }: { level: number; label: string; children: ReactNode }) {
  return (
    <a
      href="#tower"
      className="home-link"
      aria-label={label}
      onClick={(event) => {
        if (visitLevel(level)) event.preventDefault();
      }}
    >
      {children}
      <ArrowDown size={14} strokeWidth={1.75} aria-hidden />
    </a>
  );
}
