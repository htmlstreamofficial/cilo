import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconLabelButtons } from "@/blocks/button/b-button-10";

const meta: Meta<typeof IconLabelButtons> = {
  title: "Blocks/Button/IconLabelButtons",
  component: IconLabelButtons,
};

export default meta;
type Story = StoryObj<typeof IconLabelButtons>;

export const Default: Story = {};
