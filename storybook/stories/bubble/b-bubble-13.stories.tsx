import type { Meta, StoryObj } from "@storybook/react-vite";

import { FailedMessageBubble } from "@/blocks/bubble/b-bubble-13";

const meta: Meta<typeof FailedMessageBubble> = {
  title: "Blocks/Bubble/FailedMessageBubble",
  component: FailedMessageBubble,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FailedMessageBubble>;

export const Default: Story = {};
