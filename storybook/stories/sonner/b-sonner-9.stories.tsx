import type { Meta, StoryObj } from "@storybook/react-vite";

import { SonnerBatchSummary } from "@/blocks/sonner/b-sonner-9";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof SonnerBatchSummary> = {
  title: "Blocks/Sonner/SonnerBatchSummary",
  component: SonnerBatchSummary,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof SonnerBatchSummary>;

export const Default: Story = {};
