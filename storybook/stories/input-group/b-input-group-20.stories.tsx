import type { Meta, StoryObj } from "@storybook/react-vite";

import { GenerateCodeInputGroup } from "@/blocks/input-group/b-input-group-20";

const meta: Meta<typeof GenerateCodeInputGroup> = {
  title: "Blocks/InputGroup/GenerateCodeInputGroup",
  component: GenerateCodeInputGroup,
};

export default meta;
type Story = StoryObj<typeof GenerateCodeInputGroup>;

export const Default: Story = {};
