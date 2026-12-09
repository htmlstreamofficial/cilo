import type { Meta, StoryObj } from "@storybook/react-vite";

import { CountSegmentBadge } from "@/blocks/badge/b-badge-11";

const meta: Meta<typeof CountSegmentBadge> = {
  title: "Blocks/Badge/CountSegmentBadge",
  component: CountSegmentBadge,
};

export default meta;
type Story = StoryObj<typeof CountSegmentBadge>;

export const Default: Story = {};
