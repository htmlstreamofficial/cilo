import type { Meta, StoryObj } from "@storybook/react-vite";

import { ShowMoreCheckboxGroup } from "@/blocks/checkbox/b-checkbox-10";

const meta: Meta<typeof ShowMoreCheckboxGroup> = {
  title: "Blocks/Checkbox/ShowMoreCheckboxGroup",
  component: ShowMoreCheckboxGroup,
};

export default meta;
type Story = StoryObj<typeof ShowMoreCheckboxGroup>;

export const Default: Story = {};
