import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupSort } from "@/blocks/toggle-group/b-toggle-group-9";

const meta: Meta<typeof ToggleGroupSort> = {
  title: "Blocks/ToggleGroup/ToggleGroupSort",
  component: ToggleGroupSort,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupSort>;

export const Default: Story = {};
