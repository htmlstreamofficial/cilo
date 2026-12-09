import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdWithIcons } from "@/blocks/kbd/b-kbd-6";

const meta: Meta<typeof KbdWithIcons> = {
  title: "Blocks/Kbd/KbdWithIcons",
  component: KbdWithIcons,
  decorators: [
    (Story) => (
      <div className="flex min-h-32 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof KbdWithIcons>;

export const Default: Story = {};
