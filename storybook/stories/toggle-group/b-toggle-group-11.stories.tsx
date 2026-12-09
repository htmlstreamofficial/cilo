import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupWithIcons } from "@/blocks/toggle-group/b-toggle-group-11";

const meta: Meta<typeof ToggleGroupWithIcons> = {
  title: "Blocks/ToggleGroup/ToggleGroupWithIcons",
  component: ToggleGroupWithIcons,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupWithIcons>;

export const Default: Story = {};
