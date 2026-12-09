import type { Meta, StoryObj } from "@storybook/react-vite";

import { CarouselDemo } from "@/blocks/carousel/b-carousel-1";

const meta: Meta<typeof CarouselDemo> = {
  title: "Blocks/Carousel/CarouselDemo",
  component: CarouselDemo,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl px-12">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CarouselDemo>;

export const Default: Story = {};
