import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalPage } from "@/components/sections/legal-page";
import { currentCopy } from "@/lib/copy";
import { REFUND_CONFIRMED, REFUND_TERMS } from "@/lib/refund";
import { pageMetadata } from "@/src/lib/metadata";

/** A draft is not for search engines; the finished policy takes the site's own rule. */
export async function generateMetadata(): Promise<Metadata> {
  const words = await pageMetadata("/refund-policy", "refund");
  return REFUND_CONFIRMED ? words : { ...words, robots: { index: false, follow: true } };
}

/** Each figure, or a marked gap where the client has not confirmed one. */
const figures: Record<string, ReactNode> = Object.fromEntries(
  Object.entries(REFUND_TERMS).map(([term, value]) => [
    term,
    value || (
      <mark className="legal-gap" data-term={term} translate="no">
        [PLACEHOLDER]
      </mark>
    ),
  ]),
);

export default async function RefundPolicyPage() {
  const { refund } = await currentCopy();
  return (
    <LegalPage
      id="refund"
      words={refund}
      values={figures}
      note={REFUND_CONFIRMED ? undefined : refund.draft}
      photo={{ src: "/images/renders/penthouse-evening.webp", position: "36% 50%" }}
    />
  );
}
