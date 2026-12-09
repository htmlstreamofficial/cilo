import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupDescriptiveTiles } from "@/blocks/toggle-group/b-toggle-group-16";

const meta: Meta<typeof ToggleGroupDescriptiveTiles> = {
  title: "Blocks/ToggleGroup/ToggleGroupDescriptiveTiles",
  component: ToggleGroupDescriptiveTiles,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupDescriptiveTiles>;

export const Default: Story = {};
