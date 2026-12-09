import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyList } from "@/blocks/typography/b-typography-9";

const meta: Meta<typeof TypographyList> = {
  title: "Blocks/Typography/TypographyList",
  component: TypographyList,
};

export default meta;
type Story = StoryObj<typeof TypographyList>;

export const Default: Story = {};
