"use client";

import { Calendar } from "@/components/ui/calendar";

function CalendarCaption() {
  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      className="rounded-lg border"
    />
  );
}

export { CalendarCaption };
