import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionHeadingRule } from "@/blocks/separator/b-separator-7";

const meta: Meta<typeof SectionHeadingRule> = {
  title: "Blocks/Separator/SectionHeadingRule",
  component: SectionHeadingRule,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 w-full max-w-96 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SectionHeadingRule>;

export const Default: Story = {};
