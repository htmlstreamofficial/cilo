import type { Meta, StoryObj } from "@storybook/react-vite";

import { ClearedUndoEmpty } from "@/blocks/empty/b-empty-12";

const meta: Meta<typeof ClearedUndoEmpty> = {
  title: "Blocks/Empty/ClearedUndoEmpty",
  component: ClearedUndoEmpty,
};

export default meta;
type Story = StoryObj<typeof ClearedUndoEmpty>;

export const Default: Story = {};
