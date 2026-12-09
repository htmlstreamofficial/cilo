"use client";

import * as React from "react";

import { Calendar } from "@/components/ui/calendar";

// mode="multiple": every click toggles one more day in or out of the set.
function MultipleCalendar() {
  const [dates, setDates] = React.useState<Date[] | undefined>([]);
  return <Calendar mode="multiple" selected={dates} onSelect={setDates} />;
}

export { MultipleCalendar };
