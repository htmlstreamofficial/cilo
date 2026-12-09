import type { Meta, StoryObj } from "@storybook/react-vite";

import { FailedSlideCarousel } from "@/blocks/carousel/b-carousel-14";

const meta: Meta<typeof FailedSlideCarousel> = {
  title: "Blocks/Carousel/FailedSlideCarousel",
  component: FailedSlideCarousel,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FailedSlideCarousel>;

export const Default: Story = {};
