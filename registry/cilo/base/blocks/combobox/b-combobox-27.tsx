"use client";

import * as React from "react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

type Currency = { code: string; name: string; symbol: string };

const CURRENCIES: Currency[] = [
  { code: "BRL", name: "Brazilian real", symbol: "R$" },
  { code: "CZK", name: "Czech koruna", symbol: "Kč" },
  { code: "DKK", name: "Danish krone", symbol: "kr" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "ISK", name: "Icelandic króna", symbol: "kr" },
  { code: "JPY", name: "Japanese yen", symbol: "¥" },
  { code: "NOK", name: "Norwegian krone", symbol: "kr" },
  { code: "GBP", name: "Pound sterling", symbol: "£" },
  { code: "SEK", name: "Swedish krona", symbol: "kr" },
  { code: "CHF", name: "Swiss franc", symbol: "CHF" },
  { code: "USD", name: "US dollar", symbol: "$" },
];

// Case and accents never decide a match, so "krona" also finds "króna".
function fold(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

// A match counts on the name, the code or the symbol, all shown in the row,
// so a hit is never on something hidden. Results keep the list's order.
function matches(currency: Currency, query: string) {
  const q = fold(query.trim());

  return [currency.name, currency.code, currency.symbol].some((field) =>
    fold(field).includes(q),
  );
}

function CodeOrNameCombobox() {
  const id = React.useId();

  return (
    <Field className="w-72">
      <FieldLabel htmlFor={id}>Currency</FieldLabel>
      <Combobox<Currency>
        items={CURRENCIES}
        filter={matches}
        itemToStringLabel={(currency) => currency.name}
        isItemEqualToValue={(a, b) => a.code === b.code}
      >
        <ComboboxInput id={id} placeholder="Name, code or symbol" />
        <ComboboxContent>
          <ComboboxEmpty>No currencies found.</ComboboxEmpty>
          <ComboboxList>
            {(currency: Currency) => (
              <ComboboxItem key={currency.code} value={currency}>
                <span className="flex-1">{currency.name}</span>
                <span className="text-xs text-muted-foreground">
                  {currency.code} · {currency.symbol}
                </span>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>Try “eur”, “€” or “krona”.</FieldDescription>
    </Field>
  );
}

export { CodeOrNameCombobox };
