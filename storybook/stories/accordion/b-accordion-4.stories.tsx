import type { Meta, StoryObj } from "@storybook/react-vite";

import { AccordionDisabled } from "@/blocks/accordion/b-accordion-4";

const meta: Meta<typeof AccordionDisabled> = {
  title: "Blocks/Accordion/AccordionDisabled",
  component: AccordionDisabled,
};

export default meta;
type Story = StoryObj<typeof AccordionDisabled>;

export const Default: Story = {};
