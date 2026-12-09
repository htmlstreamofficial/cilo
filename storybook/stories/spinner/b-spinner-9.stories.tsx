import type { Meta, StoryObj } from "@storybook/react-vite";

import { DelayedSpinner } from "@/blocks/spinner/b-spinner-9";

const meta: Meta<typeof DelayedSpinner> = {
  title: "Blocks/Spinner/DelayedSpinner",
  component: DelayedSpinner,
};

export default meta;
type Story = StoryObj<typeof DelayedSpinner>;

export const Default: Story = {};

// A cached answer: back before the glyph's threshold, so no spinner shows.
export const Fast: Story = {
  args: {
    load: () =>
      new Promise((resolve) => setTimeout(() => resolve("$4,236.50"), 50)),
  },
};

export const Failure: Story = {
  args: {
    load: () =>
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("offline")), 900),
      ),
  },
};
