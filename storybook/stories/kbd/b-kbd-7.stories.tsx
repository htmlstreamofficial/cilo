import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdWithSamp } from "@/blocks/kbd/b-kbd-7";

const meta: Meta<typeof KbdWithSamp> = {
  title: "Blocks/Kbd/KbdWithSamp",
  component: KbdWithSamp,
  decorators: [
    (Story) => (
      <div className="flex min-h-32 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof KbdWithSamp>;

export const Default: Story = {};
