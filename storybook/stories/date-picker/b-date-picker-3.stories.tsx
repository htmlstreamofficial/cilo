import type { Meta, StoryObj } from "@storybook/react-vite";

import { DatePickerWithRange } from "@/blocks/date-picker/b-date-picker-3";

const meta: Meta<typeof DatePickerWithRange> = {
  title: "Blocks/DatePicker/DatePickerWithRange",
  component: DatePickerWithRange,
};

export default meta;
type Story = StoryObj<typeof DatePickerWithRange>;

export const Default: Story = {};
