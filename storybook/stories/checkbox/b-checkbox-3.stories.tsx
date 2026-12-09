import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckboxBasic } from "@/blocks/checkbox/b-checkbox-3";

const meta: Meta<typeof CheckboxBasic> = {
  title: "Blocks/Checkbox/CheckboxBasic",
  component: CheckboxBasic,
};

export default meta;
type Story = StoryObj<typeof CheckboxBasic>;

export const Default: Story = {};
