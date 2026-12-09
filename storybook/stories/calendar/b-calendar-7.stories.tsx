import type { Meta, StoryObj } from "@storybook/react-vite";

import { CalendarWithTime } from "@/blocks/calendar/b-calendar-7";

const meta: Meta<typeof CalendarWithTime> = {
  title: "Blocks/Calendar/CalendarWithTime",
  component: CalendarWithTime,
};

export default meta;
type Story = StoryObj<typeof CalendarWithTime>;

export const Default: Story = {};
