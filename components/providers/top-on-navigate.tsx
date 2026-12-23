"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { pathWithoutLang } from "@/lib/languages";
import { scrollToTop } from "@/lib/scroll";

/**
 * Every change of page starts at the hero, Back and Forward included: the
 * browser's own restoration is off (see the boot script in the root layout).
 */
export function TopOnNavigate() {
  const pathname = pathWithoutLang(usePathname());
  const shown = useRef(pathname);

  useLayoutEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    scrollToTop();
  }, [pathname]);

  return null;
}
