import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckboxGroup } from "@/blocks/checkbox/b-checkbox-6";

const meta: Meta<typeof CheckboxGroup> = {
  title: "Blocks/Checkbox/CheckboxGroup",
  component: CheckboxGroup,
};

export default meta;
type Story = StoryObj<typeof CheckboxGroup>;

export const Default: Story = {};
