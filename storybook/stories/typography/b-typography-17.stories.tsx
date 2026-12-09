import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyCommandOutput } from "@/blocks/typography/b-typography-17";

const meta: Meta<typeof TypographyCommandOutput> = {
  title: "Blocks/Typography/TypographyCommandOutput",
  component: TypographyCommandOutput,
};

export default meta;
type Story = StoryObj<typeof TypographyCommandOutput>;

export const Default: Story = {};
