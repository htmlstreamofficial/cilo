import type { Meta, StoryObj } from "@storybook/react-vite";

import { BubbleActions } from "@/blocks/bubble/b-bubble-17";

const meta: Meta<typeof BubbleActions> = {
  title: "Blocks/Bubble/BubbleActions",
  component: BubbleActions,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BubbleActions>;

export const Default: Story = {};
