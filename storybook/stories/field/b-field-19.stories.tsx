import type { Meta, StoryObj } from "@storybook/react-vite";

import { LookupField } from "@/blocks/field/b-field-19";

const meta: Meta<typeof LookupField> = {
  title: "Blocks/Field/LookupField",
  component: LookupField,
};

export default meta;
type Story = StoryObj<typeof LookupField>;

export const Default: Story = {};
