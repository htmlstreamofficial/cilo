import type { Meta, StoryObj } from "@storybook/react-vite";

import { FloorPickerRadioGroup } from "@/blocks/radio-group/b-radio-group-16";

const meta: Meta<typeof FloorPickerRadioGroup> = {
  title: "Blocks/RadioGroup/FloorPickerRadioGroup",
  component: FloorPickerRadioGroup,
};

export default meta;
type Story = StoryObj<typeof FloorPickerRadioGroup>;

export const Default: Story = {};
