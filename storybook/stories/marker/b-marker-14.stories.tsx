import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerRunStatus } from "@/blocks/marker/b-marker-14";

const meta: Meta<typeof MarkerRunStatus> = {
  title: "Blocks/Marker/MarkerRunStatus",
  component: MarkerRunStatus,
};

export default meta;
type Story = StoryObj<typeof MarkerRunStatus>;

export const Default: Story = {};
