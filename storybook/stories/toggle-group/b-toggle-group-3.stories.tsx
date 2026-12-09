import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupSizes } from "@/blocks/toggle-group/b-toggle-group-3";

const meta: Meta<typeof ToggleGroupSizes> = {
  title: "Blocks/ToggleGroup/ToggleGroupSizes",
  component: ToggleGroupSizes,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupSizes>;

export const Default: Story = {};
