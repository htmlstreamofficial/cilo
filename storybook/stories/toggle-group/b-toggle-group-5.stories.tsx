import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupVertical } from "@/blocks/toggle-group/b-toggle-group-5";

const meta: Meta<typeof ToggleGroupVertical> = {
  title: "Blocks/ToggleGroup/ToggleGroupVertical",
  component: ToggleGroupVertical,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupVertical>;

export const Default: Story = {};
