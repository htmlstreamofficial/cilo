import type { Meta, StoryObj } from "@storybook/react-vite";

import { CompareModeAccordion } from "@/blocks/accordion/b-accordion-16";

const meta: Meta<typeof CompareModeAccordion> = {
  title: "Blocks/Accordion/CompareModeAccordion",
  component: CompareModeAccordion,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CompareModeAccordion>;

export const Default: Story = {};
