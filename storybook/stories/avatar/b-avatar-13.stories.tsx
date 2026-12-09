import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarUpload } from "@/blocks/avatar/b-avatar-13";

const meta: Meta<typeof AvatarUpload> = {
  title: "Blocks/Avatar/AvatarUpload",
  component: AvatarUpload,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AvatarUpload>;

export const Default: Story = {};
