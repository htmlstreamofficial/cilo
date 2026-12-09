import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarAccordion } from "@/blocks/accordion/b-accordion-17";

const meta: Meta<typeof AvatarAccordion> = {
  title: "Blocks/Accordion/AvatarAccordion",
  component: AvatarAccordion,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AvatarAccordion>;

export const Default: Story = {};
