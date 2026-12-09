import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckboxInvalid } from "@/blocks/checkbox/b-checkbox-2";

const meta: Meta<typeof CheckboxInvalid> = {
  title: "Blocks/Checkbox/CheckboxInvalid",
  component: CheckboxInvalid,
};

export default meta;
type Story = StoryObj<typeof CheckboxInvalid>;

export const Default: Story = {};
