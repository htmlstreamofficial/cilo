import type { Meta, StoryObj } from "@storybook/react-vite";

import { AwaitedStatusBadge } from "@/blocks/badge/b-badge-16";

const meta: Meta<typeof AwaitedStatusBadge> = {
  title: "Blocks/Badge/AwaitedStatusBadge",
  component: AwaitedStatusBadge,
};

export default meta;
type Story = StoryObj<typeof AwaitedStatusBadge>;

export const Default: Story = {};
