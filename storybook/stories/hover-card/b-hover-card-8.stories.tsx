import type { Meta, StoryObj } from "@storybook/react-vite";

import { GlossaryTermHoverCard } from "@/blocks/hover-card/b-hover-card-8";

const meta: Meta<typeof GlossaryTermHoverCard> = {
  title: "Blocks/HoverCard/GlossaryTermHoverCard",
  component: GlossaryTermHoverCard,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof GlossaryTermHoverCard>;

export const Default: Story = {};
