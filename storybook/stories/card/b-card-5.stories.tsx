import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardImage } from "@/blocks/card/b-card-5";

const meta: Meta<typeof CardImage> = {
  title: "Blocks/Card/CardImage",
  component: CardImage,
};

export default meta;
type Story = StoryObj<typeof CardImage>;

export const Default: Story = {};
