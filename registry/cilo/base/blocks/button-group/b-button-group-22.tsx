"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

function requests(count: number) {
  return `${count} ${count === 1 ? "request" : "requests"}`;
}

// Each count belongs to its own action and is part of that action's name, so
// nothing sums across the seam and the numbers add no stops of their own.
function CountsPerMemberButtonGroup() {
  const [approve, setApprove] = React.useState(3);
  const [reject, setReject] = React.useState(1);
  const [message, setMessage] = React.useState("");

  return (
    <div className="flex flex-col items-start gap-2 text-sm">
      <ButtonGroup aria-label="Pending requests">
        <Button
          variant="outline"
          aria-label={`Approve, ${requests(approve)}`}
          disabled={approve === 0}
          onClick={() => {
            setApprove(approve - 1);
            setMessage(`Approved 1. ${requests(approve - 1)} left to approve.`);
          }}
        >
          Approve
          <span className="text-muted-foreground tabular-nums">{approve}</span>
        </Button>
        <Button
          variant="outline"
          aria-label={`Reject, ${requests(reject)}`}
          disabled={reject === 0}
          onClick={() => {
            setReject(reject - 1);
            setMessage(`Rejected 1. ${requests(reject - 1)} left to reject.`);
          }}
        >
          Reject
          <span className="text-muted-foreground tabular-nums">{reject}</span>
        </Button>
        <Button
          variant="outline"
          onClick={() => setMessage("Skipped for now.")}
        >
          Skip
        </Button>
      </ButtonGroup>
      <p role="status" className="text-muted-foreground">
        {message}
      </p>
    </div>
  );
}

export { CountsPerMemberButtonGroup };
