import type { Meta, StoryObj } from "@storybook/react-vite";

import { LinkAttachment } from "@/blocks/attachment/b-attachment-12";

const meta: Meta<typeof LinkAttachment> = {
  title: "Blocks/Attachment/LinkAttachment",
  component: LinkAttachment,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LinkAttachment>;

export const Default: Story = {};
