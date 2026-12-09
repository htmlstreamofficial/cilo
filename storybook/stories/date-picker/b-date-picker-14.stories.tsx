import type { Meta, StoryObj } from "@storybook/react-vite";

import { StrictTypedDatePicker } from "@/blocks/date-picker/b-date-picker-14";

const meta: Meta<typeof StrictTypedDatePicker> = {
  title: "Blocks/DatePicker/StrictTypedDatePicker",
  component: StrictTypedDatePicker,
};

export default meta;
type Story = StoryObj<typeof StrictTypedDatePicker>;

export const Default: Story = {};
