import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChoiceLimitCheckboxGroup } from "@/blocks/checkbox/b-checkbox-11";

const meta: Meta<typeof ChoiceLimitCheckboxGroup> = {
  title: "Blocks/Checkbox/ChoiceLimitCheckboxGroup",
  component: ChoiceLimitCheckboxGroup,
};

export default meta;
type Story = StoryObj<typeof ChoiceLimitCheckboxGroup>;

export const Default: Story = {};
