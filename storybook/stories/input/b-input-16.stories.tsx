import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputInlineRename } from "@/blocks/input/b-input-16";

const meta: Meta<typeof InputInlineRename> = {
  title: "Blocks/Input/InputInlineRename",
  component: InputInlineRename,
};

export default meta;
type Story = StoryObj<typeof InputInlineRename>;

export const Default: Story = {};
