import type { Meta, StoryObj } from "@storybook/react-vite";

import { PersianCalendar } from "@/blocks/calendar/b-calendar-2";

const meta: Meta<typeof PersianCalendar> = {
  title: "Blocks/Calendar/PersianCalendar",
  component: PersianCalendar,
};

export default meta;
type Story = StoryObj<typeof PersianCalendar>;

export const Default: Story = {};
