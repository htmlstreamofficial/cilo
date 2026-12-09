import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkeletonText } from "@/blocks/skeleton/b-skeleton-4";

const meta: Meta<typeof SkeletonText> = {
  title: "Blocks/Skeleton/SkeletonText",
  component: SkeletonText,
};

export default meta;
type Story = StoryObj<typeof SkeletonText>;

export const Default: Story = {};
