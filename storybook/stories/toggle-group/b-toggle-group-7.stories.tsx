import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupFontWeight } from "@/blocks/toggle-group/b-toggle-group-7";

const meta: Meta<typeof ToggleGroupFontWeight> = {
  title: "Blocks/ToggleGroup/ToggleGroupFontWeight",
  component: ToggleGroupFontWeight,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupFontWeight>;

export const Default: Story = {};
