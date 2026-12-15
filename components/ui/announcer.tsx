"use client";

import { useEffect, useRef, useState } from "react";

/** Speaks a changing fact once it has stopped changing. Silent on first render. */
export function Announcer({ text, rest = 700 }: { text: string; rest?: number }) {
  const [spoken, setSpoken] = useState("");
  const heard = useRef(text);

  useEffect(() => {
    if (heard.current === text) return;
    const timer = setTimeout(() => {
      heard.current = text;
      setSpoken(text);
    }, rest);
    return () => clearTimeout(timer);
  }, [text, rest]);

  return (
    <p className="sr-only" aria-live="polite">
      {spoken}
    </p>
  );
}
