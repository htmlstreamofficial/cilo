import type { Meta, StoryObj } from "@storybook/react-vite";

import { StartEndDatePickers } from "@/blocks/date-picker/b-date-picker-12";

const meta: Meta<typeof StartEndDatePickers> = {
  title: "Blocks/DatePicker/StartEndDatePickers",
  component: StartEndDatePickers,
};

export default meta;
type Story = StoryObj<typeof StartEndDatePickers>;

export const Default: Story = {};
