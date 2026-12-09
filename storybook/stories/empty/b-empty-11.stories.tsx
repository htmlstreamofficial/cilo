import type { Meta, StoryObj } from "@storybook/react-vite";

import { AccessRestrictedEmpty } from "@/blocks/empty/b-empty-11";

const meta: Meta<typeof AccessRestrictedEmpty> = {
  title: "Blocks/Empty/AccessRestrictedEmpty",
  component: AccessRestrictedEmpty,
};

export default meta;
type Story = StoryObj<typeof AccessRestrictedEmpty>;

export const Default: Story = {};
