import type { Meta, StoryObj } from '@storybook/react';
import { Chip } from './chip';
import { Mail } from 'lucide-react';

const meta = {
  title: 'UI/Chip',
  component: Chip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'glass', 'glass-primary', 'glass-accent'],
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Chip',
  },
};

export const WithIcon: Story = {
  args: {
    children: 'With Icon',
    icon: <Mail className="h-3 w-3" />,
  },
};

export const Deletable: Story = {
  args: {
    children: 'Deletable',
    onDelete: () => console.log('Deleted'),
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Chip size="sm">Small</Chip>
      <Chip size="default">Default</Chip>
      <Chip size="lg">Large</Chip>
    </div>
  ),
};

export const GlassVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 p-4 rounded-lg" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Chip variant="glass">Glass</Chip>
      <Chip variant="glass-primary">Primary</Chip>
      <Chip variant="glass-accent">Accent</Chip>
      <Chip variant="glass" onDelete={() => {}}>Deletable</Chip>
    </div>
  ),
};

export const DarkMode: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Chip>Default</Chip>
      <Chip variant="secondary">Secondary</Chip>
      <Chip variant="glass">Glass</Chip>
      <Chip variant="glass-primary">Primary</Chip>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
