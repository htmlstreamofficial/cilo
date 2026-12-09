import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerMembership } from "@/blocks/marker/b-marker-13";

const meta: Meta<typeof MarkerMembership> = {
  title: "Blocks/Marker/MarkerMembership",
  component: MarkerMembership,
};

export default meta;
type Story = StoryObj<typeof MarkerMembership>;

export const Default: Story = {};
