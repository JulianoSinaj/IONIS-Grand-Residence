import type { ReactNode } from "react";
import { CopyProvider } from "@/components/copy/copy-provider";
import { COPY, currentLang } from "@/lib/copy";
import type { Chapter, Copy } from "@/lib/copy/en";

/** Sends the browser the named chapters, in the page's language, and nothing else. */
export async function Chapters({ of, children }: { of: readonly Chapter[]; children: ReactNode }) {
  const lang = await currentLang();
  const copy = Object.fromEntries(of.map((name) => [name, COPY[lang][name]])) as Partial<Copy>;
  return (
    <CopyProvider lang={lang} copy={copy}>
      {children}
    </CopyProvider>
  );
}
