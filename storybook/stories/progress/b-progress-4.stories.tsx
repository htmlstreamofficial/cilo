import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProgressValues } from "@/blocks/progress/b-progress-4";

const meta: Meta<typeof ProgressValues> = {
  title: "Blocks/Progress/ProgressValues",
  component: ProgressValues,
  decorators: [
    (Story) => (
      <div className="flex min-h-40 w-full max-w-96 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ProgressValues>;

export const Default: Story = {};
