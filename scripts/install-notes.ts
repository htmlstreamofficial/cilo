// What a block needs from the app around it, derived from its source at the static build and
// shipped as `docs`: the shadcn CLI prints it on `add`.
const TOASTER_NOTE =
  "Calls toast() from sonner: render shadcn's <Toaster /> once in your root layout (from your sonner component), or the toasts never show.";

const BASE_TOASTER_NOTE =
  "Calls toast.add() from shadcn's toast: render its <Toaster /> once in your root layout, or the toasts never show.";

export function installNotes(source: string): string[] {
  const notes: string[] = [];
  if (/from "sonner"/.test(source) && !/<Toaster\b/.test(source))
    notes.push(TOASTER_NOTE);
  if (
    /from "@\/components\/ui\/toast"/.test(source) &&
    /\btoast\.add\(/.test(source) &&
    !/<Toaster\b/.test(source)
  )
    notes.push(BASE_TOASTER_NOTE);

  return notes;
}
