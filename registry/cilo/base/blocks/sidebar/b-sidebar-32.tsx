"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Meter } from "@/components/ui/cilo/meter/meter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Kbd } from "@/components/ui/kbd";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

type Count = {
  value: number;
  tone: "destructive" | "warning";
  // What the number counts, said in the link's name: "Issues, 5 open".
  says: string;
};

type Page = {
  id: string;
  title: string;
  icon: React.ReactNode;
  count?: Count;
};

const workspace = {
  id: "larkspur",
  name: "Larkspur",
  project: "Helpdesk agents",
};

const user = {
  name: "Maren Holt",
  initials: "MH",
  role: "AI platform lead",
};

// October across every shop against all their caps together, a capped shop counted at its cap,
// and the spend of the last 24 hours as the card prints it.
const spend = {
  month: "October",
  spent: 7529.21,
  caps: 15000,
  capped: 1,
  day: "$541.62",
};

const groups: { label?: string; pages: Page[] }[] = [
  {
    pages: [
      {
        id: "overview",
        title: "Overview",
        icon: (
          <IconPlaceholder
            lucide="HouseIcon"
            hugeicons="Home01Icon"
            phosphor="HouseIcon"
            tabler="IconHome"
            remixicon="RiHomeLine"
          />
        ),
      },
    ],
  },
  {
    label: "Observe",
    pages: [
      {
        id: "requests",
        title: "Requests",
        icon: (
          <IconPlaceholder
            lucide="TerminalIcon"
            hugeicons="ComputerTerminal01Icon"
            phosphor="TerminalIcon"
            tabler="IconTerminal"
            remixicon="RiTerminalLine"
          />
        ),
      },
      {
        id: "issues",
        title: "Issues",
        count: { value: 5, tone: "destructive", says: "5 open" },
        icon: (
          <IconPlaceholder
            lucide="OctagonAlertIcon"
            hugeicons="OctagonAlertIcon"
            phosphor="WarningOctagonIcon"
            tabler="IconAlertOctagon"
            remixicon="RiSpamLine"
          />
        ),
      },
    ],
  },
  {
    label: "Evaluate",
    pages: [
      {
        id: "evaluations",
        title: "Evaluations",
        icon: (
          <IconPlaceholder
            lucide="FlaskConicalIcon"
            hugeicons="FlaskConicalIcon"
            phosphor="FlaskIcon"
            tabler="IconFlask"
            remixicon="RiFlaskLine"
          />
        ),
      },
      {
        id: "datasets",
        title: "Datasets",
        icon: (
          <IconPlaceholder
            lucide="DatabaseIcon"
            hugeicons="Database01Icon"
            phosphor="DatabaseIcon"
            tabler="IconDatabase"
            remixicon="RiDatabase2Line"
          />
        ),
      },
      {
        id: "prompts",
        title: "Prompts",
        icon: (
          <IconPlaceholder
            lucide="MessageSquareTextIcon"
            hugeicons="Message01Icon"
            phosphor="ChatTextIcon"
            tabler="IconMessage"
            remixicon="RiMessage2Line"
          />
        ),
      },
    ],
  },
  {
    label: "Gateway",
    pages: [
      {
        id: "traffic",
        title: "Traffic",
        icon: (
          <IconPlaceholder
            lucide="ActivityIcon"
            hugeicons="Activity01Icon"
            phosphor="PulseIcon"
            tabler="IconActivity"
            remixicon="RiPulseLine"
          />
        ),
      },
      {
        id: "routes",
        title: "Routes",
        icon: (
          <IconPlaceholder
            lucide="RouteIcon"
            hugeicons="Route01Icon"
            phosphor="PathIcon"
            tabler="IconRoute"
            remixicon="RiRouteLine"
          />
        ),
      },
      {
        id: "limits",
        title: "Spend limits",
        // The shops at their cap are the card's own figure, so the row reads it from there.
        count: {
          value: spend.capped,
          tone: "warning",
          says: "1 shop at its cap",
        },
        icon: (
          <IconPlaceholder
            lucide="GaugeIcon"
            hugeicons="DashboardSpeed01Icon"
            phosphor="GaugeIcon"
            tabler="IconGauge"
            remixicon="RiDashboard3Line"
          />
        ),
      },
    ],
  },
];

// Whole dollars: "$7,529" of "$15,000".
function usd(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

// Larkspur's mark: a spike of five blooms on a stem.
function LarkspurMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 20.5V9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        fill="currentColor"
        d="M12 3.4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Zm-2.9 4.2a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Zm5.8 0a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Zm-5.8 4.6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm5.8 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z"
      />
    </svg>
  );
}

