"use client";

import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarMenu,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar";

const FAMILIES = [
  { name: "File", commands: ["New", "Open...", "Save", "Export..."] },
  { name: "Edit", commands: ["Undo", "Redo", "Cut", "Copy", "Paste"] },
  { name: "View", commands: ["Zoom In", "Zoom Out", "Actual Size"] },
  { name: "Insert", commands: ["Image...", "Table", "Link..."] },
  { name: "Help", commands: ["Keyboard Shortcuts", "Documentation"] },
];

// Too narrow for five families, the bar folds them into one Menu family of
// submenus instead of wrapping onto a second row; every command stays reachable.
function MenubarCompact() {
  return (
    <div className="@container w-full">
      <Menubar className="hidden w-fit @md:flex">
        {FAMILIES.map((family) => (
          <MenubarMenu key={family.name}>
            <MenubarTrigger>{family.name}</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup>
                {family.commands.map((command) => (
                  <MenubarItem key={command}>{command}</MenubarItem>
                ))}
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
        ))}
      </Menubar>
      <Menubar className="w-fit @md:hidden">
        <MenubarMenu>
          <MenubarTrigger>Menu</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              {FAMILIES.map((family) => (
                <MenubarSub key={family.name}>
                  <MenubarSubTrigger>{family.name}</MenubarSubTrigger>
                  <MenubarSubContent>
                    <MenubarGroup>
                      {family.commands.map((command) => (
                        <MenubarItem key={command}>{command}</MenubarItem>
                      ))}
                    </MenubarGroup>
                  </MenubarSubContent>
                </MenubarSub>
              ))}
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}

export { MenubarCompact };
