import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographySmall } from "@/blocks/typography/b-typography-13";

const meta: Meta<typeof TypographySmall> = {
  title: "Blocks/Typography/TypographySmall",
  component: TypographySmall,
};

export default meta;
type Story = StoryObj<typeof TypographySmall>;

export const Default: Story = {};
