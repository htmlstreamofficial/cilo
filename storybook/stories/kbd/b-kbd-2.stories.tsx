import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdGroupExample } from "@/blocks/kbd/b-kbd-2";

const meta: Meta<typeof KbdGroupExample> = {
  title: "Blocks/Kbd/KbdGroupExample",
  component: KbdGroupExample,
};

export default meta;
type Story = StoryObj<typeof KbdGroupExample>;

export const Default: Story = {};
