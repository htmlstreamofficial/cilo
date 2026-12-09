import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdInputGroup } from "@/blocks/kbd/b-kbd-5";

const meta: Meta<typeof KbdInputGroup> = {
  title: "Blocks/Kbd/KbdInputGroup",
  component: KbdInputGroup,
};

export default meta;
type Story = StoryObj<typeof KbdInputGroup>;

export const Default: Story = {};
