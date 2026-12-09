import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabeledSeparator } from "@/blocks/separator/b-separator-5";

const meta: Meta<typeof LabeledSeparator> = {
  title: "Blocks/Separator/LabeledSeparator",
  component: LabeledSeparator,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 w-full max-w-96 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LabeledSeparator>;

export const Default: Story = {};
