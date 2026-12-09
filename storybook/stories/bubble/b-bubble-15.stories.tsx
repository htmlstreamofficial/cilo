import type { Meta, StoryObj } from "@storybook/react-vite";

import { MediaBubble } from "@/blocks/bubble/b-bubble-15";

const meta: Meta<typeof MediaBubble> = {
  title: "Blocks/Bubble/MediaBubble",
  component: MediaBubble,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MediaBubble>;

export const Default: Story = {};
