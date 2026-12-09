import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardEdgeToEdge } from "@/blocks/card/b-card-4";

const meta: Meta<typeof CardEdgeToEdge> = {
  title: "Blocks/Card/CardEdgeToEdge",
  component: CardEdgeToEdge,
};

export default meta;
type Story = StoryObj<typeof CardEdgeToEdge>;

export const Default: Story = {};
