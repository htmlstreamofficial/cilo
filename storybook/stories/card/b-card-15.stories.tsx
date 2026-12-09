import type { Meta, StoryObj } from "@storybook/react-vite";

import { DismissWithUndoCards } from "@/blocks/card/b-card-15";

const meta: Meta<typeof DismissWithUndoCards> = {
  title: "Blocks/Card/DismissWithUndoCards",
  component: DismissWithUndoCards,
};

export default meta;
type Story = StoryObj<typeof DismissWithUndoCards>;

export const Default: Story = {};
