import type { Meta, StoryObj } from "@storybook/react-vite";

import { PasteCutAtLimit } from "@/blocks/textarea/b-textarea-7";

const meta: Meta<typeof PasteCutAtLimit> = {
  title: "Blocks/Textarea/PasteCutAtLimit",
  component: PasteCutAtLimit,
};

export default meta;
type Story = StoryObj<typeof PasteCutAtLimit>;

export const Default: Story = {};
