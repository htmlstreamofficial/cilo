import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToastOneNoticePerDraft } from "@/blocks/toast/b-toast-4";
import { withBaseToaster } from "../lib/base-toaster";

const meta: Meta<typeof ToastOneNoticePerDraft> = {
  title: "Blocks/Toast/ToastOneNoticePerDraft",
  component: ToastOneNoticePerDraft,
  decorators: [withBaseToaster],
};

export default meta;
type Story = StoryObj<typeof ToastOneNoticePerDraft>;

export const Default: Story = {};
