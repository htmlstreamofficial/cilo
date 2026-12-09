"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

function InputGroupIcon() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon>
          <IconPlaceholder
            lucide="SearchIcon"
            hugeicons="SearchIcon"
            phosphor="MagnifyingGlassIcon"
            tabler="IconSearch"
            remixicon="RiSearchLine"
          />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput type="email" placeholder="Enter your email" />
        <InputGroupAddon>
          <IconPlaceholder
            lucide="MailIcon"
            hugeicons="MailIcon"
            phosphor="EnvelopeIcon"
            tabler="IconMail"
            remixicon="RiMailLine"
          />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Card number" />
        <InputGroupAddon>
          <IconPlaceholder
            lucide="CreditCardIcon"
            hugeicons="CreditCardIcon"
            phosphor="CreditCardIcon"
            tabler="IconCreditCard"
            remixicon="RiBankCardLine"
          />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <IconPlaceholder
            lucide="CheckIcon"
            hugeicons="Tick02Icon"
            phosphor="CheckIcon"
            tabler="IconCheck"
            remixicon="RiCheckLine"
          />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Card number" />
        <InputGroupAddon align="inline-end">
          <IconPlaceholder
            lucide="StarIcon"
            hugeicons="StarIcon"
            phosphor="StarIcon"
            tabler="IconStar"
            remixicon="RiStarLine"
          />
          <IconPlaceholder
            lucide="InfoIcon"
            hugeicons="InformationCircleIcon"
            phosphor="InfoIcon"
            tabler="IconInfoCircle"
            remixicon="RiInformationLine"
          />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

export { InputGroupIcon };
