import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuickReplyBubbles } from "@/blocks/bubble/b-bubble-11";

const meta: Meta<typeof QuickReplyBubbles> = {
  title: "Blocks/Bubble/QuickReplyBubbles",
  component: QuickReplyBubbles,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof QuickReplyBubbles>;

export const Default: Story = {};
