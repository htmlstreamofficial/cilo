import type { Meta, StoryObj } from "@storybook/react-vite";

import { CitationHoverCard } from "@/blocks/hover-card/b-hover-card-4";

const meta: Meta<typeof CitationHoverCard> = {
  title: "Blocks/HoverCard/CitationHoverCard",
  component: CitationHoverCard,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CitationHoverCard>;

export const Default: Story = {};
