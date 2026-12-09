import type { Meta, StoryObj } from "@storybook/react-vite";

import { SeasonWindowCalendar } from "@/blocks/calendar/b-calendar-21";

const meta: Meta<typeof SeasonWindowCalendar> = {
  title: "Blocks/Calendar/SeasonWindowCalendar",
  component: SeasonWindowCalendar,
};

export default meta;
type Story = StoryObj<typeof SeasonWindowCalendar>;

export const Default: Story = {};
