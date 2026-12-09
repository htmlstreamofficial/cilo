import type { Meta, StoryObj } from "@storybook/react-vite";

import { TextareaWithCostNote } from "@/blocks/textarea/b-textarea-6";

const meta: Meta<typeof TextareaWithCostNote> = {
  title: "Blocks/Textarea/TextareaWithCostNote",
  component: TextareaWithCostNote,
};

export default meta;
type Story = StoryObj<typeof TextareaWithCostNote>;

export const Default: Story = {};
