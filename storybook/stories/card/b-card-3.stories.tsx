import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardSpacing } from "@/blocks/card/b-card-3";

const meta: Meta<typeof CardSpacing> = {
  title: "Blocks/Card/CardSpacing",
  component: CardSpacing,
};

export default meta;
type Story = StoryObj<typeof CardSpacing>;

export const Default: Story = {};
