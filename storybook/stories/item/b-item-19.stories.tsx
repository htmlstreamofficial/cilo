import type { Meta, StoryObj } from "@storybook/react-vite";

import { ThumbnailFallbackItems } from "@/blocks/item/b-item-19";

const meta: Meta<typeof ThumbnailFallbackItems> = {
  title: "Blocks/Item/ThumbnailFallbackItems",
  component: ThumbnailFallbackItems,
};

export default meta;
type Story = StoryObj<typeof ThumbnailFallbackItems>;

export const Default: Story = {};
