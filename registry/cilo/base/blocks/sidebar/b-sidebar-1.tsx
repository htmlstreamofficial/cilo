"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

// This is sample data.

// shadcn keeps these icons in data as components; each wraps an IconPlaceholder.
type IconProps = { className?: string };

const GalleryVerticalEndGlyph = (props: IconProps) => (
  <IconPlaceholder
    lucide="GalleryVerticalEndIcon"
    hugeicons="LayoutBottomIcon"
    phosphor="RowsIcon"
    tabler="IconLayoutRows"
    remixicon="RiGalleryLine"
    {...props}
  />
);
const AudioWaveformGlyph = (props: IconProps) => (
  <IconPlaceholder
    lucide="AudioWaveformIcon"
    hugeicons="AudioWave01Icon"
    phosphor="WaveformIcon"
    tabler="IconWaveSine"
    remixicon="RiPulseLine"
    {...props}
  />
);
const CommandGlyph = (props: IconProps) => (
  <IconPlaceholder
    lucide="CommandIcon"
    hugeicons="CommandIcon"
    phosphor="CommandIcon"
    tabler="IconCommand"
    remixicon="RiCommandLine"
    {...props}
  />
);
const SquareTerminalGlyph = (props: IconProps) => (
  <IconPlaceholder
    lucide="SquareTerminalIcon"
    hugeicons="ComputerTerminal01Icon"
    phosphor="TerminalWindowIcon"
    tabler="IconTerminal2"
    remixicon="RiTerminalBoxLine"
    {...props}
  />
);
const BotGlyph = (props: IconProps) => (
  <IconPlaceholder
    lucide="BotIcon"
    hugeicons="RoboticIcon"
    phosphor="RobotIcon"
    tabler="IconRobot"
    remixicon="RiRobotLine"
    {...props}
  />
);
const BookOpenGlyph = (props: IconProps) => (
  <IconPlaceholder
    lucide="BookOpenIcon"
    hugeicons="BookOpen02Icon"
    phosphor="BookOpenIcon"
    tabler="IconBook"
    remixicon="RiBookOpenLine"
    {...props}
  />
);
const Settings2Glyph = (props: IconProps) => (
  <IconPlaceholder
    lucide="Settings2Icon"
    hugeicons="Settings05Icon"
    phosphor="SlidersHorizontalIcon"
    tabler="IconAdjustmentsHorizontal"
    remixicon="RiEqualizerLine"
    {...props}
  />
);
const FrameGlyph = (props: IconProps) => (
  <IconPlaceholder
    lucide="FrameIcon"
    hugeicons="CropIcon"
    phosphor="CropIcon"
    tabler="IconFrame"
    remixicon="RiCropLine"
    {...props}
  />
);
const PieChartGlyph = (props: IconProps) => (
  <IconPlaceholder
    lucide="PieChartIcon"
    hugeicons="PieChartIcon"
    phosphor="ChartPieIcon"
    tabler="IconChartPie"
    remixicon="RiPieChartLine"
    {...props}
  />
);
const MapGlyph = (props: IconProps) => (
  <IconPlaceholder
    lucide="MapIcon"
    hugeicons="MapsIcon"
    phosphor="MapTrifoldIcon"
    tabler="IconMap"
    remixicon="RiMapLine"
    {...props}
  />
);

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "https://github.com/shadcn.png",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEndGlyph,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveformGlyph,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: CommandGlyph,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: SquareTerminalGlyph,
      isActive: true,
      items: [
        {
          title: "History",
          url: "#",
        },
        {
          title: "Starred",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    },
    {
      title: "Models",
      url: "#",
      icon: BotGlyph,
      items: [
        {
          title: "Genesis",
          url: "#",
        },
        {
          title: "Explorer",
          url: "#",
        },
        {
          title: "Quantum",
          url: "#",
        },
      ],
    },
    {
      title: "Documentation",
      url: "#",
      icon: BookOpenGlyph,
      items: [
        {
          title: "Introduction",
          url: "#",
        },
        {
          title: "Get Started",
          url: "#",
        },
        {
          title: "Tutorials",
          url: "#",
        },
        {
          title: "Changelog",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2Glyph,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
        {
          title: "Limits",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: FrameGlyph,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChartGlyph,
    },
    {
      name: "Travel",
      url: "#",
      icon: MapGlyph,
    },
  ],
};

function TeamSwitcher({
  teams,
}: {
  teams: {
    name: string;
    logo: React.ElementType;
    plan: string;
  }[];
}) {
  const { isMobile } = useSidebar();
  const [activeTeam, setActiveTeam] = React.useState(teams[0]);

  if (!activeTeam) {
    return null;
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <activeTeam.logo className="size-4" />
            </div>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{activeTeam.name}</span>
              <span className="truncate text-xs">{activeTeam.plan}</span>
            </div>
            <IconPlaceholder
              lucide="ChevronsUpDownIcon"
              hugeicons="UnfoldMoreIcon"
              phosphor="CaretUpDownIcon"
              tabler="IconSelector"
              remixicon="RiArrowUpDownLine"
              className="ml-auto"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                Teams
              </DropdownMenuLabel>
              {teams.map((team, index) => (
                <DropdownMenuItem
                  key={team.name}
                  onClick={() => setActiveTeam(team)}
                  className="gap-2 p-2"
                >
                  <div className="flex size-6 items-center justify-center rounded-md border">
                    <team.logo className="size-3.5 shrink-0" />
                  </div>
                  {team.name}
                  <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem className="gap-2 p-2">
                <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                  <IconPlaceholder
                    lucide="PlusIcon"
                    hugeicons="PlusSignIcon"
                    phosphor="PlusIcon"
                    tabler="IconPlus"
                    remixicon="RiAddLine"
                    className="size-4"
                  />
                </div>
                <div className="font-medium text-muted-foreground">
                  Add team
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: React.ElementType;
    isActive?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible
            key={item.title}
            defaultOpen={item.isActive}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger
                render={<SidebarMenuButton tooltip={item.title} />}
              >
                {item.icon && <item.icon />}
                <span>{item.title}</span>
                <IconPlaceholder
                  lucide="ChevronRightIcon"
                  hugeicons="ArrowRight01Icon"
                  phosphor="CaretRightIcon"
                  tabler="IconChevronRight"
                  remixicon="RiArrowRightSLine"
                  className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90"
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.items?.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton render={<a href={subItem.url} />}>
                        <span>{subItem.title}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}

function NavProjects({
  projects,
}: {
  projects: {
    name: string;
    url: string;
    icon: React.ElementType;
  }[];
}) {
  const { isMobile } = useSidebar();

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Projects</SidebarGroupLabel>
      <SidebarMenu>
        {projects.map((item) => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton render={<a href={item.url} />}>
              <item.icon />
              <span>{item.name}</span>
            </SidebarMenuButton>
            <DropdownMenu>
              <DropdownMenuTrigger render={<SidebarMenuAction showOnHover />}>
                <IconPlaceholder
                  lucide="MoreHorizontalIcon"
                  hugeicons="MoreHorizontalCircle01Icon"
                  phosphor="DotsThreeIcon"
                  tabler="IconDots"
                  remixicon="RiMoreLine"
                />
                <span className="sr-only">More</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-48 rounded-lg"
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <DropdownMenuItem>
                  <IconPlaceholder
                    lucide="FolderIcon"
                    hugeicons="FolderIcon"
                    phosphor="FolderIcon"
                    tabler="IconFolder"
                    remixicon="RiFolderLine"
                    className="text-muted-foreground"
                  />
                  <span>View Project</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <IconPlaceholder
                    lucide="ForwardIcon"
                    hugeicons="Share01Icon"
                    phosphor="ShareFatIcon"
                    tabler="IconShare3"
                    remixicon="RiShareForwardLine"
                    className="text-muted-foreground"
                  />
                  <span>Share Project</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <IconPlaceholder
                    lucide="Trash2Icon"
                    hugeicons="Delete02Icon"
                    phosphor="TrashIcon"
                    tabler="IconTrash"
                    remixicon="RiDeleteBinLine"
                    className="text-muted-foreground"
                  />
                  <span>Delete Project</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        ))}
        <SidebarMenuItem>
          <SidebarMenuButton className="text-sidebar-foreground/70">
            <IconPlaceholder
              lucide="MoreHorizontalIcon"
              hugeicons="MoreHorizontalCircle01Icon"
              phosphor="DotsThreeIcon"
              tabler="IconDots"
              remixicon="RiMoreLine"
              className="text-sidebar-foreground/70"
            />
            <span>More</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}

function NavUser({
  user,
}: {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}) {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
            <Avatar className="h-8 w-8 rounded-lg">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="rounded-lg">CN</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="truncate text-xs">{user.email}</span>
            </div>
            <IconPlaceholder
              lucide="ChevronsUpDownIcon"
              hugeicons="UnfoldMoreIcon"
              phosphor="CaretUpDownIcon"
              tabler="IconSelector"
              remixicon="RiArrowUpDownLine"
              className="ml-auto size-4"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="rounded-lg">CN</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{user.name}</span>
                    <span className="truncate text-xs">{user.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="SparklesIcon"
                  hugeicons="SparklesIcon"
                  phosphor="SparkleIcon"
                  tabler="IconSparkles"
                  remixicon="RiSparklingLine"
                />
                Upgrade to Pro
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="BadgeCheckIcon"
                  hugeicons="CheckmarkBadgeIcon"
                  phosphor="CheckCircleIcon"
                  tabler="IconRosetteDiscountCheck"
                  remixicon="RiCheckboxCircleLine"
                />
                Account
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
                  lucide="BellIcon"
                  hugeicons="NotificationIcon"
                  phosphor="BellIcon"
                  tabler="IconBell"
                  remixicon="RiNotificationLine"
                />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="LogOutIcon"
                  hugeicons="LogoutIcon"
                  phosphor="SignOutIcon"
                  tabler="IconLogout"
                  remixicon="RiLogoutBoxLine"
                />
                Log out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

function SidebarDemo({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" {...props}>
        <SidebarHeader>
          <TeamSwitcher teams={data.teams} />
        </SidebarHeader>
        <SidebarContent>
          <NavMain items={data.navMain} />
          <NavProjects projects={data.projects} />
        </SidebarContent>
        <SidebarFooter>
          <NavUser user={data.user} />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
          </div>
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { SidebarDemo };
