import type { Meta, StoryObj } from "@storybook/react-vite";

import { RangeDatePickerWithPresets } from "@/blocks/date-picker/b-date-picker-9";

const meta: Meta<typeof RangeDatePickerWithPresets> = {
  title: "Blocks/DatePicker/RangeDatePickerWithPresets",
  component: RangeDatePickerWithPresets,
};

export default meta;
type Story = StoryObj<typeof RangeDatePickerWithPresets>;

export const Default: Story = {};
