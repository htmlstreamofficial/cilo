import type { Meta, StoryObj } from "@storybook/react-vite";

import { StandoutBadges } from "@/blocks/badge/b-badge-8";

const meta: Meta<typeof StandoutBadges> = {
  title: "Blocks/Badge/StandoutBadges",
  component: StandoutBadges,
};

export default meta;
type Story = StoryObj<typeof StandoutBadges>;

export const Default: Story = {};
