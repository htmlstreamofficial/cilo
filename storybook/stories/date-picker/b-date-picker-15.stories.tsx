import type { Meta, StoryObj } from "@storybook/react-vite";

import { ClearableDatePicker } from "@/blocks/date-picker/b-date-picker-15";

const meta: Meta<typeof ClearableDatePicker> = {
  title: "Blocks/DatePicker/ClearableDatePicker",
  component: ClearableDatePicker,
};

export default meta;
type Story = StoryObj<typeof ClearableDatePicker>;

export const Default: Story = {};
