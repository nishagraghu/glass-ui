import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './textarea';
import { Label } from './label';

const meta = {
  title: 'UI/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Type your message here.',
    className: 'w-[300px]',
  },
};

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="message">Message</Label>
      <Textarea id="message" placeholder="Type your message here." />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled textarea',
    disabled: true,
    className: 'w-[300px]',
  },
};

export const WithValue: Story = {
  args: {
    value: 'This is a pre-filled textarea with some content.',
    className: 'w-[300px]',
  },
};

export const Resize: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <Label className="mb-2 block">Default (resize-y)</Label>
        <Textarea className="w-[300px]" placeholder="Can resize vertically" />
      </div>
      <div>
        <Label className="mb-2 block">No resize</Label>
        <Textarea className="w-[300px] resize-none" placeholder="Cannot resize" />
      </div>
    </div>
  ),
};

export const DarkMode: Story = {
  args: {
    placeholder: 'Type your message here...',
    className: 'w-[300px]',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
