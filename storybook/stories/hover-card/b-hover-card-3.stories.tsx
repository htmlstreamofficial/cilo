import type { Meta, StoryObj } from "@storybook/react-vite";

import { DialogHoverCard } from "@/blocks/hover-card/b-hover-card-3";

const meta: Meta<typeof DialogHoverCard> = {
  title: "Blocks/HoverCard/DialogHoverCard",
  component: DialogHoverCard,
  decorators: [
    (Story) => (
      <div className="flex min-h-96 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DialogHoverCard>;

export const Default: Story = {};
