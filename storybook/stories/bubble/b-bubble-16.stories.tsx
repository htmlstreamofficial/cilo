import type { Meta, StoryObj } from "@storybook/react-vite";

import { ConfirmationBubble } from "@/blocks/bubble/b-bubble-16";

const meta: Meta<typeof ConfirmationBubble> = {
  title: "Blocks/Bubble/ConfirmationBubble",
  component: ConfirmationBubble,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ConfirmationBubble>;

export const Default: Story = {};
