import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputRequired } from "@/blocks/input/b-input-10";

const meta: Meta<typeof InputRequired> = {
  title: "Blocks/Input/InputRequired",
  component: InputRequired,
};

export default meta;
type Story = StoryObj<typeof InputRequired>;

export const Default: Story = {};
