import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconAccordion } from "@/blocks/accordion/b-accordion-7";

const meta: Meta<typeof IconAccordion> = {
  title: "Blocks/Accordion/IconAccordion",
  component: IconAccordion,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof IconAccordion>;

export const Default: Story = {};
