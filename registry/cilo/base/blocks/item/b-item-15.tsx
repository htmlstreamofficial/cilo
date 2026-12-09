"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

// A fixed "today" keeps which card has expired the same on the server and client.
const THIS_MONTH = { month: 10, year: 26 };

const CARDS = [
  {
    id: "visa",
    name: "Visa ending 4242",
    expiry: "08/28",
    month: 8,
    year: 28,
  },
  {
    id: "mastercard",
    name: "Mastercard ending 4444",
    expiry: "11/27",
    month: 11,
    year: 27,
  },
  {
    id: "amex",
    name: "American Express ending 0005",
    expiry: "03/25",
    month: 3,
    year: 25,
  },
];

function hasExpired(card: (typeof CARDS)[number]) {
  return (
    card.year < THIS_MONTH.year ||
    (card.year === THIS_MONTH.year && card.month < THIS_MONTH.month)
  );
}

// Each usable card offers its own Set as default; the badge moves, focus goes
// to the chosen row's name, and an expired card says why it can't be chosen.
function DefaultChoiceItems() {
  const [defaultId, setDefaultId] = React.useState("visa");
  const [message, setMessage] = React.useState("");
  const titles = React.useRef(new Map<string, HTMLDivElement>());

  // A real app saves this on the server first and keeps the old default if that fails.
  function makeDefault(card: (typeof CARDS)[number]) {
    setDefaultId(card.id);
    setMessage(`${card.name} is now your default card.`);
    titles.current.get(card.id)?.focus();
  }

  return (
    <div className="w-full max-w-md">
      <ItemGroup aria-label="Saved cards">
        {CARDS.map((card) => {
          const expired = hasExpired(card);

          return (
            <Item key={card.id} role="listitem" variant="outline">
              <ItemMedia variant="icon">
                <IconPlaceholder
                  lucide="CreditCardIcon"
                  hugeicons="CreditCardIcon"
                  phosphor="CreditCardIcon"
                  tabler="IconCreditCard"
                  remixicon="RiBankCardLine"
                />
              </ItemMedia>
              <ItemContent>
                <ItemTitle
                  ref={(node) => {
                    if (node) titles.current.set(card.id, node);
                    else titles.current.delete(card.id);
                  }}
                  tabIndex={-1}
                >
                  {card.name}
                </ItemTitle>
                <ItemDescription>
                  {expired
                    ? `Expired ${card.expiry} · can't be the default until it's updated`
                    : `Expires ${card.expiry}`}
                </ItemDescription>
              </ItemContent>
              {!expired && (
                <ItemActions>
                  {card.id === defaultId ? (
                    <Badge variant="secondary">Default</Badge>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      aria-label={`Set as default: ${card.name}`}
                      onClick={() => makeDefault(card)}
                    >
                      Set as default
                    </Button>
                  )}
                </ItemActions>
              )}
            </Item>
          );
        })}
      </ItemGroup>
      <p role="status" className="sr-only">
        {message}
      </p>
    </div>
  );
}

export { DefaultChoiceItems };
