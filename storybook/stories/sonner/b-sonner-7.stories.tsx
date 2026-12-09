import type { Meta, StoryObj } from "@storybook/react-vite";

import { SonnerRetryInPlace } from "@/blocks/sonner/b-sonner-7";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof SonnerRetryInPlace> = {
  title: "Blocks/Sonner/SonnerRetryInPlace",
  component: SonnerRetryInPlace,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof SonnerRetryInPlace>;

export const Default: Story = {};
