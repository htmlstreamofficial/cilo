import type { Meta, StoryObj } from "@storybook/react-vite";

import { DatePickerInput } from "@/blocks/date-picker/b-date-picker-5";

const meta: Meta<typeof DatePickerInput> = {
  title: "Blocks/DatePicker/DatePickerInput",
  component: DatePickerInput,
};

export default meta;
type Story = StoryObj<typeof DatePickerInput>;

export const Default: Story = {};
