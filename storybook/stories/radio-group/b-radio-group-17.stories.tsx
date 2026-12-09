import type { Meta, StoryObj } from "@storybook/react-vite";

import { AppearancePicker } from "@/blocks/radio-group/b-radio-group-17";

const meta: Meta<typeof AppearancePicker> = {
  title: "Blocks/RadioGroup/AppearancePicker",
  component: AppearancePicker,
};

export default meta;
type Story = StoryObj<typeof AppearancePicker>;

export const Default: Story = {};
