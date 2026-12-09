import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupSubjectText } from "@/blocks/button-group/b-button-group-13";

const meta: Meta<typeof GroupSubjectText> = {
  title: "Blocks/ButtonGroup/GroupSubjectText",
  component: GroupSubjectText,
};

export default meta;
type Story = StoryObj<typeof GroupSubjectText>;

export const Default: Story = {};
