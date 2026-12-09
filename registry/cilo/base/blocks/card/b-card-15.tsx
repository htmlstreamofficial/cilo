"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const NOTICES = [
  { id: "payout", title: "Payout scheduled", detail: "$1,240 arrives Oct 15" },
  {
    id: "stock",
    title: "Low stock on Stoneware mug",
    detail: "4 left, 11 sold this week",
  },
  { id: "reviews", title: "3 reviews to answer", detail: "Oldest from Oct 9" },
];

type FocusTarget = { id: string; on: "undo" | "dismiss" } | null;

// Dismiss leaves a line with Undo where the card was, so recovery outlives any toast;
// focus moves to Undo, and Undo hands it back to the restored card's Dismiss.
function DismissWithUndoCards() {
  const [hidden, setHidden] = React.useState<Set<string>>(() => new Set());
  const [focusTarget, setFocusTarget] = React.useState<FocusTarget>(null);
  const buttons = React.useRef(new Map<string, HTMLButtonElement>());

  React.useEffect(() => {
    if (focusTarget)
      buttons.current.get(`${focusTarget.on}:${focusTarget.id}`)?.focus();
  }, [focusTarget]);

  const toggle = (id: string, hide: boolean) => {
    setHidden((current) => {
      const next = new Set(current);
      if (hide) next.add(id);
      else next.delete(id);
      return next;
    });
    setFocusTarget({ id, on: hide ? "undo" : "dismiss" });
  };

  const register = (key: string) => (el: HTMLButtonElement | null) => {
    if (el) buttons.current.set(key, el);
    else buttons.current.delete(key);
  };

  return (
    <ul aria-label="Notices" className="flex w-full max-w-sm flex-col gap-3">
      {NOTICES.map((n) => (
        <li key={n.id}>
          {hidden.has(n.id) ? (
            <div className="flex items-center justify-between gap-4 rounded-lg border border-dashed px-4 py-2 text-sm text-muted-foreground">
              <span>Hidden: {n.title}</span>
              <Button
                ref={register(`undo:${n.id}`)}
                variant="outline"
                size="sm"
                onClick={() => toggle(n.id, false)}
              >
                Undo
              </Button>
            </div>
          ) : (
            <Card size="sm">
              <CardHeader>
                <CardTitle>{n.title}</CardTitle>
                <CardDescription>{n.detail}</CardDescription>
                <CardAction>
                  <Button
                    ref={register(`dismiss:${n.id}`)}
                    variant="outline"
                    size="sm"
                    aria-label={`Dismiss ${n.title}`}
                    onClick={() => toggle(n.id, true)}
                  >
                    Dismiss
                  </Button>
                </CardAction>
              </CardHeader>
            </Card>
          )}
        </li>
      ))}
    </ul>
  );
}

export { DismissWithUndoCards };
