import { type NextRequest, NextResponse } from "next/server";
import { CHOICE_COOKIE, FALLBACK, isLang, langFor, MAIN, openLangs, pathIn } from "@/lib/languages";

/** Search engines, AI crawlers and link previews read the address they asked for. ("Cubot" is a phone.) */
const MACHINE =
  /(?<!cu)bot|crawl|spider|slurp|inspectiontool|googleother|facebookexternal|facebookcatalog|whatsapp\/|preview|lighthouse/i;

const YEAR = 60 * 60 * 24 * 365;

function send(request: NextRequest, path: string) {
  const url = request.nextUrl.clone();
  url.pathname = path;
  const response = NextResponse.redirect(url, 307);
  // The answer depends on who asks, so nobody may keep it for someone else.
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

/**
 * Albanian lives at addresses without a prefix and is served from /sq. Someone
 * arriving there from outside goes to the language they once picked, or to
 * their country's. The country comes from Vercel; without it nobody is moved.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first, ...rest] = pathname.split("/");

  // "/al" and "/sq" typed by hand: a clear wish for Albanian.
  if (first === MAIN || first === "al") {
    const response = send(request, `/${rest.join("/")}`);
    response.cookies.set(CHOICE_COOKIE, MAIN, { path: "/", maxAge: YEAR, sameSite: "lax" });
    return response;
  }
  const open = openLangs();
  if (isLang(first)) {
    // A translation still waiting for its check sends its readers to the same page in English.
    return open.includes(first)
      ? NextResponse.next()
      : send(request, pathIn(FALLBACK, `/${rest.join("/")}`));
  }

  const { headers, cookies } = request;
  const arriving = headers.get("sec-fetch-site") !== "same-origin";
  if (arriving && !MACHINE.test(headers.get("user-agent") ?? "")) {
    const chosen = cookies.get(CHOICE_COOKIE)?.value;
    const country = headers.get("x-vercel-ip-country");
    const lang =
      isLang(chosen) && open.includes(chosen)
        ? chosen
        : country
          ? langFor(country, headers.get("accept-language"))
          : MAIN;
    if (lang !== MAIN) return send(request, pathIn(lang, pathname));
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${MAIN}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: not the form's endpoint, Next's own files, or anything with an extension.
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
