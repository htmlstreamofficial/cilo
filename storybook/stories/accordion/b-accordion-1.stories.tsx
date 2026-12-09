import type { Meta, StoryObj } from "@storybook/react-vite";

import { AccordionDemo } from "@/blocks/accordion/b-accordion-1";

const meta: Meta<typeof AccordionDemo> = {
  title: "Blocks/Accordion/AccordionDemo",
  component: AccordionDemo,
};

export default meta;
type Story = StoryObj<typeof AccordionDemo>;

export const Default: Story = {};
