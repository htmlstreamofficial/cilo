import type { Meta, StoryObj } from "@storybook/react-vite";

import { CarouselPlugin } from "@/blocks/carousel/b-carousel-6";

const meta: Meta<typeof CarouselPlugin> = {
  title: "Blocks/Carousel/CarouselPlugin",
  component: CarouselPlugin,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl px-12">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CarouselPlugin>;

export const Default: Story = {};