function WorkspaceSwitcher() {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <LarkspurMark className="size-4" />
            </div>
            <div className="grid flex-1 text-start text-sm leading-tight">
              <span className="truncate font-medium">{workspace.name}</span>
              <span className="truncate text-xs">{workspace.project}</span>
            </div>
            <IconPlaceholder
              lucide="ChevronsUpDownIcon"
              hugeicons="UnfoldMoreIcon"
              phosphor="CaretUpDownIcon"
              tabler="IconSelector"
              remixicon="RiExpandUpDownLine"
              className="ms-auto"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
            className="min-w-56 rounded-lg"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={workspace.id}>
                <DropdownMenuRadioItem value={workspace.id}>
                  <div className="flex size-6 items-center justify-center rounded-md border">
                    <LarkspurMark className="size-3.5 shrink-0" />
                  </div>
                  <span className="grid min-w-0 flex-1 leading-tight">
                    <span className="truncate">{workspace.name}</span>
                    <span className="truncate text-xs text-muted-foreground">
                      {workspace.project}
                    </span>
                  </span>
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 p-2">
              <div className="flex size-6 items-center justify-center rounded-md border">
                <IconPlaceholder
                  lucide="PlusIcon"
                  hugeicons="PlusSignIcon"
                  phosphor="PlusIcon"
                  tabler="IconPlus"
                  remixicon="RiAddLine"
                />
              </div>
              New workspace
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

// October's spend against every cap together, with the last day beside it; a link to Spend limits.
// In a window under 744px tall it gives the pages its room, as Overview and Spend limits carry it.
function UsageCard({ onOpen }: { onOpen: () => void }) {
  const share = spend.spent / spend.caps;

  return (
    <a href="#" onClick={onOpen} className="[@media(max-height:743px)]:hidden">
      <Card size="sm" className="gap-2">
        <CardHeader>
          <CardDescription className="flex items-center justify-between">
            <span className="text-xs">{spend.month} spend</span>
            <span className="text-xs tabular-nums">
              {Math.round(share * 100)}% of caps
            </span>
          </CardDescription>
          <CardTitle>
            <span className="text-lg/6 font-semibold tabular-nums">
              {usd(spend.spent)}
            </span>{" "}
            <span className="text-xs font-normal whitespace-nowrap text-muted-foreground tabular-nums">
              of {usd(spend.caps)}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Meter value={share * 100} aria-label="Spent of every cap together" />
          <p className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
            <span className="truncate">{spend.day} in 24 hours</span>
            {spend.capped > 0 && (
              <span className="shrink-0 text-warning">
                {spend.capped} capped
              </span>
            )}
          </p>
        </CardContent>
      </Card>
    </a>
  );
}

function AccountMenu() {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
            <Avatar>
              <AvatarFallback>{user.initials}</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-start text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="truncate text-xs">{user.role}</span>
            </div>
            <IconPlaceholder
              lucide="ChevronsUpDownIcon"
              hugeicons="UnfoldMoreIcon"
              phosphor="CaretUpDownIcon"
              tabler="IconSelector"
              remixicon="RiExpandUpDownLine"
              className="ms-auto"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            side={isMobile ? "bottom" : "top"}
            sideOffset={4}
            className="min-w-56 rounded-lg"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-start text-sm">
                  <Avatar>
                    <AvatarFallback>{user.initials}</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-start text-sm leading-tight">
                    <span className="truncate font-medium text-foreground">
                      {user.name}
                    </span>
                    <span className="truncate text-xs">
                      {user.role} · {workspace.name}
                    </span>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="UserIcon"
                  hugeicons="UserIcon"
                  phosphor="UserIcon"
                  tabler="IconUser"
                  remixicon="RiUserLine"
                />
                Your profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="KeyRoundIcon"
                  hugeicons="Key01Icon"
                  phosphor="KeyIcon"
                  tabler="IconKey"
                  remixicon="RiKey2Line"
                />
                API keys
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="SettingsIcon"
                  hugeicons="Settings01Icon"
                  phosphor="GearIcon"
                  tabler="IconSettings"
                  remixicon="RiSettings3Line"
                />
                Workspace settings
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="LogOutIcon"
                hugeicons="Logout01Icon"
                phosphor="SignOutIcon"
                tabler="IconLogout"
                remixicon="RiLogoutBoxLine"
              />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

// A count stands only where work waits; it is drawn beside the link, so the link's name says it.
function UsageCardSidebar() {
  const [current, setCurrent] = React.useState("overview");

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <WorkspaceSwitcher />
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton variant="outline">
                <IconPlaceholder
                  lucide="SearchIcon"
                  hugeicons="Search01Icon"
                  phosphor="MagnifyingGlassIcon"
                  tabler="IconSearch"
                  remixicon="RiSearchLine"
                />
                <span>Search or ask</span>
                <Kbd className="ms-auto">⌘K</Kbd>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          {groups.map((group, index) => (
            <SidebarGroup key={group.label ?? index}>
              {group.label && (
                <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.pages.map((page) => {
                    const count = page.count?.value ? page.count : undefined;
                    const isCurrent = page.id === current;

                    return (
                      <SidebarMenuItem key={page.id}>
                        <SidebarMenuButton
                          render={<a href="#" />}
                          isActive={isCurrent}
                          aria-current={isCurrent ? "page" : undefined}
                          aria-label={
                            count ? `${page.title}, ${count.says}` : undefined
                          }
                          onClick={() => setCurrent(page.id)}
                        >
                          {page.icon}
                          <span>{page.title}</span>
                        </SidebarMenuButton>
                        {isCurrent && (
                          <span
                            aria-hidden="true"
                            className="absolute start-0 top-1/2 h-4 w-0.75 -translate-y-1/2 rounded-e-full bg-sidebar-primary"
                          />
                        )}
                        {count && (
                          <SidebarMenuBadge aria-hidden="true">
                            {count.tone === "destructive" ? (
                              <Badge variant="destructive">{count.value}</Badge>
                            ) : (
                              <Badge
                                variant="secondary"
                                className="bg-warning/10 text-warning"
                              >
                                {count.value}
                              </Badge>
                            )}
                          </SidebarMenuBadge>
                        )}
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <UsageCard onOpen={() => setCurrent("limits")} />
          <AccountMenu />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { UsageCardSidebar };
