import type { Meta, StoryObj } from "@storybook/react-vite";

import { MultipleCalendar } from "@/blocks/calendar/b-calendar-11";

const meta: Meta<typeof MultipleCalendar> = {
  title: "Blocks/Calendar/MultipleCalendar",
  component: MultipleCalendar,
};

export default meta;
type Story = StoryObj<typeof MultipleCalendar>;

export const Default: Story = {};
