import type { Meta, StoryObj } from "@storybook/react-vite";

import { EconomicReleasesCard } from "@/blocks/card/b-card-20";

const meta: Meta<typeof EconomicReleasesCard> = {
  title: "Blocks/Card/EconomicReleasesCard",
  component: EconomicReleasesCard,
};

export default meta;
type Story = StoryObj<typeof EconomicReleasesCard>;

export const Default: Story = {};
