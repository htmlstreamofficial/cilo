import type { Meta, StoryObj } from "@storybook/react-vite";

import { SearchWithClearInputGroup } from "@/blocks/input-group/b-input-group-25";

const meta: Meta<typeof SearchWithClearInputGroup> = {
  title: "Blocks/InputGroup/SearchWithClearInputGroup",
  component: SearchWithClearInputGroup,
};

export default meta;
type Story = StoryObj<typeof SearchWithClearInputGroup>;

export const Default: Story = {};
