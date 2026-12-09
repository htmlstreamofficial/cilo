import type { Meta, StoryObj } from "@storybook/react-vite";

import { ClearableOptionalRadioGroup } from "@/blocks/radio-group/b-radio-group-13";

const meta: Meta<typeof ClearableOptionalRadioGroup> = {
  title: "Blocks/RadioGroup/ClearableOptionalRadioGroup",
  component: ClearableOptionalRadioGroup,
};

export default meta;
type Story = StoryObj<typeof ClearableOptionalRadioGroup>;

export const Default: Story = {};
