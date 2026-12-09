import type { Meta, StoryObj } from "@storybook/react-vite";

import { FocalPointAspectRatio } from "@/blocks/aspect-ratio/b-aspect-ratio-6";

const meta: Meta<typeof FocalPointAspectRatio> = {
  title: "Blocks/AspectRatio/FocalPointAspectRatio",
  component: FocalPointAspectRatio,
};

export default meta;
type Story = StoryObj<typeof FocalPointAspectRatio>;

export const Default: Story = {};
