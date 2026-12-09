import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProductTileAspectRatio } from "@/blocks/aspect-ratio/b-aspect-ratio-5";

const meta: Meta<typeof ProductTileAspectRatio> = {
  title: "Blocks/AspectRatio/ProductTileAspectRatio",
  component: ProductTileAspectRatio,
};

export default meta;
type Story = StoryObj<typeof ProductTileAspectRatio>;

export const Default: Story = {};
