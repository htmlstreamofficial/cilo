import type { Meta, StoryObj } from "@storybook/react-vite";

import { AgreementCheckbox } from "@/blocks/checkbox/b-checkbox-14";

const meta: Meta<typeof AgreementCheckbox> = {
  title: "Blocks/Checkbox/AgreementCheckbox",
  component: AgreementCheckbox,
};

export default meta;
type Story = StoryObj<typeof AgreementCheckbox>;

export const Default: Story = {};
