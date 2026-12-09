"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function DropdownMenuComplex() {
  const [notifications, setNotifications] = React.useState({
    email: true,
    sms: false,
    push: true,
  });
  const [theme, setTheme] = React.useState("light");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Complex Menu
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel>File</DropdownMenuLabel>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="FileIcon"
              hugeicons="FileIcon"
              phosphor="FileIcon"
              tabler="IconFile"
              remixicon="RiFileLine"
            />
            New File
            <DropdownMenuShortcut>⌘N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="FolderIcon"
              hugeicons="Folder01Icon"
              phosphor="FolderIcon"
              tabler="IconFolder"
              remixicon="RiFolderLine"
            />
            New Folder
            <DropdownMenuShortcut>⇧⌘N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <IconPlaceholder
                lucide="FolderOpenIcon"
                hugeicons="FolderOpenIcon"
                phosphor="FolderOpenIcon"
                tabler="IconFolderOpen"
                remixicon="RiFolderOpenLine"
              />
              Open Recent
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Recent Projects</DropdownMenuLabel>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="FileCodeIcon"
                      hugeicons="FileCodeIcon"
                      phosphor="FileCodeIcon"
                      tabler="IconFileCode"
                      remixicon="RiFileCodeLine"
                    />
                    Project Alpha
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="FileCodeIcon"
                      hugeicons="FileCodeIcon"
                      phosphor="FileCodeIcon"
                      tabler="IconFileCode"
                      remixicon="RiFileCodeLine"
                    />
                    Project Beta
                  </DropdownMenuItem>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        hugeicons="MoreHorizontalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        tabler="IconDots"
                        remixicon="RiMoreLine"
                      />
                      More Projects
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem>
                          <IconPlaceholder
                            lucide="FileCodeIcon"
                            hugeicons="FileCodeIcon"
                            phosphor="FileCodeIcon"
                            tabler="IconFileCode"
                            remixicon="RiFileCodeLine"
                          />
                          Project Gamma
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <IconPlaceholder
                            lucide="FileCodeIcon"
                            hugeicons="FileCodeIcon"
                            phosphor="FileCodeIcon"
                            tabler="IconFileCode"
                            remixicon="RiFileCodeLine"
                          />
                          Project Delta
                        </DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="FolderSearchIcon"
                      hugeicons="FolderSearchIcon"
                      phosphor="MagnifyingGlassIcon"
                      tabler="IconFolderSearch"
                      remixicon="RiFolderReceivedLine"
                    />
                    Browse...
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="SaveIcon"
              hugeicons="FloppyDiskIcon"
              phosphor="FloppyDiskIcon"
              tabler="IconDeviceFloppy"
              remixicon="RiSaveLine"
            />
            Save
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="DownloadIcon"
              hugeicons="Download01Icon"
              phosphor="DownloadSimpleIcon"
              tabler="IconDownload"
              remixicon="RiDownloadLine"
            />
            Export
            <DropdownMenuShortcut>⇧⌘E</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>View</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={notifications.email}
            onCheckedChange={(checked) =>
              setNotifications({ ...notifications, email: checked === true })
            }
          >
            <IconPlaceholder
              lucide="EyeIcon"
              hugeicons="ViewIcon"
              phosphor="EyeIcon"
              tabler="IconEye"
              remixicon="RiEyeLine"
            />
            Show Sidebar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={notifications.sms}
            onCheckedChange={(checked) =>
              setNotifications({ ...notifications, sms: checked === true })
            }
          >
            <IconPlaceholder
              lucide="LayoutIcon"
              hugeicons="LayoutIcon"
              phosphor="LayoutIcon"
              tabler="IconLayout"
              remixicon="RiLayoutLine"
            />
            Show Status Bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <IconPlaceholder
                lucide="PaletteIcon"
                hugeicons="ColorsIcon"
                phosphor="PaletteIcon"
                tabler="IconPalette"
                remixicon="RiPaletteLine"
              />
              Theme
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                  <DropdownMenuRadioGroup
                    value={theme}
                    onValueChange={setTheme}
                  >
                    <DropdownMenuRadioItem value="light">
                      <IconPlaceholder
                        lucide="SunIcon"
                        hugeicons="Sun03Icon"
                        phosphor="SunIcon"
                        tabler="IconSun"
                        remixicon="RiSunLine"
                      />
                      Light
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="dark">
                      <IconPlaceholder
                        lucide="MoonIcon"
                        hugeicons="Moon02Icon"
                        phosphor="MoonIcon"
                        tabler="IconMoon"
                        remixicon="RiMoonLine"
                      />
                      Dark
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="system">
                      <IconPlaceholder
                        lucide="MonitorIcon"
                        hugeicons="ComputerIcon"
                        phosphor="MonitorIcon"
                        tabler="IconDeviceDesktop"
                        remixicon="RiComputerLine"
                      />
                      System
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="UserIcon"
              hugeicons="UserIcon"
              phosphor="UserIcon"
              tabler="IconUser"
              remixicon="RiUserLine"
            />
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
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
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <IconPlaceholder
                lucide="SettingsIcon"
                hugeicons="SettingsIcon"
                phosphor="GearIcon"
                tabler="IconSettings"
                remixicon="RiSettingsLine"
              />
              Settings
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Preferences</DropdownMenuLabel>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="KeyboardIcon"
                      hugeicons="KeyboardIcon"
                      phosphor="KeyboardIcon"
                      tabler="IconKeyboard"
                      remixicon="RiKeyboardLine"
                    />
                    Keyboard Shortcuts
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="LanguagesIcon"
                      hugeicons="LanguageSkillIcon"
                      phosphor="TranslateIcon"
                      tabler="IconLanguage"
                      remixicon="RiTranslate2"
                    />
                    Language
                  </DropdownMenuItem>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <IconPlaceholder
                        lucide="BellIcon"
                        hugeicons="NotificationIcon"
                        phosphor="BellIcon"
                        tabler="IconBell"
                        remixicon="RiNotificationLine"
                      />
                      Notifications
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent>
                        <DropdownMenuGroup>
                          <DropdownMenuLabel>
                            Notification Types
                          </DropdownMenuLabel>
                          <DropdownMenuCheckboxItem
                            checked={notifications.push}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                push: checked === true,
                              })
                            }
                          >
                            <IconPlaceholder
                              lucide="BellIcon"
                              hugeicons="NotificationIcon"
                              phosphor="BellIcon"
                              tabler="IconBell"
                              remixicon="RiNotificationLine"
                            />
                            Push Notifications
                          </DropdownMenuCheckboxItem>
                          <DropdownMenuCheckboxItem
                            checked={notifications.email}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                email: checked === true,
                              })
                            }
                          >
                            <IconPlaceholder
                              lucide="MailIcon"
                              hugeicons="MailIcon"
                              phosphor="EnvelopeIcon"
                              tabler="IconMail"
                              remixicon="RiMailLine"
                            />
                            Email Notifications
                          </DropdownMenuCheckboxItem>
                        </DropdownMenuGroup>
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="ShieldIcon"
                      hugeicons="Shield01Icon"
                      phosphor="ShieldIcon"
                      tabler="IconShield"
                      remixicon="RiShieldLine"
                    />
                    Privacy & Security
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="HelpCircleIcon"
              hugeicons="HelpCircleIcon"
              phosphor="QuestionIcon"
              tabler="IconHelpCircle"
              remixicon="RiQuestionLine"
            />
            Help & Support
          </DropdownMenuItem>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="FileTextIcon"
              hugeicons="File02Icon"
              phosphor="FileTextIcon"
              tabler="IconFileText"
              remixicon="RiFileTextLine"
            />
            Documentation
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive">
            <IconPlaceholder
              lucide="LogOutIcon"
              hugeicons="LogoutIcon"
              phosphor="SignOutIcon"
              tabler="IconLogout"
              remixicon="RiLogoutBoxLine"
            />
            Sign Out
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { DropdownMenuComplex };
