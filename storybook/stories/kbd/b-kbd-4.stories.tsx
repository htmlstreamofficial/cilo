import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdTooltip } from "@/blocks/kbd/b-kbd-4";

const meta: Meta<typeof KbdTooltip> = {
  title: "Blocks/Kbd/KbdTooltip",
  component: KbdTooltip,
};

export default meta;
type Story = StoryObj<typeof KbdTooltip>;

export const Default: Story = {};
