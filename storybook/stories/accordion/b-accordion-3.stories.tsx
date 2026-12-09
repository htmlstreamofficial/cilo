import type { Meta, StoryObj } from "@storybook/react-vite";

import { AccordionMultiple } from "@/blocks/accordion/b-accordion-3";

const meta: Meta<typeof AccordionMultiple> = {
  title: "Blocks/Accordion/AccordionMultiple",
  component: AccordionMultiple,
};

export default meta;
type Story = StoryObj<typeof AccordionMultiple>;

export const Default: Story = {};
