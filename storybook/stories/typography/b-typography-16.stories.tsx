import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyCommandWithCopy } from "@/blocks/typography/b-typography-16";

const meta: Meta<typeof TypographyCommandWithCopy> = {
  title: "Blocks/Typography/TypographyCommandWithCopy",
  component: TypographyCommandWithCopy,
};

export default meta;
type Story = StoryObj<typeof TypographyCommandWithCopy>;

export const Default: Story = {};
