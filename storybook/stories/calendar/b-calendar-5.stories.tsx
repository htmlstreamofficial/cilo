import type { Meta, StoryObj } from "@storybook/react-vite";

import { CalendarCaption } from "@/blocks/calendar/b-calendar-5";

const meta: Meta<typeof CalendarCaption> = {
  title: "Blocks/Calendar/CalendarCaption",
  component: CalendarCaption,
};

export default meta;
type Story = StoryObj<typeof CalendarCaption>;

export const Default: Story = {};
