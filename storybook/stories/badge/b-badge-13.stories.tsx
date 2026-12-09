import type { Meta, StoryObj } from "@storybook/react-vite";

import { UnknownZeroCountBadge } from "@/blocks/badge/b-badge-13";

const meta: Meta<typeof UnknownZeroCountBadge> = {
  title: "Blocks/Badge/UnknownZeroCountBadge",
  component: UnknownZeroCountBadge,
};

export default meta;
type Story = StoryObj<typeof UnknownZeroCountBadge>;

export const Default: Story = {};
