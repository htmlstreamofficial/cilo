import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabelledGroup } from "@/blocks/button-group/b-button-group-14";

const meta: Meta<typeof LabelledGroup> = {
  title: "Blocks/ButtonGroup/LabelledGroup",
  component: LabelledGroup,
};

export default meta;
type Story = StoryObj<typeof LabelledGroup>;

export const Default: Story = {};
