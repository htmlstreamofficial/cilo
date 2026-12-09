"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

// Vertical subgroups stack with a gap; each keeps its own endcaps and seams.
function ButtonGroupVerticalNested() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Design tools palette">
      <ButtonGroup orientation="vertical">
        <Button variant="outline" size="icon" aria-label="Duplicate">
          <IconPlaceholder
            lucide="CopyPlusIcon"
            hugeicons="CopyIcon"
            phosphor="CopySimpleIcon"
            tabler="IconCopyPlus"
            remixicon="RiFileCopy2Line"
          />
        </Button>
        <Button variant="outline" size="icon" aria-label="Copy">
          <IconPlaceholder
            lucide="CopyIcon"
            hugeicons="Copy01Icon"
            phosphor="CopyIcon"
            tabler="IconCopy"
            remixicon="RiFileCopyLine"
          />
        </Button>
        <Button variant="outline" size="icon" aria-label="Share">
          <IconPlaceholder
            lucide="ShareIcon"
            hugeicons="Share03Icon"
            phosphor="ShareIcon"
            tabler="IconShare"
            remixicon="RiShareLine"
          />
        </Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical">
        <Button variant="outline" size="icon" aria-label="Flip horizontally">
          <IconPlaceholder
            lucide="FlipHorizontalIcon"
            hugeicons="FlipHorizontalIcon"
            phosphor="ArrowsHorizontalIcon"
            tabler="IconFlipHorizontal"
            remixicon="RiArrowLeftRightLine"
          />
        </Button>
        <Button variant="outline" size="icon" aria-label="Flip vertically">
          <IconPlaceholder
            lucide="FlipVerticalIcon"
            hugeicons="FlipVerticalIcon"
            phosphor="ArrowsVerticalIcon"
            tabler="IconFlipVertical"
            remixicon="RiArrowUpDownLine"
          />
        </Button>
        <Button variant="outline" size="icon" aria-label="Rotate">
          <IconPlaceholder
            lucide="RotateCwIcon"
            hugeicons="Rotate01Icon"
            phosphor="ArrowClockwiseIcon"
            tabler="IconRotateClockwise2"
            remixicon="RiRefreshLine"
          />
        </Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical">
        <Button variant="outline" size="icon" aria-label="Delete">
          <IconPlaceholder
            lucide="TrashIcon"
            hugeicons="Delete02Icon"
            phosphor="TrashIcon"
            tabler="IconTrash"
            remixicon="RiDeleteBinLine"
          />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  );
}

export { ButtonGroupVerticalNested };
