import type { Meta, StoryObj } from "@storybook/react-vite";

import { FramedInsetRowsCard } from "@/blocks/card/b-card-17";

const meta: Meta<typeof FramedInsetRowsCard> = {
  title: "Blocks/Card/FramedInsetRowsCard",
  component: FramedInsetRowsCard,
};

export default meta;
type Story = StoryObj<typeof FramedInsetRowsCard>;

export const Default: Story = {};
