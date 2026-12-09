import type { Meta, StoryObj } from "@storybook/react-vite";

import { StreamingBubble } from "@/blocks/bubble/b-bubble-14";

const meta: Meta<typeof StreamingBubble> = {
  title: "Blocks/Bubble/StreamingBubble",
  component: StreamingBubble,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof StreamingBubble>;

export const Default: Story = {};
