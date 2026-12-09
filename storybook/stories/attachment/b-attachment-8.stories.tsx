import type { Meta, StoryObj } from "@storybook/react-vite";

import { ImageAttachment } from "@/blocks/attachment/b-attachment-8";

const meta: Meta<typeof ImageAttachment> = {
  title: "Blocks/Attachment/ImageAttachment",
  component: ImageAttachment,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ImageAttachment>;

export const Default: Story = {};
