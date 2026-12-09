import type { Meta, StoryObj } from "@storybook/react-vite";

import { CalendarRange } from "@/blocks/calendar/b-calendar-4";

const meta: Meta<typeof CalendarRange> = {
  title: "Blocks/Calendar/CalendarRange",
  component: CalendarRange,
};

export default meta;
type Story = StoryObj<typeof CalendarRange>;

export const Default: Story = {};
