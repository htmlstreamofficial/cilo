import type { Meta, StoryObj } from "@storybook/react-vite";

import { DatePickerDob } from "@/blocks/date-picker/b-date-picker-4";

const meta: Meta<typeof DatePickerDob> = {
  title: "Blocks/DatePicker/DatePickerDob",
  component: DatePickerDob,
};

export default meta;
type Story = StoryObj<typeof DatePickerDob>;

export const Default: Story = {};
