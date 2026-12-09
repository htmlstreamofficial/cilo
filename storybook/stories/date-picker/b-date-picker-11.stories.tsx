import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollableContainerDatePicker } from "@/blocks/date-picker/b-date-picker-11";

const meta: Meta<typeof ScrollableContainerDatePicker> = {
  title: "Blocks/DatePicker/ScrollableContainerDatePicker",
  component: ScrollableContainerDatePicker,
};

export default meta;
type Story = StoryObj<typeof ScrollableContainerDatePicker>;

export const Default: Story = {};
