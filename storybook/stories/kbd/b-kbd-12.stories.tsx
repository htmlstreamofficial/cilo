import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdPlatformOverride } from "@/blocks/kbd/b-kbd-12";

const meta: Meta<typeof KbdPlatformOverride> = {
  title: "Blocks/Kbd/KbdPlatformOverride",
  component: KbdPlatformOverride,
  decorators: [
    (Story) => (
      <div className="flex min-h-32 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof KbdPlatformOverride>;

export const Default: Story = {};
