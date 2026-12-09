import type { Meta, StoryObj } from "@storybook/react-vite";

import { CarouselSpacing } from "@/blocks/carousel/b-carousel-3";

const meta: Meta<typeof CarouselSpacing> = {
  title: "Blocks/Carousel/CarouselSpacing",
  component: CarouselSpacing,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl px-12">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CarouselSpacing>;

export const Default: Story = {};
