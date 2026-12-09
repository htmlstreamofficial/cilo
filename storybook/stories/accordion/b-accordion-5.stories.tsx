import type { Meta, StoryObj } from "@storybook/react-vite";

import { AccordionBorders } from "@/blocks/accordion/b-accordion-5";

const meta: Meta<typeof AccordionBorders> = {
  title: "Blocks/Accordion/AccordionBorders",
  component: AccordionBorders,
};

export default meta;
type Story = StoryObj<typeof AccordionBorders>;

export const Default: Story = {};
