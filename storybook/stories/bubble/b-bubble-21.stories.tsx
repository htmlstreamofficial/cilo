import type { Meta, StoryObj } from "@storybook/react-vite";

import { EditedDeletedBubble } from "@/blocks/bubble/b-bubble-21";

const meta: Meta<typeof EditedDeletedBubble> = {
  title: "Blocks/Bubble/EditedDeletedBubble",
  component: EditedDeletedBubble,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof EditedDeletedBubble>;

export const Default: Story = {};
