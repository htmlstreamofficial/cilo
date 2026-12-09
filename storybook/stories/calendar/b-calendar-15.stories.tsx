import type { Meta, StoryObj } from "@storybook/react-vite";

import { CalendarEventDots } from "@/blocks/calendar/b-calendar-15";

const meta: Meta<typeof CalendarEventDots> = {
  title: "Blocks/Calendar/CalendarEventDots",
  component: CalendarEventDots,
};

export default meta;
type Story = StoryObj<typeof CalendarEventDots>;

export const Default: Story = {};
