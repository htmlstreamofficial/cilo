import type { Meta, StoryObj } from "@storybook/react-vite";

import { DelayedFallbackAvatar } from "@/blocks/avatar/b-avatar-10";

const meta: Meta<typeof DelayedFallbackAvatar> = {
  title: "Blocks/Avatar/DelayedFallbackAvatar",
  component: DelayedFallbackAvatar,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DelayedFallbackAvatar>;

export const Default: Story = {};
