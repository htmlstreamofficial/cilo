import type { Meta, StoryObj } from "@storybook/react-vite";

import { InsightDeckCarousel } from "@/blocks/carousel/b-carousel-10";

const meta: Meta<typeof InsightDeckCarousel> = {
  title: "Blocks/Carousel/InsightDeckCarousel",
  component: InsightDeckCarousel,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InsightDeckCarousel>;

export const Default: Story = {};
