import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardFooterWithBorder } from "@/blocks/card/b-card-7";

const meta: Meta<typeof CardFooterWithBorder> = {
  title: "Blocks/Card/CardFooterWithBorder",
  component: CardFooterWithBorder,
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CardFooterWithBorder>;

export const Default: Story = {};
