import type { Meta, StoryObj } from "@storybook/react-vite";

import { DatePickerNaturalLanguage } from "@/blocks/date-picker/b-date-picker-7";

const meta: Meta<typeof DatePickerNaturalLanguage> = {
  title: "Blocks/DatePicker/DatePickerNaturalLanguage",
  component: DatePickerNaturalLanguage,
};

export default meta;
type Story = StoryObj<typeof DatePickerNaturalLanguage>;

export const Default: Story = {};
