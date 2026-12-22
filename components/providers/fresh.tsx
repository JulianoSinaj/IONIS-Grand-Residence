"use client";

import { Fragment, useLayoutEffect, useState, type ReactNode } from "react";

/**
 * Next keeps a page you leave alive but hidden (Cache Components), so it would
 * come back with its floor, open answer and played entrances. Renewing the key
 * as it is hidden makes the next visit a first visit. Wrap each page in it.
 */
export function Fresh({ children }: { children: ReactNode }) {
  const [visit, setVisit] = useState(0);

  useLayoutEffect(() => () => setVisit((n) => n + 1), []);

  return <Fragment key={visit}>{children}</Fragment>;
}
