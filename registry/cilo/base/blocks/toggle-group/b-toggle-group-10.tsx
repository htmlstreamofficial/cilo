import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const STATUSES = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "archived", label: "Archived" },
];

// The group shares height and outline with an Input and a Select on one row.
function ToggleGroupWithInputAndSelect() {
  return (
    <div className="flex w-full items-center gap-2">
      <Input
        type="search"
        placeholder="Search..."
        aria-label="Search"
        className="flex-1"
      />
      <Select items={STATUSES} defaultValue="all">
        <SelectTrigger className="w-32" aria-label="Status">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {STATUSES.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <ToggleGroup variant="outline" defaultValue={["grid"]} aria-label="View">
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
        <ToggleGroupItem value="list">List</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}

export { ToggleGroupWithInputAndSelect };
