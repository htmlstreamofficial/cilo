import type { Meta, StoryObj } from "@storybook/react-vite";

import { RunStatusLine } from "@/blocks/spinner/b-spinner-8";

const meta: Meta<typeof RunStatusLine> = {
  title: "Blocks/Spinner/RunStatusLine",
  component: RunStatusLine,
};

export default meta;
type Story = StoryObj<typeof RunStatusLine>;

export const Default: Story = {};

// The owner refuses to stop: the run goes on and Stop is offered again.
export const CouldNotStop: Story = {
  args: {
    onStop: () =>
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("busy")), 800),
      ),
  },
};
