import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckboxDisabled } from "@/blocks/checkbox/b-checkbox-5";

const meta: Meta<typeof CheckboxDisabled> = {
  title: "Blocks/Checkbox/CheckboxDisabled",
  component: CheckboxDisabled,
};

export default meta;
type Story = StoryObj<typeof CheckboxDisabled>;

export const Default: Story = {};
