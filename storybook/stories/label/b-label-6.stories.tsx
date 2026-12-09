import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabelWrapping } from "@/blocks/label/b-label-6";

const meta: Meta<typeof LabelWrapping> = {
  title: "Blocks/Label/LabelWrapping",
  component: LabelWrapping,
};

export default meta;
type Story = StoryObj<typeof LabelWrapping>;

export const Default: Story = {};
