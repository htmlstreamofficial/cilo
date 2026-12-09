import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const FILE = "deploy.yaml";

const LINES = [
  "name: deploy",
  "on:",
  "  push:",
  "    branches: [main]",
  "jobs:",
  "  build:",
  "    runs-on: ubuntu-latest",
  "    steps:",
  "      - uses: actions/checkout@v4",
  "      - uses: pnpm/action-setup@v4",
  "      - run: pnpm install --frozen-lockfile && pnpm build && pnpm test -- --reporter=dot",
  "      - run: pnpm exec wrangler deploy --env production --var RELEASE:$GITHUB_SHA",
  "  notify:",
  "    needs: build",
  "    runs-on: ubuntu-latest",
  "    steps:",
  '      - run: curl -X POST "$SLACK_WEBHOOK" -d "{\\"text\\": \\"Deployed $GITHUB_SHA to production\\"}"',
];

// Scrolls on both axes with the header outside; code reads left to right in any page,
// so the sticky line numbers stay at the left. The figure doesn't clip the focus ring.
function ScrollAreaCode() {
  return (
    <figure className="w-full max-w-md rounded-md border bg-background">
      <figcaption className="flex items-center justify-between border-b px-4 py-2 text-sm">
        <span className="font-medium">{FILE}</span>
        <span className="text-muted-foreground">YAML</span>
      </figcaption>
      <ScrollArea className="h-56 rounded-md">
        <pre dir="ltr" className="w-max min-w-full py-2 font-mono text-sm">
          <code className="flex flex-col">
            {LINES.map((line, index) => (
              <span key={index} className="flex">
                <span
                  aria-hidden="true"
                  className="sticky left-0 w-10 shrink-0 bg-background pr-3 text-right text-muted-foreground select-none"
                >
                  {index + 1}
                </span>
                <span className="pr-4">{line}</span>
              </span>
            ))}
          </code>
        </pre>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </figure>
  );
}

export { ScrollAreaCode };
