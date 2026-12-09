import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardTabs } from "@/blocks/tabs/b-tabs-23";

const meta: Meta<typeof CardTabs> = {
  title: "Blocks/Tabs/CardTabs",
  component: CardTabs,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CardTabs>;

export const Default: Story = {};
