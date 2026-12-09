import type { Meta, StoryObj } from "@storybook/react-vite";

import { AsyncLinkPreviewHoverCard } from "@/blocks/hover-card/b-hover-card-6";

const meta: Meta<typeof AsyncLinkPreviewHoverCard> = {
  title: "Blocks/HoverCard/AsyncLinkPreviewHoverCard",
  component: AsyncLinkPreviewHoverCard,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AsyncLinkPreviewHoverCard>;

export const Default: Story = {};
