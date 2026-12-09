import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupSpacing } from "@/blocks/toggle-group/b-toggle-group-4";

const meta: Meta<typeof ToggleGroupSpacing> = {
  title: "Blocks/ToggleGroup/ToggleGroupSpacing",
  component: ToggleGroupSpacing,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupSpacing>;

export const Default: Story = {};
