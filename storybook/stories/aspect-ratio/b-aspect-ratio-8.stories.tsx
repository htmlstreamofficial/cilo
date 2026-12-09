import type { Meta, StoryObj } from "@storybook/react-vite";

import { SwitchingSourceAspectRatio } from "@/blocks/aspect-ratio/b-aspect-ratio-8";

const meta: Meta<typeof SwitchingSourceAspectRatio> = {
  title: "Blocks/AspectRatio/SwitchingSourceAspectRatio",
  component: SwitchingSourceAspectRatio,
};

export default meta;
type Story = StoryObj<typeof SwitchingSourceAspectRatio>;

export const Default: Story = {};
