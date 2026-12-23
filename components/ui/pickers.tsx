"use client";

import { Combobox } from "@base-ui/react/combobox";
import { Select } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { useMemo } from "react";
import { useCopy, useLang } from "@/components/copy/copy-provider";
import { COUNTRIES, type Country } from "@/lib/countries";

/** Drop-downs for the enquiry form. Their popups carry the light tone, as they leave the section's tree. */

type Shared = {
  /** For the `<label>` that names the control. */
  id?: string;
  /** Also marks the control the form focuses when the value is missing. */
  name: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
};

function Flag({ code }: { code: string }) {
  // Tiny static SVGs: next/image would add nothing here.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="flag" src={`/flags/${code}.svg`} alt="" width={21} height={14} loading="lazy" decoding="async" />;
}

/** Country names in the visitor's language, by code. Missing ones stay in English. */
export type CountryNames = Readonly<Record<string, string>>;

/** "Shqipëri" is also found by "shqiperi". */
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const matches = (country: Country, query: string) => {
  const needle = plain(query.trim());
  return (
    plain(country.label).includes(needle) ||
    country.value.toLowerCase() === needle ||
    country.dial.includes(needle.replace(/^00/, "+"))
  );
};

/** A searchable list of countries with flags: either the dialling prefix or the country itself. */
export function CountryPicker({
  id,
  name,
  value,
  onChange,
  invalid,
  describedBy,
  dial = false,
  optional = false,
  label,
  names,
}: Shared & {
  dial?: boolean;
  /** Not needed to send the form, so a choice can also be taken back. */
  optional?: boolean;
  label: string;
  names: CountryNames;
}) {
  const lang = useLang();
  const copy = useCopy("form");
  const countries = useMemo(
    () =>
      COUNTRIES.map((country) => ({ ...country, label: names[country.value] ?? country.label })).sort((a, b) =>
        a.label.localeCompare(b.label, lang),
      ),
    [names, lang],
  );
  const selected = countries.find((country) => country.value === value) ?? null;

  return (
    <Combobox.Root
      items={countries}
      value={selected}
      onValueChange={(country: Country | null) => onChange(country?.value ?? "")}
      filter={matches}
      name={name}
      autoHighlight
    >
      <Combobox.Trigger
        id={id}
        className={dial ? "picker picker-dial" : "picker"}
        data-field={name}
        aria-label={selected ? `${label}: ${selected.label}${dial ? ` ${selected.dial}` : ""}` : label}
        aria-required={!optional}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      >
        {selected ? (
          <span className="picker-value">
            <Flag code={selected.value} />
            <span>{dial ? selected.dial : selected.label}</span>
          </span>
        ) : (
          <span className="picker-value" />
        )}
        <ChevronDown aria-hidden="true" />
      </Combobox.Trigger>

      <Combobox.Portal>
        <Combobox.Positioner className="picker-positioner" align="start" sideOffset={8} data-tone="light">
          <Combobox.Popup className="picker-popup">
            <Combobox.Input
              className="picker-search"
              placeholder={dial ? copy.searchPrefix : copy.searchCountry}
              aria-label={dial ? copy.searchPrefix : copy.searchCountry}
            />
            {optional ? (
              <Combobox.Clear className="picker-clear" tabIndex={0} aria-label={`${copy.leaveEmpty}: ${label}`}>
                {copy.leaveEmpty}
              </Combobox.Clear>
            ) : null}
            <Combobox.Empty className="picker-none">{copy.noCountry}</Combobox.Empty>
            <Combobox.List className="picker-list" data-lenis-prevent>
              {(country: Country) => (
                <Combobox.Item key={country.value} value={country} className="picker-item">
                  <Flag code={country.value} />
                  <span>{country.label}</span>
                  {dial ? <span className="picker-code">{country.dial}</span> : null}
                  <Combobox.ItemIndicator className="picker-tick">
                    <Check aria-hidden="true" />
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

/** A short list of choices, none picked until the visitor picks one. */
export function ChoicePicker({
  id,
  name,
  value,
  onChange,
  invalid,
  describedBy,
  options,
  labelledBy,
}: Shared & { options: readonly { value: string; label: string }[]; labelledBy: string }) {
  return (
    <Select.Root
      name={name}
      items={options}
      value={value || null}
      onValueChange={(next: string | null) => onChange(next ?? "")}
    >
      <Select.Trigger
        id={id}
        className="picker"
        data-field={name}
        aria-labelledby={labelledBy}
        aria-required="true"
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      >
        <Select.Value className="picker-value" />
        <ChevronDown aria-hidden="true" />
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner
          className="picker-positioner"
          align="start"
          sideOffset={8}
          alignItemWithTrigger={false}
          data-tone="light"
        >
          <Select.Popup className="picker-popup">
            <Select.List className="picker-list" data-lenis-prevent>
              {options.map((option) => (
                <Select.Item key={option.value} value={option.value} className="picker-item">
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator className="picker-tick">
                    <Check aria-hidden="true" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
