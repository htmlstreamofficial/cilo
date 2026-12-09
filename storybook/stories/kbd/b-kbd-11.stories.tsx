import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdUndoShortcut } from "@/blocks/kbd/b-kbd-11";

const meta: Meta<typeof KbdUndoShortcut> = {
  title: "Blocks/Kbd/KbdUndoShortcut",
  component: KbdUndoShortcut,
  decorators: [
    (Story) => (
      <div className="flex min-h-32 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof KbdUndoShortcut>;

export const Default: Story = {};
