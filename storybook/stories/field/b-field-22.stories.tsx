import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupRangeError } from "@/blocks/field/b-field-22";

const meta: Meta<typeof GroupRangeError> = {
  title: "Blocks/Field/GroupRangeError",
  component: GroupRangeError,
};

export default meta;
type Story = StoryObj<typeof GroupRangeError>;

export const Default: Story = {};
