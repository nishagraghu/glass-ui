import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from './skeleton';

const meta = {
  title: 'UI/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
};

export const Card: Story = {
  render: () => (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[125px] w-[250px] rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
};

export const Complex: Story = {
  render: () => (
    <div className="w-[400px] space-y-4">
      <div className="flex items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-3 w-[150px]" />
        </div>
      </div>
      <Skeleton className="h-[200px] w-full rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[80%]" />
      </div>
    </div>
  ),
};

export const DarkMode: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

export const Glass: Story = {
  render: () => (
    <div className="flex flex-col space-y-3">
      <div className="flex items-center space-x-4">
        <Skeleton variant="glass" className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton variant="glass" className="h-4 w-[250px]" />
          <Skeleton variant="glass" className="h-4 w-[200px]" />
        </div>
      </div>
      <Skeleton variant="glass" className="h-[125px] w-[300px] rounded-xl" />
    </div>
  ),
  parameters: { backgrounds: { default: 'gradient' } },
};

export const GlassLight: Story = {
  render: () => (
    <div className="flex flex-col space-y-3">
      <div className="flex items-center space-x-4">
        <Skeleton variant="light" className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton variant="light" className="h-4 w-[250px]" />
          <Skeleton variant="light" className="h-4 w-[200px]" />
        </div>
      </div>
      <Skeleton variant="light" className="h-[125px] w-[300px] rounded-xl" />
    </div>
  ),
  parameters: { backgrounds: { default: 'gradient' } },
};

export const GlassComplex: Story = {
  render: () => (
    <div className="w-[400px] space-y-4">
      <div className="flex items-center space-x-4">
        <Skeleton variant="glass" className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton variant="glass" className="h-4 w-[200px]" />
          <Skeleton variant="glass" className="h-3 w-[150px]" />
        </div>
      </div>
      <Skeleton variant="glass" className="h-[200px] w-full rounded-xl" />
      <div className="space-y-2">
        <Skeleton variant="glass" className="h-4 w-full" />
        <Skeleton variant="glass" className="h-4 w-full" />
        <Skeleton variant="light" className="h-4 w-[80%]" />
      </div>
    </div>
  ),
  parameters: { backgrounds: { default: 'gradient' } },
};
