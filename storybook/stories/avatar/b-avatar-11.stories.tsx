import type { Meta, StoryObj } from "@storybook/react-vite";

import { PresenceAvatar } from "@/blocks/avatar/b-avatar-11";

const meta: Meta<typeof PresenceAvatar> = {
  title: "Blocks/Avatar/PresenceAvatar",
  component: PresenceAvatar,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PresenceAvatar>;

export const Default: Story = {};
