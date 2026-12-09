"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function DropdownMenuIcons() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Open
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <IconPlaceholder
            lucide="UserIcon"
            hugeicons="UserIcon"
            phosphor="UserIcon"
            tabler="IconUser"
            remixicon="RiUserLine"
          />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <IconPlaceholder
            lucide="CreditCardIcon"
            hugeicons="CreditCardIcon"
            phosphor="CreditCardIcon"
            tabler="IconCreditCard"
            remixicon="RiBankCardLine"
          />
          Billing
        </DropdownMenuItem>
        <DropdownMenuItem>
          <IconPlaceholder
            lucide="SettingsIcon"
            hugeicons="SettingsIcon"
            phosphor="GearIcon"
            tabler="IconSettings"
            remixicon="RiSettingsLine"
          />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <IconPlaceholder
            lucide="LogOutIcon"
            hugeicons="LogoutIcon"
            phosphor="SignOutIcon"
            tabler="IconLogout"
            remixicon="RiLogoutBoxLine"
          />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { DropdownMenuIcons };
