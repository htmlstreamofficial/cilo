import type { Meta, StoryObj } from "@storybook/react-vite";

import { DotIndicatorCarousel } from "@/blocks/carousel/b-carousel-11";

const meta: Meta<typeof DotIndicatorCarousel> = {
  title: "Blocks/Carousel/DotIndicatorCarousel",
  component: DotIndicatorCarousel,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DotIndicatorCarousel>;

export const Default: Story = {};
