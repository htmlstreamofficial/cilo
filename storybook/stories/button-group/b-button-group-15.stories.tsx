import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupWithFields } from "@/blocks/button-group/b-button-group-15";

const meta: Meta<typeof ButtonGroupWithFields> = {
  title: "Blocks/ButtonGroup/ButtonGroupWithFields",
  component: ButtonGroupWithFields,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupWithFields>;

export const Default: Story = {};
