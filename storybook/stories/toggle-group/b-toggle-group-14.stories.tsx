import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupTone } from "@/blocks/toggle-group/b-toggle-group-14";

const meta: Meta<typeof ToggleGroupTone> = {
  title: "Blocks/ToggleGroup/ToggleGroupTone",
  component: ToggleGroupTone,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupTone>;

export const Default: Story = {};
