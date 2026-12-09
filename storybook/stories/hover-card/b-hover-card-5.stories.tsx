import type { Meta, StoryObj } from "@storybook/react-vite";

import { PersonMentionHoverCard } from "@/blocks/hover-card/b-hover-card-5";

const meta: Meta<typeof PersonMentionHoverCard> = {
  title: "Blocks/HoverCard/PersonMentionHoverCard",
  component: PersonMentionHoverCard,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PersonMentionHoverCard>;

export const Default: Story = {};
