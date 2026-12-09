import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupOutline } from "@/blocks/toggle-group/b-toggle-group-2";

const meta: Meta<typeof ToggleGroupOutline> = {
  title: "Blocks/ToggleGroup/ToggleGroupOutline",
  component: ToggleGroupOutline,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupOutline>;

export const Default: Story = {};
