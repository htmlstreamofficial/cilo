import type { Meta, StoryObj } from "@storybook/react-vite";

import { ImageAfterText } from "@/blocks/skeleton/b-skeleton-8";

const meta: Meta<typeof ImageAfterText> = {
  title: "Blocks/Skeleton/ImageAfterText",
  component: ImageAfterText,
};

export default meta;
type Story = StoryObj<typeof ImageAfterText>;

export const Default: Story = {};
