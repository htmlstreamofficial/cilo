import type { Meta, StoryObj } from "@storybook/react-vite";

import { NestedAccordion } from "@/blocks/accordion/b-accordion-9";

const meta: Meta<typeof NestedAccordion> = {
  title: "Blocks/Accordion/NestedAccordion",
  component: NestedAccordion,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NestedAccordion>;

export const Default: Story = {};
