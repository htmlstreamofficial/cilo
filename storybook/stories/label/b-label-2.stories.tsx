import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabelWithInput } from "@/blocks/label/b-label-2";

const meta: Meta<typeof LabelWithInput> = {
  title: "Blocks/Label/LabelWithInput",
  component: LabelWithInput,
};

export default meta;
type Story = StoryObj<typeof LabelWithInput>;

export const Default: Story = {};
