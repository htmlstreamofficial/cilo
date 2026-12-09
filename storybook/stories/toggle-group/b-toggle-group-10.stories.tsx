import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupWithInputAndSelect } from "@/blocks/toggle-group/b-toggle-group-10";

const meta: Meta<typeof ToggleGroupWithInputAndSelect> = {
  title: "Blocks/ToggleGroup/ToggleGroupWithInputAndSelect",
  component: ToggleGroupWithInputAndSelect,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupWithInputAndSelect>;

export const Default: Story = {};
