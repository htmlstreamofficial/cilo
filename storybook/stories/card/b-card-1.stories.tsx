import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardDemo } from "@/blocks/card/b-card-1";

const meta: Meta<typeof CardDemo> = {
  title: "Blocks/Card/CardDemo",
  component: CardDemo,
};

export default meta;
type Story = StoryObj<typeof CardDemo>;

export const Default: Story = {};
