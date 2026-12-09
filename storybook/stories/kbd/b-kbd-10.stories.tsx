import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdComposer } from "@/blocks/kbd/b-kbd-10";

const meta: Meta<typeof KbdComposer> = {
  title: "Blocks/Kbd/KbdComposer",
  component: KbdComposer,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof KbdComposer>;

export const Default: Story = {};
