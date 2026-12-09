import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdSearchTrigger } from "@/blocks/kbd/b-kbd-8";

const meta: Meta<typeof KbdSearchTrigger> = {
  title: "Blocks/Kbd/KbdSearchTrigger",
  component: KbdSearchTrigger,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof KbdSearchTrigger>;

export const Default: Story = {};
