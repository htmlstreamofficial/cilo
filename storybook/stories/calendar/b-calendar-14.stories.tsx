import type { Meta, StoryObj } from "@storybook/react-vite";

import { OfferEndDate } from "@/blocks/calendar/b-calendar-14";

const meta: Meta<typeof OfferEndDate> = {
  title: "Blocks/Calendar/OfferEndDate",
  component: OfferEndDate,
};

export default meta;
type Story = StoryObj<typeof OfferEndDate>;

export const Default: Story = {};
