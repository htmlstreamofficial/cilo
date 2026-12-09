"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const PEOPLE: {
  name: string;
  abbreviation?: string;
  src?: string;
  lang?: string;
}[] = [
  {
    name: "Jordan Lee",
    abbreviation: "JL",
    src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=96&h=96&dpr=2&q=80",
  },
  { name: "Ana Ruiz", abbreviation: "AR" },
  { name: "李伟", abbreviation: "李", lang: "zh" },
  { name: "Northwind Traders", abbreviation: "NWT" },
  { name: "invited@acme.io" },
];

// The fallback chain: a photo, else the abbreviation supplied with the data
// (never cut from the name), else a generic mark that says only "none given".
function FallbackAvatars() {
  return (
    <ul className="grid grid-cols-3 gap-4 sm:grid-cols-5">
      {PEOPLE.map((person) => (
        <li
          key={person.name}
          className="flex flex-col items-center gap-1.5 text-center text-xs"
        >
          <Avatar size="lg" aria-hidden="true">
            {person.src && <AvatarImage src={person.src} alt="" />}
            <AvatarFallback lang={person.lang}>
              {person.abbreviation ?? (
                <IconPlaceholder
                  lucide="UserIcon"
                  hugeicons="UserIcon"
                  phosphor="UserIcon"
                  tabler="IconUser"
                  remixicon="RiUserLine"
                />
              )}
            </AvatarFallback>
          </Avatar>
          <span lang={person.lang} className="font-medium break-all">
            {person.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

export { FallbackAvatars };
