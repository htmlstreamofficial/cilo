import type { Meta, StoryObj } from "@storybook/react-vite";

import { NoneOfTheseCheckboxGroup } from "@/blocks/checkbox/b-checkbox-12";

const meta: Meta<typeof NoneOfTheseCheckboxGroup> = {
  title: "Blocks/Checkbox/NoneOfTheseCheckboxGroup",
  component: NoneOfTheseCheckboxGroup,
};

export default meta;
type Story = StoryObj<typeof NoneOfTheseCheckboxGroup>;

export const Default: Story = {};
