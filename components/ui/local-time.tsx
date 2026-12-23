"use client";

import { useSyncExternalStore } from "react";

const clock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Tirane",
});

function everyFewSeconds(notify: () => void) {
  const id = window.setInterval(notify, 5000);
  return () => window.clearInterval(id);
}

/** The time at the building. Empty on the server, where there is no "now". */
export function LocalTime({ className, label }: { className?: string; label: string }) {
  const time = useSyncExternalStore(
    everyFewSeconds,
    () => clock.format(new Date()),
    () => "",
  );
  return (
    <span className={className}>
      {time ? (
        <>
          <span className="sr-only">{label} </span>
          <time>{time}</time>
        </>
      ) : null}
    </span>
  );
}
