import type { Status } from "@/lib/building";

/**
 * Availability as a shape, so it reads without color: a ring with a center dot,
 * a half-filled disc, a crossed ring. Always set next to its word.
 */
export function StatusMark({ status, className }: { status: Status; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`status-mark ${className ?? ""}`}
      data-status={status}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="8" cy="8" r="6" />
      {status === "available" ? <circle cx="8" cy="8" r="2.6" fill="currentColor" stroke="none" /> : null}
      {status === "reserved" ? (
        <path d="M8 2a6 6 0 0 1 0 12Z" fill="currentColor" stroke="none" />
      ) : null}
      {status === "sold" ? <path d="M3.9 12.1 12.1 3.9" /> : null}
    </svg>
  );
}
