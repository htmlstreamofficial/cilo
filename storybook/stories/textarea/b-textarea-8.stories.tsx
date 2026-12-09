import type { Meta, StoryObj } from "@storybook/react-vite";

import { WordLimitTextarea } from "@/blocks/textarea/b-textarea-8";

const meta: Meta<typeof WordLimitTextarea> = {
  title: "Blocks/Textarea/WordLimitTextarea",
  component: WordLimitTextarea,
};

export default meta;
type Story = StoryObj<typeof WordLimitTextarea>;

export const Default: Story = {};
