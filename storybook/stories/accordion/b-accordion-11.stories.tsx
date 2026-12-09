import type { Meta, StoryObj } from "@storybook/react-vite";

import { ExpandAllAccordion } from "@/blocks/accordion/b-accordion-11";

const meta: Meta<typeof ExpandAllAccordion> = {
  title: "Blocks/Accordion/ExpandAllAccordion",
  component: ExpandAllAccordion,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ExpandAllAccordion>;

export const Default: Story = {};
