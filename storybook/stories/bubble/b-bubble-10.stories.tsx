import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleReactions } from "@/blocks/bubble/b-bubble-10";

const meta: Meta<typeof ToggleReactions> = {
  title: "Blocks/Bubble/ToggleReactions",
  component: ToggleReactions,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ToggleReactions>;

export const Default: Story = {};
