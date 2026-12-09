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

// Icons supplement the ancestor names, never replace them: each one is
// hidden from assistive technology and the visible label carries the identity.
function IconBreadcrumb() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">
            <span className="inline-flex items-center gap-1.5">
              <IconPlaceholder
                lucide="Building2Icon"
                hugeicons="Building03Icon"
                phosphor="BuildingsIcon"
                tabler="IconBuilding"
                remixicon="RiBuilding2Line"
                aria-hidden="true"
              />
              Acme Corp
            </span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">
            <span className="inline-flex items-center gap-1.5">
              <IconPlaceholder
                lucide="UsersIcon"
                hugeicons="UserMultipleIcon"
                phosphor="UsersIcon"
                tabler="IconUsers"
                remixicon="RiGroupLine"
                aria-hidden="true"
              />
              Teams
            </span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>
            <span className="inline-flex items-center gap-1.5">
              <IconPlaceholder
                lucide="SettingsIcon"
                hugeicons="SettingsIcon"
                phosphor="GearIcon"
                tabler="IconSettings"
                remixicon="RiSettings3Line"
                aria-hidden="true"
              />
              Platform settings
            </span>
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export { IconBreadcrumb };
