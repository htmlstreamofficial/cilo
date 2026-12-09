import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdDemo } from "@/blocks/kbd/b-kbd-1";

const meta: Meta<typeof KbdDemo> = {
  title: "Blocks/Kbd/KbdDemo",
  component: KbdDemo,
};

export default meta;
type Story = StoryObj<typeof KbdDemo>;

export const Default: Story = {};
