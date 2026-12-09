import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardSmall } from "@/blocks/card/b-card-2";

const meta: Meta<typeof CardSmall> = {
  title: "Blocks/Card/CardSmall",
  component: CardSmall,
};

export default meta;
type Story = StoryObj<typeof CardSmall>;

export const Default: Story = {};
