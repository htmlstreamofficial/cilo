import type { Meta, StoryObj } from "@storybook/react-vite";

import { AccordionBasic } from "@/blocks/accordion/b-accordion-2";

const meta: Meta<typeof AccordionBasic> = {
  title: "Blocks/Accordion/AccordionBasic",
  component: AccordionBasic,
};

export default meta;
type Story = StoryObj<typeof AccordionBasic>;

export const Default: Story = {};
