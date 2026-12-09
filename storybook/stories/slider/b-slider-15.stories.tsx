import type { Meta, StoryObj } from "@storybook/react-vite";

import { BillingStartMonthSlider } from "@/blocks/slider/b-slider-15";

const meta: Meta<typeof BillingStartMonthSlider> = {
  title: "Blocks/Slider/BillingStartMonthSlider",
  component: BillingStartMonthSlider,
};

export default meta;
type Story = StoryObj<typeof BillingStartMonthSlider>;

export const Default: Story = {};
