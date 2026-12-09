import type { Meta, StoryObj } from "@storybook/react-vite";

import { AnswerMarkMenu } from "@/blocks/dropdown-menu/b-dropdown-menu-23";

const meta: Meta<typeof AnswerMarkMenu> = {
  title: "Blocks/DropdownMenu/AnswerMarkMenu",
  component: AnswerMarkMenu,
};

export default meta;
type Story = StoryObj<typeof AnswerMarkMenu>;

export const Default: Story = {};
