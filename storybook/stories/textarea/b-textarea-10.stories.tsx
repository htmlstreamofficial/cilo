import type { Meta, StoryObj } from "@storybook/react-vite";

import { RestoredDraftTextarea } from "@/blocks/textarea/b-textarea-10";

const meta: Meta<typeof RestoredDraftTextarea> = {
  title: "Blocks/Textarea/RestoredDraftTextarea",
  component: RestoredDraftTextarea,
};

export default meta;
type Story = StoryObj<typeof RestoredDraftTextarea>;

export const Default: Story = {};
