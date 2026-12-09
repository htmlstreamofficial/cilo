import type { Meta, StoryObj } from "@storybook/react-vite";

import { InlineSaveInputGroup } from "@/blocks/input-group/b-input-group-28";

const meta: Meta<typeof InlineSaveInputGroup> = {
  title: "Blocks/InputGroup/InlineSaveInputGroup",
  component: InlineSaveInputGroup,
};

export default meta;
type Story = StoryObj<typeof InlineSaveInputGroup>;

export const Default: Story = {};
