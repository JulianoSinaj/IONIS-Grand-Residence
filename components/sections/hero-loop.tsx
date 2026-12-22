"use client";

import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";

type HeroLoopProps = {
  tall: string;
  wide: string;
  /** Media query for the windows the wide cut serves. */
  wideFrom: string;
  /** The photograph's own position, so the two line up. */
  position: string;
};

/**
 * A film laid over the hero's photograph, which is its own first frame. The
 * files are made to loop, so the browser's own `loop` is enough.
 */
export function HeroLoop({ tall, wide, wideFrom, position }: HeroLoopProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useGSAP(() => {
    const video = ref.current;
    if (!video) return;

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (!window.matchMedia(query.motion).matches || connection?.saveData) return;

    const landscape = window.matchMedia(wideFrom);
    const life = new AbortController();
    const { signal } = life;
    let covered = false;
    let resumeAt = 0;

    const play = () => {
      if (signal.aborted || covered) return;
      // Low-power mode refuses to start a film by itself. The photograph
      // stays, and the first tap or key anywhere starts it.
      video.play().catch((reason: unknown) => {
        if (signal.aborted || !(reason instanceof DOMException)) return;
        if (reason.name !== "NotAllowedError") return;
        for (const gesture of ["touchend", "click", "keydown"]) {
          window.addEventListener(gesture, play, { once: true, passive: true, signal });
        }
      });
    };

    const load = () => {
      resumeAt = video.currentTime;
      delete video.dataset.ready;
      video.src = landscape.matches ? wide : tall;
      video.load();
    };

    video.addEventListener(
      "loadedmetadata",
      () => {
        if (resumeAt > 0) video.currentTime = resumeAt;
        play();
      },
      { signal },
    );
    video.addEventListener("playing", () => (video.dataset.ready = ""), { signal });
    // A phone rotated, or a window dragged from upright to wide.
    landscape.addEventListener("change", load, { signal });
    // Phones pause a film when the tab or the app is left.
    document.addEventListener(
      "visibilitychange",
      () => {
        if (!document.hidden) play();
      },
      { signal },
    );

    // The hero is sticky, so it never leaves the screen: it is covered. No
    // film is decoded under the chapters.
    ScrollTrigger.create({
      trigger: video.closest(".hero"),
      start: "top top",
      end: "bottom top",
      onLeave: () => {
        covered = true;
        video.pause();
      },
      onEnterBack: () => {
        covered = false;
        play();
      },
    });

    load();

    return () => {
      life.abort();
      delete video.dataset.ready;
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  });

  return (
    <video
      ref={ref}
      className="hero-loop"
      style={{ objectPosition: position }}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      disableRemotePlayback
    />
  );
}
