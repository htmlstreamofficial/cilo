"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

const QUERY = "reschedule the level 2 pour to next Tuesday";

// The title repeats the words that matched nothing, the quote clamped to two lines
// by CSS so readers still get all of them; the action hands them to another route.
function EmptyNoMatch({ onAsk }: { onAsk?: (query: string) => void }) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconPlaceholder
            lucide="SearchIcon"
            tabler="IconSearch"
            hugeicons="Search01Icon"
            phosphor="MagnifyingGlassIcon"
            remixicon="RiSearchLine"
          />
        </EmptyMedia>
        <EmptyTitle>
          Nothing matches{" "}
          <span className="line-clamp-2">&ldquo;{QUERY}&rdquo;</span>
        </EmptyTitle>
        <EmptyDescription>
          No job, record or command by that name. The agent can still take it as
          a request.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" onClick={() => onAsk?.(QUERY)}>
          Ask the agent instead
        </Button>
      </EmptyContent>
    </Empty>
  );
}

export { EmptyNoMatch };
