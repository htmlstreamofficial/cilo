import type { Meta, StoryObj } from "@storybook/react-vite";

import { DatePickerSimple } from "@/blocks/date-picker/b-date-picker-2";

const meta: Meta<typeof DatePickerSimple> = {
  title: "Blocks/DatePicker/DatePickerSimple",
  component: DatePickerSimple,
};

export default meta;
type Story = StoryObj<typeof DatePickerSimple>;

export const Default: Story = {};
