import type { Meta, StoryObj } from "@storybook/react-vite";

import { ReducedMotionFadeCarousel } from "@/blocks/carousel/b-carousel-16";

const meta: Meta<typeof ReducedMotionFadeCarousel> = {
  title: "Blocks/Carousel/ReducedMotionFadeCarousel",
  component: ReducedMotionFadeCarousel,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ReducedMotionFadeCarousel>;

export const Default: Story = {};
