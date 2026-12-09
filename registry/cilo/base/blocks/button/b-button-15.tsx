"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { buttonVariants } from "@/components/ui/button";

// A plain <a> styled by buttonVariants keeps the link role, which a Button
// would override; target _blank opens the page in a new tab.
function ButtonAsLink() {
  return (
    <a href="#" target="_blank" rel="noreferrer" className={buttonVariants()}>
      Documentation
      <IconPlaceholder
        lucide="ArrowUpRightIcon"
        tabler="IconArrowUpRight"
        hugeicons="ArrowUpRight01Icon"
        phosphor="ArrowUpRightIcon"
        remixicon="RiArrowRightUpLine"
        data-icon="inline-end"
      />
    </a>
  );
}

export { ButtonAsLink };
