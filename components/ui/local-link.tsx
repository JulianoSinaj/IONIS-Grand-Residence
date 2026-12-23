"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/components/copy/copy-provider";
import { pathIn } from "@/lib/languages";

/** A link to one of our own pages that stays in the visitor's language. Write `href` without a prefix. */
export function LocalLink({ href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  return <Link href={pathIn(useLang(), href)} {...rest} />;
}
