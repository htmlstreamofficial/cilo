import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdHintsStepAside } from "@/blocks/kbd/b-kbd-13";

const meta: Meta<typeof KbdHintsStepAside> = {
  title: "Blocks/Kbd/KbdHintsStepAside",
  component: KbdHintsStepAside,
  decorators: [
    (Story) => (
      <div className="flex min-h-32 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof KbdHintsStepAside>;

export const Default: Story = {};
