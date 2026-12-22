"use client";

import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";
import { opening } from "@/lib/opening";

/** The wide cut is 3:2, so it only serves windows at least that wide. */
const WIDE = "(min-aspect-ratio: 3/2)";
const FILM = {
  tall: "/video/residences-climb-tall.mp4",
  wide: "/video/residences-climb-wide.mp4",
};

/**
 * The climb up the facade, laid over the hero's photograph, which is the film's
 * own first frame. The file is made to loop: it rises to the penthouse, comes to
 * rest, and returns to where it began, so the browser restarts it on a picture
 * that stands still. `position` is the photograph's, so the two line up.
 */
export function ResidencesClimb({ position }: { position: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useGSAP(() => {
    const video = ref.current;
    if (!video) return;

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (!window.matchMedia(query.motion).matches || connection?.saveData) return;

    const landscape = window.matchMedia(WIDE);
    const life = new AbortController();
    const { signal } = life;
    let covered = false;
    let resumeAt = 0;

    const play = () => {
      if (signal.aborted || covered || !opening.parted) return;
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
      video.src = landscape.matches ? FILM.wide : FILM.tall;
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
    // Loaded behind the closed curtain: be there already when it opens. Later
    // than that, dissolve in over the photograph.
    video.addEventListener(
      "loadeddata",
      () => {
        if (!opening.parted) video.dataset.ready = "early";
      },
      { signal },
    );
    video.addEventListener("playing", () => (video.dataset.ready ??= "late"), { signal });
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
    const offPart = opening.onPart(play);

    return () => {
      life.abort();
      offPart();
      delete video.dataset.ready;
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  });

  return (
    <video
      ref={ref}
      className="residences-climb"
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
