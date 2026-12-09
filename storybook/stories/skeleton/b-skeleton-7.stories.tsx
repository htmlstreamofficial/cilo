import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkeletonSlots } from "@/blocks/skeleton/b-skeleton-7";

const meta: Meta<typeof SkeletonSlots> = {
  title: "Blocks/Skeleton/SkeletonSlots",
  component: SkeletonSlots,
};

export default meta;
type Story = StoryObj<typeof SkeletonSlots>;

export const Default: Story = {};
