"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { duration, ease } from "./motion";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase);

for (const [name, curve] of Object.entries(ease)) {
  CustomEase.create(name, curve.join(","));
}

gsap.defaults({ ease: "architecturalReveal", duration: duration.reveal });

// Mobile browser bars change the viewport height mid-scroll; re-measuring then
// would make every scrubbed layer jump.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, useGSAP };
