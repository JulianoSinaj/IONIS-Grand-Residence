"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";

/** Kept in step with `amenities.css`: each file belongs to its own framing. */
const WIDE = "(min-width: 64rem) and (min-aspect-ratio: 5/4)";
const PHONE = "(max-width: 40rem)";
const film = () => {
  if (window.matchMedia(WIDE).matches) return "/video/pool-sunset-wide.mp4";
  return window.matchMedia(PHONE).matches
    ? "/video/pool-sunset-mobile.mp4"
    : "/video/pool-sunset.mp4";
};

/**
 * The water of the hero's photograph, moving. Only the water: the loop is cut
 * along the pool's edge in `amenities.css`, and the rest stays the still
 * picture. The file closes on itself, so the browser's own `loop` is enough.
 */
export function PoolWater() {
  const ref = useRef<HTMLVideoElement>(null);

  useGSAP(() => {
    const video = ref.current;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (!video || connection?.saveData) return;

    // Nothing is downloaded before the first `play()`, so never under reduced motion.
    gsap.matchMedia().add(query.motion, () => {
      const life = new AbortController();
      const { signal } = life;
      video.src = film();
      let seen = window.scrollY < window.innerHeight;

      const flow = () => {
        if (signal.aborted) return;
        if (!seen) return video.pause();
        // Low-power mode refuses to start a film by itself. The photograph
        // stays, and the first tap or key anywhere starts the water.
        video.play().catch((reason: unknown) => {
          if (!(reason instanceof DOMException) || reason.name !== "NotAllowedError") return;
          for (const gesture of ["touchend", "click", "keydown"]) {
            window.addEventListener(gesture, flow, { once: true, passive: true, signal });
          }
        });
      };

      // The chapters slide over the hero: water nobody sees stands still.
      ScrollTrigger.create({
        start: -1,
        end: () => window.innerHeight,
        onToggle: ({ isActive }) => {
          seen = isActive;
          flow();
        },
      });
      // Phones pause a film when the tab or the app is left.
      document.addEventListener("visibilitychange", () => !document.hidden && flow(), { signal });
      // A window dragged across the breakpoint takes the other framing's water.
      window.matchMedia(WIDE).addEventListener(
        "change",
        () => {
          delete video.dataset.ready;
          video.src = film();
          flow();
        },
        { signal },
      );
      flow();

      return () => {
        life.abort();
        video.pause();
        delete video.dataset.ready;
        video.removeAttribute("src");
        video.load();
      };
    });
  });

  return (
    <video
      ref={ref}
      className="pool-water"
      muted
      loop
      playsInline
      preload="none"
      onPlaying={(event) => {
        event.currentTarget.dataset.ready = "";
      }}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      disableRemotePlayback
    />
  );
}
