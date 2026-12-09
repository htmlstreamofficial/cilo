import type { Meta, StoryObj } from "@storybook/react-vite";

import { LinkBubble } from "@/blocks/bubble/b-bubble-12";

const meta: Meta<typeof LinkBubble> = {
  title: "Blocks/Bubble/LinkBubble",
  component: LinkBubble,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LinkBubble>;

export const Default: Story = {};
