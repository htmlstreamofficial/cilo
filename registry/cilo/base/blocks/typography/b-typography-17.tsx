import { cn } from "@/lib/utils";

const RESULTS = [
  { state: "ok", key: "config", value: "components.json found" },
  { state: "ok", key: "dependencies", value: "3 installed" },
  { state: "fail", key: "b-typography-17", value: "file exists, skipped" },
];
const EXIT_CODE: number = 1;
const STATE_WIDTH = Math.max(...RESULTS.map((row) => row.state.length)) + 2;
const KEY_WIDTH = Math.max(...RESULTS.map((row) => row.key.length)) + 2;

// Output is sample text in pre > samp: the mono face aligns state, key and value,
// so the eye lands on the value and a copy pastes exactly as it printed.
function TypographyCommandOutput() {
  return (
    <figure className="w-full max-w-lg rounded-lg border font-mono text-sm">
      <pre
        tabIndex={0}
        aria-label="Terminal output"
        className="overflow-x-auto px-4 py-3 leading-7"
      >
        <samp>
          {RESULTS.map((row) => (
            <span
              key={row.key}
              className={cn(
                "block",
                row.state === "fail" && "text-destructive",
              )}
            >
              {row.state.padEnd(STATE_WIDTH)}
              {row.key.padEnd(KEY_WIDTH)}
              <span
                className={cn(row.state === "ok" && "text-muted-foreground")}
              >
                {row.value}
              </span>
            </span>
          ))}
        </samp>
      </pre>
      <figcaption className="flex gap-2 border-t px-4 py-2 text-xs text-muted-foreground">
        <code>shadcn add</code>
        <span aria-hidden="true">·</span>
        <span>
          exit{" "}
          <span className={cn(EXIT_CODE !== 0 && "text-destructive")}>
            {EXIT_CODE}
          </span>
        </span>
        <time dateTime="PT1.8S" className="ms-auto tabular-nums">
          1.8s
        </time>
      </figcaption>
    </figure>
  );
}

export { TypographyCommandOutput };
