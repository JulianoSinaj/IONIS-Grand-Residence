"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";

const INTERACTIVE = "a, button, label, [role=slider], [role=switch], [data-cursor]";
const NATIVE = "input, textarea, select, [data-cursor=native]";

/**
 * A surveyor's crosshair. The cross sits exactly on the pointer; the ring trails
 * it. Fine pointers only, and the system cursor returns over form fields.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add(`${query.hover} and ${query.motion}`, () => {
        const cross = root.querySelector<HTMLElement>(".cursor-cross");
        const ring = root.querySelector<HTMLElement>(".cursor-ring");
        if (!cross || !ring) return;

        const crossX = gsap.quickSetter(cross, "x", "px");
        const crossY = gsap.quickSetter(cross, "y", "px");
        const ringX = gsap.quickTo(ring, "x", { duration: 0.4, ease: "touch" });
        const ringY = gsap.quickTo(ring, "y", { duration: 0.4, ease: "touch" });
        let shown = false;

        const move = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const { clientX: x, clientY: y } = event;
          crossX(x);
          crossY(y);
          if (!shown) {
            shown = true;
            gsap.set(ring, { x, y });
            root.dataset.shown = "true";
            document.documentElement.classList.add("has-cursor");
          }
          ringX(x);
          ringY(y);

          const under = event.target instanceof Element ? event.target : null;
          const native = under?.closest(NATIVE);
          const target = under?.closest<HTMLElement>(INTERACTIVE);
          root.dataset.state = native
            ? "native"
            : (target?.dataset.cursor ?? (target ? "link" : "idle"));
          root.dataset.tone = under?.closest<HTMLElement>("[data-tone]")?.dataset.tone ?? "dark";
        };
        const press = () => (root.dataset.pressed = "true");
        const lift = () => (root.dataset.pressed = "false");
        const leave = () => {
          shown = false;
          root.dataset.shown = "false";
        };

        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("pointerdown", press, { passive: true });
        window.addEventListener("pointerup", lift, { passive: true });
        document.documentElement.addEventListener("pointerleave", leave);
        return () => {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerdown", press);
          window.removeEventListener("pointerup", lift);
          document.documentElement.removeEventListener("pointerleave", leave);
          document.documentElement.classList.remove("has-cursor");
        };
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="cursor" data-shown="false" data-state="idle" aria-hidden="true">
      <span className="cursor-ring">
        <i />
      </span>
      <span className="cursor-cross">
        <i />
      </span>
    </div>
  );
}
