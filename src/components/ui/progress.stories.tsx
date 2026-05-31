import type { Meta, StoryObj } from '@storybook/react';
import { Progress, CircularProgress } from './progress';

const meta = {
  title: 'UI/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 50,
    className: 'w-[300px]',
  },
};

export const Complete: Story = {
  args: {
    value: 100,
    className: 'w-[300px]',
  },
};

export const Empty: Story = {
  args: {
    value: 0,
    className: 'w-[300px]',
  },
};

export const WithLabel: Story = {
  render: () => (
    <div className="w-[300px] space-y-2">
      <div className="flex justify-between text-sm">
        <span>Uploading...</span>
        <span>75%</span>
      </div>
      <Progress value={75} />
    </div>
  ),
};

export const Circular: Story = {
  render: () => (
    <div className="flex gap-8">
      <CircularProgress value={0} size={60}>
        <span className="text-sm">0%</span>
      </CircularProgress>
      <CircularProgress value={50} size={60}>
        <span className="text-sm">50%</span>
      </CircularProgress>
      <CircularProgress value={100} size={60}>
        <span className="text-sm">100%</span>
      </CircularProgress>
    </div>
  ),
};

export const CircularSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <CircularProgress value={75} size={40} strokeWidth={3} />
      <CircularProgress value={75} size={60} strokeWidth={4} />
      <CircularProgress value={75} size={80} strokeWidth={5} />
    </div>
  ),
};

export const DarkMode: Story = {
  render: () => (
    <div className="w-[300px] space-y-4">
      <Progress value={30} />
      <Progress value={60} />
      <Progress value={90} />
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
