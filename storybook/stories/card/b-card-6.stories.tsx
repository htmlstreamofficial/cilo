import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardHeaderWithBorder } from "@/blocks/card/b-card-6";

const meta: Meta<typeof CardHeaderWithBorder> = {
  title: "Blocks/Card/CardHeaderWithBorder",
  component: CardHeaderWithBorder,
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CardHeaderWithBorder>;

export const Default: Story = {};
