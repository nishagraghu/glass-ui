import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './checkbox';
import { Label } from './label';

const meta = {
  title: 'UI/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A checkbox component with glassmorphism styling. Built on Radix UI primitives for accessibility.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'When true, prevents user interaction',
    },
    checked: {
      control: 'boolean',
      description: 'The controlled checked state of the checkbox',
    },
    onCheckedChange: {
      action: 'checked changed',
      description: 'Event handler called when the checked state changes',
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms" {...args} />
      <Label htmlFor="terms" className="cursor-pointer">
        Accept terms and conditions
      </Label>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Basic checkbox with label.',
      },
    },
  },
};

export const Checked: Story = {
  args: {
    checked: true,
  },
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Checkbox id="checked" {...args} />
      <Label htmlFor="checked" className="cursor-pointer">
        Checked checkbox
      </Label>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Checkbox in checked state.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Checkbox id="disabled" {...args} />
      <Label htmlFor="disabled" className="cursor-not-allowed opacity-70">
        Disabled checkbox
      </Label>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Disabled checkbox that cannot be interacted with.',
      },
    },
  },
};

export const DisabledChecked: Story = {
  args: {
    disabled: true,
    checked: true,
  },
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Checkbox id="disabled-checked" {...args} />
      <Label htmlFor="disabled-checked" className="cursor-not-allowed opacity-70">
        Disabled checked checkbox
      </Label>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Disabled checkbox in checked state.',
      },
    },
  },
};

export const Group: Story = {
  render: () => (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        <Checkbox id="item1" />
        <Label htmlFor="item1" className="cursor-pointer">Enable notifications</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="item2" defaultChecked />
        <Label htmlFor="item2" className="cursor-pointer">Send marketing emails</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="item3" />
        <Label htmlFor="item3" className="cursor-pointer">Share usage data</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="item4" disabled />
        <Label htmlFor="item4" className="cursor-not-allowed opacity-70">Beta features (coming soon)</Label>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Group of checkboxes for settings/preferences.',
      },
    },
  },
};

export const GlassEffect: Story = {
  render: () => (
    <div className="p-6 rounded-xl space-y-4" 
      style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)' }}>
      <div className="flex items-center space-x-2">
        <Checkbox id="glass1" className="border-white/40 data-[state=checked]:bg-white data-[state=checked]:text-primary" />
        <Label htmlFor="glass1" className="cursor-pointer text-white">Glass checkbox option 1</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="glass2" defaultChecked className="border-white/40 data-[state=checked]:bg-white data-[state=checked]:text-primary" />
        <Label htmlFor="glass2" className="cursor-pointer text-white">Glass checkbox option 2</Label>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Checkbox with custom styling for glassmorphism backgrounds.',
      },
    },
  },
};

export const DarkMode: Story = {
  render: () => (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        <Checkbox id="dark1" />
        <Label htmlFor="dark1" className="cursor-pointer">Default checkbox</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="dark2" defaultChecked />
        <Label htmlFor="dark2" className="cursor-pointer">Checked checkbox</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="dark3" disabled />
        <Label htmlFor="dark3" className="cursor-not-allowed opacity-70">Disabled checkbox</Label>
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Checkboxes in dark mode.',
      },
    },
  },
};
