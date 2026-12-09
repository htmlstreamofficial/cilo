"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";

type Tag = { value: string; label: string; create?: true };

const SKILLS: Tag[] = [
  { value: "3D", label: "3D" },
  { value: "Accessibility", label: "Accessibility" },
  { value: "Android", label: "Android" },
  { value: "Budgets", label: "Budgets" },
  { value: "Data viz", label: "Data viz" },
  { value: "Diary studies", label: "Diary studies" },
  { value: "Hardware", label: "Hardware" },
  { value: "Identity", label: "Identity" },
  { value: "Illustration", label: "Illustration" },
  { value: "Interaction", label: "Interaction" },
  { value: "Interviews", label: "Interviews" },
  { value: "Mobile", label: "Mobile" },
  { value: "Motion", label: "Motion" },
  { value: "Naming", label: "Naming" },
  { value: "Planning", label: "Planning" },
  { value: "Prototyping", label: "Prototyping" },
  { value: "React", label: "React" },
  { value: "Strategy", label: "Strategy" },
  { value: "Surveys", label: "Surveys" },
  { value: "Synthesis", label: "Synthesis" },
  { value: "Systems", label: "Systems" },
  { value: "Type", label: "Type" },
  { value: "Usability", label: "Usability" },
  { value: "Voice", label: "Voice" },
  { value: "WebGL", label: "WebGL" },
  { value: "Workshops", label: "Workshops" },
  { value: "iOS", label: "iOS" },
];

const CHOSEN = ["Systems", "Prototyping"];

function sameName(a: string, b: string) {
  return a.toLocaleLowerCase() === b.toLocaleLowerCase();
}

// The chips are the value. A word no tag has exactly puts Create “word” at the
// head of the list, so Enter makes it: the tag joins the options and the value.
function CreatableTagsCombobox() {
  const anchor = useComboboxAnchor();
  const [options, setOptions] = React.useState(SKILLS);
  const [value, setValue] = React.useState(() =>
    CHOSEN.map((name) => SKILLS.find((tag) => tag.value === name)!),
  );
  const [query, setQuery] = React.useState("");
  const name = query.trim();
  const canCreate =
    name !== "" && !options.some((tag) => sameName(tag.label, name));
  const items: Tag[] = canCreate
    ? [
        { value: `create:${name}`, label: `Create “${name}”`, create: true },
        ...options,
      ]
    : options;

  function pick(next: Tag[]) {
    const create = next.find((tag) => tag.create);
    if (create) {
      const label = create.value.slice("create:".length);
      const tag = { value: label, label };
      setOptions([...options, tag]);
      setValue([...value, tag]);
    } else {
      setValue(next);
    }

    setQuery("");
  }

  return (
    <Combobox
      multiple
      autoHighlight
      items={items}
      value={value}
      onValueChange={pick}
      inputValue={query}
      onInputValueChange={setQuery}
      isItemEqualToValue={(a, b) => a.value === b.value}
      filter={(tag, q) =>
        tag.create === true ||
        tag.label.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase())
      }
    >
      <ComboboxChips
        ref={anchor}
        aria-label="Skills"
        className="w-full max-w-xs"
      >
        <ComboboxValue>
          {(tags: Tag[]) => (
            <React.Fragment>
              {tags.map((tag) => (
                <ComboboxChip key={tag.value}>{tag.label}</ComboboxChip>
              ))}
              <ComboboxChipsInput
                aria-label="Add skills"
                placeholder={tags.length === 0 ? "Add a skill" : undefined}
              />
            </React.Fragment>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>Nothing matches</ComboboxEmpty>
        <ComboboxList>
          {(tag: Tag) => (
            <ComboboxItem key={tag.value} value={tag}>
              {tag.create ? (
                <IconPlaceholder
                  lucide="PlusIcon"
                  tabler="IconPlus"
                  hugeicons="PlusSignIcon"
                  phosphor="PlusIcon"
                  remixicon="RiAddLine"
                  className="text-muted-foreground"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex size-4 items-center justify-center"
                >
                  <span className="size-2 rounded-full bg-chart-2" />
                </span>
              )}
              <span className="flex-1 truncate">{tag.label}</span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

export { CreatableTagsCombobox };
