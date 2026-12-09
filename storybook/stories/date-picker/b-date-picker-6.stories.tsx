import type { Meta, StoryObj } from "@storybook/react-vite";

import { DatePickerTime } from "@/blocks/date-picker/b-date-picker-6";

const meta: Meta<typeof DatePickerTime> = {
  title: "Blocks/DatePicker/DatePickerTime",
  component: DatePickerTime,
};

export default meta;
type Story = StoryObj<typeof DatePickerTime>;

export const Default: Story = {};
