import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerDrawer } from "@/blocks/marker/b-marker-10";

const meta: Meta<typeof MarkerDrawer> = {
  title: "Blocks/Marker/MarkerDrawer",
  component: MarkerDrawer,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MarkerDrawer>;

export const Default: Story = {};
