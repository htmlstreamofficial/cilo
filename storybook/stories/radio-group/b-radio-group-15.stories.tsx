import type { Meta, StoryObj } from "@storybook/react-vite";

import { PlanDetailsLinkRadioGroup } from "@/blocks/radio-group/b-radio-group-15";

const meta: Meta<typeof PlanDetailsLinkRadioGroup> = {
  title: "Blocks/RadioGroup/PlanDetailsLinkRadioGroup",
  component: PlanDetailsLinkRadioGroup,
};

export default meta;
type Story = StoryObj<typeof PlanDetailsLinkRadioGroup>;

export const Default: Story = {};
