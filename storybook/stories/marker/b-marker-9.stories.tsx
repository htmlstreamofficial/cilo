import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerAccordion } from "@/blocks/marker/b-marker-9";

const meta: Meta<typeof MarkerAccordion> = {
  title: "Blocks/Marker/MarkerAccordion",
  component: MarkerAccordion,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MarkerAccordion>;

export const Default: Story = {};
