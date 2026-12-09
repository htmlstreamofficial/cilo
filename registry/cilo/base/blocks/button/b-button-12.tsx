"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

function ButtonSpinner() {
  return (
    <div className="flex gap-2">
      <Button variant="outline" disabled>
        <Spinner data-icon="inline-start" />
        Generating
      </Button>
      <Button variant="secondary" disabled>
        Downloading
        <Spinner data-icon="inline-end" />
      </Button>
    </div>
  );
}

export { ButtonSpinner };
