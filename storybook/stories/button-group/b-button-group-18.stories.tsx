import type { Meta, StoryObj } from "@storybook/react-vite";

import { PeriodNavigator } from "@/blocks/button-group/b-button-group-18";

const meta: Meta<typeof PeriodNavigator> = {
  title: "Blocks/ButtonGroup/PeriodNavigator",
  component: PeriodNavigator,
};

export default meta;
type Story = StoryObj<typeof PeriodNavigator>;

export const Default: Story = {};
