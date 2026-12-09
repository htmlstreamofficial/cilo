import type { Meta, StoryObj } from "@storybook/react-vite";

import { CalendarWithPresets } from "@/blocks/calendar/b-calendar-6";

const meta: Meta<typeof CalendarWithPresets> = {
  title: "Blocks/Calendar/CalendarWithPresets",
  component: CalendarWithPresets,
};

export default meta;
type Story = StoryObj<typeof CalendarWithPresets>;

export const Default: Story = {};
