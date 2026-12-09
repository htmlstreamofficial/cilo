import type { Meta, StoryObj } from "@storybook/react-vite";

import { LazyContentAccordion } from "@/blocks/accordion/b-accordion-15";

const meta: Meta<typeof LazyContentAccordion> = {
  title: "Blocks/Accordion/LazyContentAccordion",
  component: LazyContentAccordion,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LazyContentAccordion>;

export const Default: Story = {};
