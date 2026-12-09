import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputFile } from "@/blocks/input/b-input-7";

const meta: Meta<typeof InputFile> = {
  title: "Blocks/Input/InputFile",
  component: InputFile,
};

export default meta;
type Story = StoryObj<typeof InputFile>;

export const Default: Story = {};
