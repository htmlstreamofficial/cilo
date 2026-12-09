import type { Meta, StoryObj } from "@storybook/react-vite";

import { AccordionCard } from "@/blocks/accordion/b-accordion-6";

const meta: Meta<typeof AccordionCard> = {
  title: "Blocks/Accordion/AccordionCard",
  component: AccordionCard,
};

export default meta;
type Story = StoryObj<typeof AccordionCard>;

export const Default: Story = {};
