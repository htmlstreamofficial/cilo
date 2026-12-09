import type { Meta, StoryObj } from "@storybook/react-vite";

import { LanguageMenu } from "@/blocks/dropdown-menu/b-dropdown-menu-19";

const meta: Meta<typeof LanguageMenu> = {
  title: "Blocks/DropdownMenu/LanguageMenu",
  component: LanguageMenu,
};

export default meta;
type Story = StoryObj<typeof LanguageMenu>;

export const Default: Story = {};
