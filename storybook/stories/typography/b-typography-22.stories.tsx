import type { Meta, StoryObj } from "@storybook/react-vite";

import { SuggestedEdits } from "@/blocks/typography/b-typography-22";

const meta: Meta<typeof SuggestedEdits> = {
  title: "Blocks/Typography/SuggestedEdits",
  component: SuggestedEdits,
};

export default meta;
type Story = StoryObj<typeof SuggestedEdits>;

export const Default: Story = {};
