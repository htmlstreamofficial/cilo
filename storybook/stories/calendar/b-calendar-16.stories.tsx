import type { Meta, StoryObj } from "@storybook/react-vite";

import { ConstrainedStayCalendar } from "@/blocks/calendar/b-calendar-16";

const meta: Meta<typeof ConstrainedStayCalendar> = {
  title: "Blocks/Calendar/ConstrainedStayCalendar",
  component: ConstrainedStayCalendar,
};

export default meta;
type Story = StoryObj<typeof ConstrainedStayCalendar>;

export const Default: Story = {};
