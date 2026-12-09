import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypingIndicatorBubble } from "@/blocks/bubble/b-bubble-22";

const meta: Meta<typeof TypingIndicatorBubble> = {
  title: "Blocks/Bubble/TypingIndicatorBubble",
  component: TypingIndicatorBubble,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TypingIndicatorBubble>;

export const Default: Story = {};
