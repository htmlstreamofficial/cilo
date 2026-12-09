import type { Meta, StoryObj } from "@storybook/react-vite";

import { BasicAttachment } from "@/blocks/attachment/b-attachment-7";

const meta: Meta<typeof BasicAttachment> = {
  title: "Blocks/Attachment/BasicAttachment",
  component: BasicAttachment,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BasicAttachment>;

export const Default: Story = {};
