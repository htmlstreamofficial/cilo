"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// A named crumb is itself the menu trigger, listing the sections beside it;
// the separators are dots passed as the separator's children.
function BreadcrumbDropdown() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <IconPlaceholder
            lucide="DotIcon"
            hugeicons="DotIcon"
            phosphor="DotIcon"
            tabler="IconPoint"
            remixicon="RiCircleFill"
          />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<button className="flex items-center gap-1" />}
            >
              Components
              <IconPlaceholder
                lucide="ChevronDownIcon"
                hugeicons="ArrowDown01Icon"
                phosphor="CaretDownIcon"
                tabler="IconChevronDown"
                remixicon="RiArrowDownSLine"
                data-icon="inline-end"
                className="size-3.5"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuGroup>
                <DropdownMenuItem>Documentation</DropdownMenuItem>
                <DropdownMenuItem>Themes</DropdownMenuItem>
                <DropdownMenuItem>GitHub</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <IconPlaceholder
            lucide="DotIcon"
            hugeicons="DotIcon"
            phosphor="DotIcon"
            tabler="IconPoint"
            remixicon="RiCircleFill"
          />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export { BreadcrumbDropdown };
