import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChangelogAccordion } from "@/blocks/accordion/b-accordion-14";

const meta: Meta<typeof ChangelogAccordion> = {
  title: "Blocks/Accordion/ChangelogAccordion",
  component: ChangelogAccordion,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ChangelogAccordion>;

export const Default: Story = {};
