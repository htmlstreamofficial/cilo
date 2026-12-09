"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LANGUAGES = [
  { lang: "en-US", name: "English (US)" },
  { lang: "en-GB", name: "English (UK)" },
  { lang: "de", name: "Deutsch" },
  { lang: "da", name: "Dansk" },
  { lang: "it", name: "Italiano" },
  { lang: "zh-Hant", name: "中文 (繁體)" },
];

// Each language is named in itself, and lang on the item lets a screen reader
// say it in that language's voice; picking one applies it and closes the menu.
function LanguageMenu() {
  const [language, setLanguage] = React.useState("en-US");
  const current = LANGUAGES.find((l) => l.lang === language)!;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <IconPlaceholder
          lucide="LanguagesIcon"
          hugeicons="LanguageSkillIcon"
          phosphor="TranslateIcon"
          tabler="IconLanguage"
          remixicon="RiTranslate2"
          data-icon="inline-start"
        />
        <span className="sr-only">Language,</span>{" "}
        <span lang={current.lang}>{current.name}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Language</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
            {LANGUAGES.map((l) => (
              <DropdownMenuRadioItem
                key={l.lang}
                value={l.lang}
                lang={l.lang}
                closeOnClick
              >
                {l.name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { LanguageMenu };
