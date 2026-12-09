import type { Meta, StoryObj } from "@storybook/react-vite";

import { AutoplayCarousel } from "@/blocks/carousel/b-carousel-8";

const meta: Meta<typeof AutoplayCarousel> = {
  title: "Blocks/Carousel/AutoplayCarousel",
  component: AutoplayCarousel,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AutoplayCarousel>;

export const Default: Story = {};
