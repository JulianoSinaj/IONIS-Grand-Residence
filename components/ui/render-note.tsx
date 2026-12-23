"use client";

import { useCopy } from "@/components/copy/copy-provider";

/**
 * Says that a picture is a render, on the picture itself. Goes inside every
 * positioned frame that shows the building; `top` is for frames whose foot is
 * covered by a caption or by another picture.
 */
export function RenderNote({ top = false }: { top?: boolean }) {
  const { impression } = useCopy("shell");
  return (
    <p className="render-note" data-top={top || undefined}>
      {impression}
    </p>
  );
}
