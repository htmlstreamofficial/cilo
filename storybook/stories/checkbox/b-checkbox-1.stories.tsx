import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckboxDemo } from "@/blocks/checkbox/b-checkbox-1";

const meta: Meta<typeof CheckboxDemo> = {
  title: "Blocks/Checkbox/CheckboxDemo",
  component: CheckboxDemo,
};

export default meta;
type Story = StoryObj<typeof CheckboxDemo>;

export const Default: Story = {};
