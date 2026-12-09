import type { Meta, StoryObj } from "@storybook/react-vite";

import { UnavailableReasonsCalendar } from "@/blocks/calendar/b-calendar-18";

const meta: Meta<typeof UnavailableReasonsCalendar> = {
  title: "Blocks/Calendar/UnavailableReasonsCalendar",
  component: UnavailableReasonsCalendar,
};

export default meta;
type Story = StoryObj<typeof UnavailableReasonsCalendar>;

export const Default: Story = {};
