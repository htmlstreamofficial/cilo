import type { Meta, StoryObj } from "@storybook/react-vite";

import { VoiceMessageBubble } from "@/blocks/bubble/b-bubble-20";

const meta: Meta<typeof VoiceMessageBubble> = {
  title: "Blocks/Bubble/VoiceMessageBubble",
  component: VoiceMessageBubble,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof VoiceMessageBubble>;

export const Default: Story = {};
