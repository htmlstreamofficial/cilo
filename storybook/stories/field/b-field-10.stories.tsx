import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldChoiceCard } from "@/blocks/field/b-field-10";

const meta: Meta<typeof FieldChoiceCard> = {
  title: "Blocks/Field/FieldChoiceCard",
  component: FieldChoiceCard,
};

export default meta;
type Story = StoryObj<typeof FieldChoiceCard>;

export const Default: Story = {};
