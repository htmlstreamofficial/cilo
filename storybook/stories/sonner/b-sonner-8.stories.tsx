import type { Meta, StoryObj } from "@storybook/react-vite";

import { SonnerPersistentNotice } from "@/blocks/sonner/b-sonner-8";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof SonnerPersistentNotice> = {
  title: "Blocks/Sonner/SonnerPersistentNotice",
  component: SonnerPersistentNotice,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof SonnerPersistentNotice>;

export const Default: Story = {};
