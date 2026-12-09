import type { Meta, StoryObj } from "@storybook/react-vite";

import { CountsPerMemberButtonGroup } from "@/blocks/button-group/b-button-group-22";

const meta: Meta<typeof CountsPerMemberButtonGroup> = {
  title: "Blocks/ButtonGroup/CountsPerMemberButtonGroup",
  component: CountsPerMemberButtonGroup,
};

export default meta;
type Story = StoryObj<typeof CountsPerMemberButtonGroup>;

export const Default: Story = {};
