// Hardcoded, not IconPlaceholder: Phosphor and Remixicon ship no fruit icons at all
// (checked against their exports), so per-library icons would silently break for them.
import { AppleIcon, CherryIcon, GrapeIcon } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const FRUITS = [
  { value: "apple", label: "Apple", icon: AppleIcon },
  { value: "cherry", label: "Cherry", icon: CherryIcon },
  { value: "grape", label: "Grape", icon: GrapeIcon },
];
const ITEMS = FRUITS.map(({ value, label }) => ({ value, label }));

// Item content is plain JSX — no special "template" API needed, an icon
// next to the label is just markup inside SelectItem/SelectValue.
function IconSelect() {
  return (
    <Select items={ITEMS} defaultValue="apple">
      <SelectTrigger aria-label="Fruit" className="w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {FRUITS.map(({ value, label, icon: Icon }) => (
            <SelectItem key={value} value={value}>
              <Icon className="text-muted-foreground" />
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export { IconSelect };
