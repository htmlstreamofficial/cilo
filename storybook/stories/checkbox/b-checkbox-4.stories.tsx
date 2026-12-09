import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckboxDescription } from "@/blocks/checkbox/b-checkbox-4";

const meta: Meta<typeof CheckboxDescription> = {
  title: "Blocks/Checkbox/CheckboxDescription",
  component: CheckboxDescription,
};

export default meta;
type Story = StoryObj<typeof CheckboxDescription>;

export const Default: Story = {};
