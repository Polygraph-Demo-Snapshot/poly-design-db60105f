import type { Meta, StoryObj } from '@storybook/react';
import { PromoBanner } from './PromoBanner';

const meta: Meta<typeof PromoBanner> = {
  title: 'Atoms/PromoBanner',
  component: PromoBanner,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PromoBanner>;

export const Default: Story = {
  args: {
    message: 'Free shipping on all orders over $50! Shop now and save.',
  },
};

export const CustomClass: Story = {
  args: {
    message: 'Limited time offer — 20% off sitewide!',
    className: 'bg-emerald-600',
  },
};
