import type { Meta, StoryObj } from "@storybook/react-vite";

import { ValueTriggerMenu } from "@/blocks/dropdown-menu/b-dropdown-menu-18";

const meta: Meta<typeof ValueTriggerMenu> = {
  title: "Blocks/DropdownMenu/ValueTriggerMenu",
  component: ValueTriggerMenu,
};

export default meta;
type Story = StoryObj<typeof ValueTriggerMenu>;

export const Default: Story = {};
