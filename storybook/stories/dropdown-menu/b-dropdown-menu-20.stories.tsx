import type { Meta, StoryObj } from "@storybook/react-vite";

import { ExplainedAvailabilityMenu } from "@/blocks/dropdown-menu/b-dropdown-menu-20";

const meta: Meta<typeof ExplainedAvailabilityMenu> = {
  title: "Blocks/DropdownMenu/ExplainedAvailabilityMenu",
  component: ExplainedAvailabilityMenu,
};

export default meta;
type Story = StoryObj<typeof ExplainedAvailabilityMenu>;

export const Default: Story = {};
