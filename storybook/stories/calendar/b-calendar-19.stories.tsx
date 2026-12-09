import type { Meta, StoryObj } from "@storybook/react-vite";

import { ReadOnlyCalendar } from "@/blocks/calendar/b-calendar-19";

const meta: Meta<typeof ReadOnlyCalendar> = {
  title: "Blocks/Calendar/ReadOnlyCalendar",
  component: ReadOnlyCalendar,
};

export default meta;
type Story = StoryObj<typeof ReadOnlyCalendar>;

export const Default: Story = {};
