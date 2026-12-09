import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupVerticalOutline } from "@/blocks/toggle-group/b-toggle-group-12";

const meta: Meta<typeof ToggleGroupVerticalOutline> = {
  title: "Blocks/ToggleGroup/ToggleGroupVerticalOutline",
  component: ToggleGroupVerticalOutline,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupVerticalOutline>;

export const Default: Story = {};
