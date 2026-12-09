import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

const SIDES = [
  { side: "inline-start", label: "Inline Start" },
  { side: "left", label: "Left" },
  { side: "top", label: "Top" },
  { side: "bottom", label: "Bottom" },
  { side: "right", label: "Right" },
  { side: "inline-end", label: "Inline End" },
] as const;

function MenubarSides() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {SIDES.map(({ side, label }) => (
        <Menubar key={side}>
          <MenubarMenu>
            <MenubarTrigger>{label}</MenubarTrigger>
            <MenubarContent side={side}>
              <MenubarGroup>
                <MenubarItem>New Tab</MenubarItem>
                <MenubarItem>New Window</MenubarItem>
                <MenubarItem>New Incognito Window</MenubarItem>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      ))}
    </div>
  );
}

export { MenubarSides };
