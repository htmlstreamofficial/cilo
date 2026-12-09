"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const TODAY = { year: 2026, month: 8 };

// The joined group steps the period; the title it controls is a polite live
// region, so a screen reader hears the new month after each press.
function PeriodNavigator() {
  const [month, setMonth] = React.useState(TODAY);
  const title = `${MONTHS[month.month]} ${month.year}`;

  function step(by: number) {
    setMonth(({ year, month }) => {
      const index = year * 12 + month + by;

      return { year: Math.floor(index / 12), month: index % 12 };
    });
  }

  return (
    <div className="flex items-center gap-3">
      <h2 aria-live="polite" className="min-w-36 font-medium">
        {title}
      </h2>
      <ButtonGroup aria-label="Period">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous month"
          onClick={() => step(-1)}
        >
          <IconPlaceholder
            lucide="ChevronLeftIcon"
            tabler="IconChevronLeft"
            hugeicons="ArrowLeft01Icon"
            phosphor="CaretLeftIcon"
            remixicon="RiArrowLeftSLine"
          />
        </Button>
        <Button variant="outline" onClick={() => setMonth(TODAY)}>
          Today
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next month"
          onClick={() => step(1)}
        >
          <IconPlaceholder
            lucide="ChevronRightIcon"
            tabler="IconChevronRight"
            hugeicons="ArrowRight01Icon"
            phosphor="CaretRightIcon"
            remixicon="RiArrowRightSLine"
          />
        </Button>
      </ButtonGroup>
    </div>
  );
}

export { PeriodNavigator };
