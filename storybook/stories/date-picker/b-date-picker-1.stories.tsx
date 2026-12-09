import type { Meta, StoryObj } from "@storybook/react-vite";

import { DatePickerDemo } from "@/blocks/date-picker/b-date-picker-1";

const meta: Meta<typeof DatePickerDemo> = {
  title: "Blocks/DatePicker/DatePickerDemo",
  component: DatePickerDemo,
};

export default meta;
type Story = StoryObj<typeof DatePickerDemo>;

export const Default: Story = {};
