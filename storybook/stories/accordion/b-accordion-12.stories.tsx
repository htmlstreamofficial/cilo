import type { Meta, StoryObj } from "@storybook/react-vite";

import { RequiredOpenAccordion } from "@/blocks/accordion/b-accordion-12";

const meta: Meta<typeof RequiredOpenAccordion> = {
  title: "Blocks/Accordion/RequiredOpenAccordion",
  component: RequiredOpenAccordion,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RequiredOpenAccordion>;

export const Default: Story = {};
