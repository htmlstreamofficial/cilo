import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerWithIcon } from "@/blocks/marker/b-marker-7";

const meta: Meta<typeof MarkerWithIcon> = {
  title: "Blocks/Marker/MarkerWithIcon",
  component: MarkerWithIcon,
};

export default meta;
type Story = StoryObj<typeof MarkerWithIcon>;

export const Default: Story = {};
