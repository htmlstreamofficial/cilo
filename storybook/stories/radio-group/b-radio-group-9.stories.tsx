import type { Meta, StoryObj } from "@storybook/react-vite";

import { RecurrenceEndRadioGroup } from "@/blocks/radio-group/b-radio-group-9";

const meta: Meta<typeof RecurrenceEndRadioGroup> = {
  title: "Blocks/RadioGroup/RecurrenceEndRadioGroup",
  component: RecurrenceEndRadioGroup,
};

export default meta;
type Story = StoryObj<typeof RecurrenceEndRadioGroup>;

export const Default: Story = {};
