import type { Meta, StoryObj } from "@storybook/react-vite";

import { GeneratingAspectRatio } from "@/blocks/aspect-ratio/b-aspect-ratio-4";

const meta: Meta<typeof GeneratingAspectRatio> = {
  title: "Blocks/AspectRatio/GeneratingAspectRatio",
  component: GeneratingAspectRatio,
};

export default meta;
type Story = StoryObj<typeof GeneratingAspectRatio>;

export const Default: Story = {};
