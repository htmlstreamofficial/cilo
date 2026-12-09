import type { Meta, StoryObj } from "@storybook/react-vite";

import { RequiredOnSubmitRadioGroup } from "@/blocks/radio-group/b-radio-group-14";

const meta: Meta<typeof RequiredOnSubmitRadioGroup> = {
  title: "Blocks/RadioGroup/RequiredOnSubmitRadioGroup",
  component: RequiredOnSubmitRadioGroup,
};

export default meta;
type Story = StoryObj<typeof RequiredOnSubmitRadioGroup>;

export const Default: Story = {};
