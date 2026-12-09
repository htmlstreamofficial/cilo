import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerLinkButton } from "@/blocks/marker/b-marker-8";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof MarkerLinkButton> = {
  title: "Blocks/Marker/MarkerLinkButton",
  component: MarkerLinkButton,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof MarkerLinkButton>;

export const Default: Story = {};
