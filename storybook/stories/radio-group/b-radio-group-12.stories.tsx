import type { Meta, StoryObj } from "@storybook/react-vite";

import { RetiredSavedAnswerRadioGroup } from "@/blocks/radio-group/b-radio-group-12";

const meta: Meta<typeof RetiredSavedAnswerRadioGroup> = {
  title: "Blocks/RadioGroup/RetiredSavedAnswerRadioGroup",
  component: RetiredSavedAnswerRadioGroup,
};

export default meta;
type Story = StoryObj<typeof RetiredSavedAnswerRadioGroup>;

export const Default: Story = {};
