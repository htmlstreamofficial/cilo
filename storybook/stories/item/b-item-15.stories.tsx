import type { Meta, StoryObj } from "@storybook/react-vite";

import { DefaultChoiceItems } from "@/blocks/item/b-item-15";

const meta: Meta<typeof DefaultChoiceItems> = {
  title: "Blocks/Item/DefaultChoiceItems",
  component: DefaultChoiceItems,
};

export default meta;
type Story = StoryObj<typeof DefaultChoiceItems>;

export const Default: Story = {};
