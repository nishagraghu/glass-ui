import type { Meta, StoryObj } from '@storybook/react';
import { Divider } from './divider';

const meta = {
  title: 'UI/Divider',
  component: Divider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    className: 'w-[300px]',
  },
};

export const WithText: Story = {
  args: {
    text: 'OR',
    className: 'w-[300px]',
  },
};

export const TextLeft: Story = {
  args: {
    text: 'Left',
    textPosition: 'left',
    className: 'w-[300px]',
  },
};

export const TextRight: Story = {
  args: {
    text: 'Right',
    textPosition: 'right',
    className: 'w-[300px]',
  },
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    className: 'h-[100px]',
  },
};

export const Glass: Story = {
  args: {
    variant: 'glass',
    className: 'w-[300px]',
  },
  parameters: {
    backgrounds: { default: 'gradient' },
  },
};

export const DarkMode: Story = {
  render: () => (
    <div className="w-[300px] space-y-4">
      <Divider />
      <Divider text="With Text" />
      <Divider variant="glass" />
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
