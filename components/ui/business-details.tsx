"use client";

import type { ReactNode } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { phoneUrl, siteConfig } from "@/src/lib/site-config";

/** A detail from the config, or a marked gap while it is still "[IN_BRACKETS]". */
export function LegalDetail({ value, href }: { value: string; href?: string }): ReactNode {
  if (/^\[.*\]$/.test(value)) {
    return (
      <mark className="legal-gap" translate="no">
        {value}
      </mark>
    );
  }
  return href ? <a href={href}>{value}</a> : value;
}

/**
 * The company behind the site: name, tax number, registered address, email and
 * phone. Every value comes from `siteConfig.legal`; one left empty has no row.
 */
export function BusinessDetails({ className }: { className: string }) {
  const { company } = useCopy("shell");
  const { entity, taxId, address, email, phone } = siteConfig.legal;
  const rows = [
    { term: company.name, value: entity },
    { term: company.taxId, value: taxId },
    { term: company.address, value: address },
    { term: company.email, value: email, href: `mailto:${email}` },
    { term: company.phone, value: phone, href: phoneUrl(phone) },
  ].filter(({ value }) => value);
  return (
    <dl className={className}>
      {rows.map(({ term, value, href }) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>
            <LegalDetail value={value} href={href} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
