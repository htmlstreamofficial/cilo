import type { Meta, StoryObj } from "@storybook/react-vite";

import { ControlledSelect } from "@/blocks/select/b-select-12";

const meta: Meta<typeof ControlledSelect> = {
  title: "Blocks/Select/ControlledSelect",
  component: ControlledSelect,
};

export default meta;
type Story = StoryObj<typeof ControlledSelect>;

export const Default: Story = {};
