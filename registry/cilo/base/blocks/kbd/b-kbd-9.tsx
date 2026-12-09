import { Kbd } from "@/components/ui/kbd";

type Key = { label: string; name?: string };

// Each row lists alternatives, not a chord: separate keys joined by a
// visible "or", never one KbdGroup.
const SHORTCUTS: { keys: Key[]; action: string }[] = [
  {
    keys: [
      { label: "↑", name: "Up arrow" },
      { label: "↓", name: "Down arrow" },
    ],
    action: "Move through the list",
  },
  { keys: [{ label: "Home" }, { label: "End" }], action: "Jump to either end" },
  { keys: [{ label: "Space" }, { label: "Enter" }], action: "Choose the item" },
  { keys: [{ label: "Esc" }], action: "Close the list" },
];

// The caption names where the keys work, since none of them is global.
function KbdShortcutList() {
  return (
    <figure className="flex flex-col gap-3 text-sm">
      <figcaption className="font-medium">In the results list</figcaption>
      <dl className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3">
        {SHORTCUTS.map(({ keys, action }) => (
          <div key={action} className="contents">
            <dt className="flex items-center gap-1">
              {keys.map((key, index) => (
                <span key={key.label} className="contents">
                  {index > 0 && (
                    <span className="text-muted-foreground">or</span>
                  )}
                  <Kbd>
                    {key.name ? (
                      <>
                        <span aria-hidden="true">{key.label}</span>
                        <span className="sr-only">{key.name}</span>
                      </>
                    ) : (
                      key.label
                    )}
                  </Kbd>
                </span>
              ))}
            </dt>
            <dd className="text-muted-foreground">{action}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export { KbdShortcutList };
