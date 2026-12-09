import type { Meta, StoryObj } from "@storybook/react-vite";

import { HeaderToolsAccordion } from "@/blocks/accordion/b-accordion-10";

const meta: Meta<typeof HeaderToolsAccordion> = {
  title: "Blocks/Accordion/HeaderToolsAccordion",
  component: HeaderToolsAccordion,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof HeaderToolsAccordion>;

export const Default: Story = {};
