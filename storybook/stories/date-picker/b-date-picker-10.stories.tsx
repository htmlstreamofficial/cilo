import type { Meta, StoryObj } from "@storybook/react-vite";

import { RangeDatePickerWithTime } from "@/blocks/date-picker/b-date-picker-10";

const meta: Meta<typeof RangeDatePickerWithTime> = {
  title: "Blocks/DatePicker/RangeDatePickerWithTime",
  component: RangeDatePickerWithTime,
};

export default meta;
type Story = StoryObj<typeof RangeDatePickerWithTime>;

export const Default: Story = {};
