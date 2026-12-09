import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProgressIndeterminate } from "@/blocks/progress/b-progress-5";

const meta: Meta<typeof ProgressIndeterminate> = {
  title: "Blocks/Progress/ProgressIndeterminate",
  component: ProgressIndeterminate,
  decorators: [
    (Story) => (
      <div className="flex min-h-40 w-full max-w-96 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ProgressIndeterminate>;

export const Default: Story = {};
