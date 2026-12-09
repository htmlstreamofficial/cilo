import type { Meta, StoryObj } from "@storybook/react-vite";

import { OrientationFollowsLayout } from "@/blocks/separator/b-separator-6";

const meta: Meta<typeof OrientationFollowsLayout> = {
  title: "Blocks/Separator/OrientationFollowsLayout",
  component: OrientationFollowsLayout,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 w-full max-w-xl items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof OrientationFollowsLayout>;

export const Default: Story = {};
