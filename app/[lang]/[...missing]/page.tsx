import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { currentCopy } from "@/lib/copy";

export async function generateMetadata(): Promise<Metadata> {
  const { missing } = await currentCopy();
  return { title: missing.join(""), robots: { index: false } };
}

/** Any other address: `not-found.tsx` inside the site's own frame, in the visitor's language. */
export default function MissingPage() {
  notFound();
}
