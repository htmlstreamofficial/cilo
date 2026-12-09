import type { Meta, StoryObj } from "@storybook/react-vite";

import { EndsOnDatePicker } from "@/blocks/date-picker/b-date-picker-13";

const meta: Meta<typeof EndsOnDatePicker> = {
  title: "Blocks/DatePicker/EndsOnDatePicker",
  component: EndsOnDatePicker,
};

export default meta;
type Story = StoryObj<typeof EndsOnDatePicker>;

export const Default: Story = {};
