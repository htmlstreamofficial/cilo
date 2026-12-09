import type { Meta, StoryObj } from "@storybook/react-vite";

import { HowToReadCard } from "@/blocks/card/b-card-19";

const meta: Meta<typeof HowToReadCard> = {
  title: "Blocks/Card/HowToReadCard",
  component: HowToReadCard,
};

export default meta;
type Story = StoryObj<typeof HowToReadCard>;

export const Default: Story = {};
