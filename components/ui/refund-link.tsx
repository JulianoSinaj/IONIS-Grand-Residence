"use client";

import { useCopy } from "@/components/copy/copy-provider";
import { LocalLink } from "@/components/ui/local-link";

/** Beside a button that starts an inquiry. `newTab` keeps a half-filled form open. */
export function RefundLink({ newTab = false, className = "" }: { newTab?: boolean; className?: string }) {
  const { refund } = useCopy("shell");
  return (
    <LocalLink
      href="/refund-policy"
      className={`quiet-link ${className}`}
      {...(newTab ? { target: "_blank", prefetch: false } : {})}
    >
      {refund}
    </LocalLink>
  );
}
