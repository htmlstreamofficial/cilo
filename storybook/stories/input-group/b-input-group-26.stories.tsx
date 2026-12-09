import type { Meta, StoryObj } from "@storybook/react-vite";

import { CharacterCountInputGroup } from "@/blocks/input-group/b-input-group-26";

const meta: Meta<typeof CharacterCountInputGroup> = {
  title: "Blocks/InputGroup/CharacterCountInputGroup",
  component: CharacterCountInputGroup,
};

export default meta;
type Story = StoryObj<typeof CharacterCountInputGroup>;

export const Default: Story = {};
