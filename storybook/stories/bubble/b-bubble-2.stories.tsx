import type { Meta, StoryObj } from "@storybook/react-vite";

import { BubbleVariantsDemo } from "@/blocks/bubble/b-bubble-2";

const meta: Meta<typeof BubbleVariantsDemo> = {
  title: "Blocks/Bubble/BubbleVariantsDemo",
  component: BubbleVariantsDemo,
};

export default meta;
type Story = StoryObj<typeof BubbleVariantsDemo>;

export const Default: Story = {};
