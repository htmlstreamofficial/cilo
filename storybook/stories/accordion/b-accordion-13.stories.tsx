import type { Meta, StoryObj } from "@storybook/react-vite";

import { SearchableFaqAccordion } from "@/blocks/accordion/b-accordion-13";

const meta: Meta<typeof SearchableFaqAccordion> = {
  title: "Blocks/Accordion/SearchableFaqAccordion",
  component: SearchableFaqAccordion,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SearchableFaqAccordion>;

export const Default: Story = {};
