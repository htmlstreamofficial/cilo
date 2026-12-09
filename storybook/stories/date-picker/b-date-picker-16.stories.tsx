import type { Meta, StoryObj } from "@storybook/react-vite";

import { DateSelector } from "@/blocks/date-picker/b-date-picker-16";

const meta: Meta<typeof DateSelector> = {
  title: "Blocks/DatePicker/DateSelector",
  component: DateSelector,
};

export default meta;
type Story = StoryObj<typeof DateSelector>;

export const Default: Story = {};
