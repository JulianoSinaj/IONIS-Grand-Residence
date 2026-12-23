import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "./lab.css";

export const metadata: Metadata = {
  title: "Lab · Choose your altitude",
  robots: { index: false, follow: false },
};

/** A drawing board beside the site, not a page of it: it never ships. */
export default function AltitudeLab({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main id="content" className="alt-page" tabIndex={-1}>
      {children}
    </main>
  );
}
