import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdShortcutList } from "@/blocks/kbd/b-kbd-9";

const meta: Meta<typeof KbdShortcutList> = {
  title: "Blocks/Kbd/KbdShortcutList",
  component: KbdShortcutList,
  decorators: [
    (Story) => (
      <div className="flex min-h-32 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof KbdShortcutList>;

export const Default: Story = {};
