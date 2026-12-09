import type { Meta, StoryObj } from "@storybook/react-vite";

import { SharedRowActionsMenu } from "@/blocks/dropdown-menu/b-dropdown-menu-21";

const meta: Meta<typeof SharedRowActionsMenu> = {
  title: "Blocks/DropdownMenu/SharedRowActionsMenu",
  component: SharedRowActionsMenu,
};

export default meta;
type Story = StoryObj<typeof SharedRowActionsMenu>;

export const Default: Story = {};
