import type { Meta, StoryObj } from "@storybook/react-vite";

import { RevertToSaved } from "@/blocks/field/b-field-23";

const meta: Meta<typeof RevertToSaved> = {
  title: "Blocks/Field/RevertToSaved",
  component: RevertToSaved,
};

export default meta;
type Story = StoryObj<typeof RevertToSaved>;

export const Default: Story = {};
