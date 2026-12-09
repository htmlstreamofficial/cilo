import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupCustom } from "@/blocks/input-group/b-input-group-13";

const meta: Meta<typeof InputGroupCustom> = {
  title: "Blocks/InputGroup/InputGroupCustom",
  component: InputGroupCustom,
};

export default meta;
type Story = StoryObj<typeof InputGroupCustom>;

export const Default: Story = {};
