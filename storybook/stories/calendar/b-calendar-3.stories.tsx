import type { Meta, StoryObj } from "@storybook/react-vite";

import { CalendarBasic } from "@/blocks/calendar/b-calendar-3";

const meta: Meta<typeof CalendarBasic> = {
  title: "Blocks/Calendar/CalendarBasic",
  component: CalendarBasic,
};

export default meta;
type Story = StoryObj<typeof CalendarBasic>;

export const Default: Story = {};
