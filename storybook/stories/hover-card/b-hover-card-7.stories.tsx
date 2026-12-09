import type { Meta, StoryObj } from "@storybook/react-vite";

import { ImageLinkHoverCard } from "@/blocks/hover-card/b-hover-card-7";

const meta: Meta<typeof ImageLinkHoverCard> = {
  title: "Blocks/HoverCard/ImageLinkHoverCard",
  component: ImageLinkHoverCard,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ImageLinkHoverCard>;

export const Default: Story = {};
