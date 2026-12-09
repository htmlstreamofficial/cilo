import type { Meta, StoryObj } from "@storybook/react-vite";

import { RangeWithApplyDatePicker } from "@/blocks/date-picker/b-date-picker-17";

const meta: Meta<typeof RangeWithApplyDatePicker> = {
  title: "Blocks/DatePicker/RangeWithApplyDatePicker",
  component: RangeWithApplyDatePicker,
};

export default meta;
type Story = StoryObj<typeof RangeWithApplyDatePicker>;

export const Default: Story = {};
