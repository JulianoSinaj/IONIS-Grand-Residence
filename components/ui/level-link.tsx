"use client";

import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";
import { visitLevel } from "@/lib/deck";

/** A way into the tower that stops at one floor. */
export function LevelLink({ level, children }: { level: number; children: ReactNode }) {
  return (
    <a
      href="#tower"
      className="home-link"
      onClick={(event) => {
        if (visitLevel(level)) event.preventDefault();
      }}
    >
      {children}
      <ArrowDown size={14} strokeWidth={1.75} aria-hidden />
    </a>
  );
}
