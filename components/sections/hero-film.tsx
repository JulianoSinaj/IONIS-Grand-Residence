"use client";

import { Pause, Play } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { query } from "@/lib/motion";
import { opening } from "@/lib/opening";

type Cut = { from: number; to: number };
type Film = {
  src: string;
  /** The first pass opens on the shot that matches the poster. */
  first: Cut;
  loop: Cut;
  /** Rest on the last frame before dissolving back, in ms. */
  hold: number;
};

const PHONE = "(max-width: 40rem) and (orientation: portrait)";

const FILMS: Record<"phone" | "wide", Film> = {
  // The studio's phone film runs 60s with title cards; these are its clean
  // chapters: door plate, lobby, lift, then the tower over the marina.
  phone: {
    src: "/video/hero-mobile.mp4",
    first: { from: 44.62, to: 47.64 },
    loop: { from: 35.26, to: 47.64 },
    hold: 0,
  },
  // One unbroken take from the brass plate to the pool at dusk.
  wide: {
    src: "/video/hero.mp4",
    first: { from: 0, to: 7.78 },
    loop: { from: 0, to: 7.78 },
    hold: 2600,
  },
};

const DISSOLVE_MS = 1400;

/**
 * The hero's picture plane: a poster (children) with the film over it.
 * The film loops with a dissolve instead of a hard cut: the last frame is held
 * on a canvas while the video rewinds underneath it.
 */
export function HeroFilm({ children }: { children: ReactNode }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);
  const onScreen = useRef(true);
  const [status, setStatus] = useState<"off" | "playing" | "paused">("off");

  const play = useCallback(() => {
    const video = videoRef.current;
    if (!video || paused.current || !onScreen.current) return;
    video.play().then(
      () => setStatus("playing"),
      // Low-power mode or a strict autoplay policy: keep the poster, offer play.
      () => setStatus("paused"),
    );
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (!window.matchMedia(query.motion).matches || connection?.saveData) return;

    const film = FILMS[window.matchMedia(PHONE).matches ? "phone" : "wide"];
    let cut = film.first;
    let frame = 0;
    let timer = 0;
    let rewinding = false;

    const rewind = () => {
      rewinding = true;
      video.pause();
      const paint = canvas.getContext("2d");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      paint?.drawImage(video, 0, 0);
      canvas.style.transition = "none";
      canvas.style.opacity = "1";

      timer = window.setTimeout(() => {
        cut = film.loop;
        video.addEventListener(
          "seeked",
          () => {
            rewinding = false;
            play();
            canvas.style.transition = `opacity ${DISSOLVE_MS}ms var(--ease-curtain)`;
            canvas.style.opacity = "0";
          },
          { once: true },
        );
        video.currentTime = film.loop.from;
      }, film.hold);
    };

    const watch = () => {
      frame = requestAnimationFrame(watch);
      if (!rewinding && !video.paused && video.currentTime >= cut.to) rewind();
    };

    const ready = () => {
      video.currentTime = film.first.from;
      opening.onPart(play);
      frame = requestAnimationFrame(watch);
    };
    // Loaded behind the closed curtain: be there already when it opens. Later
    // than that, dissolve in over the poster.
    const arrive = () => {
      if (!opening.parted) video.dataset.ready = "early";
    };
    const reveal = () => {
      video.dataset.ready ??= "late";
    };

    video.addEventListener("loadedmetadata", ready, { once: true });
    video.addEventListener("seeked", arrive, { once: true });
    video.addEventListener("playing", reveal, { once: true });
    video.src = film.src;
    video.load();

    const sight = new IntersectionObserver(([entry]) => {
      onScreen.current = entry.isIntersecting;
      if (entry.isIntersecting) {
        if (opening.parted && !rewinding && video.dataset.ready) play();
      } else {
        video.pause();
      }
    });
    sight.observe(video);

    return () => {
      sight.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      video.removeEventListener("loadedmetadata", ready);
      video.removeEventListener("seeked", arrive);
      video.removeEventListener("playing", reveal);
      delete video.dataset.ready;
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [play]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (status === "playing") {
      paused.current = true;
      video.pause();
      setStatus("paused");
    } else {
      paused.current = false;
      play();
    }
  }

  return (
    <>
      <div className="hero-depth">
        <div className="hero-intro">
          <div className="hero-frame">
            {children}
            <video
              ref={videoRef}
              className="hero-video"
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
              disablePictureInPicture
              disableRemotePlayback
            />
            <canvas ref={canvasRef} className="hero-video hero-last-frame" aria-hidden="true" />
          </div>
        </div>
      </div>
      {status === "off" ? null : (
        <button
          type="button"
          className="hero-toggle icon-button glass backdrop-blur-xl"
          onClick={toggle}
          aria-label={status === "playing" ? "Pause film" : "Play film"}
        >
          {status === "playing" ? (
            <Pause size={16} strokeWidth={1.5} aria-hidden />
          ) : (
            <Play size={16} strokeWidth={1.5} aria-hidden />
          )}
        </button>
      )}
    </>
  );
}
