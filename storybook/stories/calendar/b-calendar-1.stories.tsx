import type { Meta, StoryObj } from "@storybook/react-vite";

import { CalendarDemo } from "@/blocks/calendar/b-calendar-1";

const meta: Meta<typeof CalendarDemo> = {
  title: "Blocks/Calendar/CalendarDemo",
  component: CalendarDemo,
};

export default meta;
type Story = StoryObj<typeof CalendarDemo>;

export const Default: Story = {};
