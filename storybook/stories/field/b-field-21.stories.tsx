import type { Meta, StoryObj } from "@storybook/react-vite";

import { SaveWithNewerEdits } from "@/blocks/field/b-field-21";

const meta: Meta<typeof SaveWithNewerEdits> = {
  title: "Blocks/Field/SaveWithNewerEdits",
  component: SaveWithNewerEdits,
};

export default meta;
type Story = StoryObj<typeof SaveWithNewerEdits>;

export const Default: Story = {};
