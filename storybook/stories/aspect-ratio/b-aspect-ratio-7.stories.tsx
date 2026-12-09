import type { Meta, StoryObj } from "@storybook/react-vite";

import { CoverPhotoPicker } from "@/blocks/aspect-ratio/b-aspect-ratio-7";

const meta: Meta<typeof CoverPhotoPicker> = {
  title: "Blocks/AspectRatio/CoverPhotoPicker",
  component: CoverPhotoPicker,
};

export default meta;
type Story = StoryObj<typeof CoverPhotoPicker>;

export const Default: Story = {};
