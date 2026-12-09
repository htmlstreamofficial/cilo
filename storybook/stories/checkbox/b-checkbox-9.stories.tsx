import type { Meta, StoryObj } from "@storybook/react-vite";

import { WeekdayCheckboxGroup } from "@/blocks/checkbox/b-checkbox-9";

const meta: Meta<typeof WeekdayCheckboxGroup> = {
  title: "Blocks/Checkbox/WeekdayCheckboxGroup",
  component: WeekdayCheckboxGroup,
};

export default meta;
type Story = StoryObj<typeof WeekdayCheckboxGroup>;

export const Default: Story = {};
