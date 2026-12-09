"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

// A leading icon reinforces what the action is; a trailing arrow says where it
// leads. Both sit in the label's own gap, so extra width never splits them.
function IconLabelButtons() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline">
        <IconPlaceholder
          lucide="DownloadIcon"
          hugeicons="Download01Icon"
          phosphor="DownloadSimpleIcon"
          tabler="IconDownload"
          remixicon="RiDownloadLine"
          data-icon="inline-start"
        />
        Download report
      </Button>
      <Button>
        Continue
        <IconPlaceholder
          lucide="ArrowRightIcon"
          hugeicons="ArrowRight02Icon"
          phosphor="ArrowRightIcon"
          tabler="IconArrowRight"
          remixicon="RiArrowRightLine"
          data-icon="inline-end"
        />
      </Button>
    </div>
  );
}

export { IconLabelButtons };
