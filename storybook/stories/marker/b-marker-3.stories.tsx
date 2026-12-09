import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerStatus } from "@/blocks/marker/b-marker-3";

const meta: Meta<typeof MarkerStatus> = {
  title: "Blocks/Marker/MarkerStatus",
  component: MarkerStatus,
};

export default meta;
type Story = StoryObj<typeof MarkerStatus>;

export const Default: Story = {};
