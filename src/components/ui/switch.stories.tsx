import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './switch';
import { Label } from './label';

const meta = {
  title: 'UI/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'The controlled checked state of the switch',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, prevents the user from interacting with the switch',
    },
    onCheckedChange: {
      action: 'checked changed',
      description: 'Event handler called when the checked state changes',
    },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    'aria-label': 'Toggle switch',
  },
};

export const Checked: Story = {
  args: {
    checked: true,
    'aria-label': 'Toggle switch',
  },
  parameters: {
    docs: {
      description: {
        story: 'Switch in checked state with primary color background.',
      },
    },
  },
};

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Switch paired with a label for better accessibility and context.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    'aria-label': 'Disabled switch',
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled switch that cannot be interacted with.',
      },
    },
  },
};

export const DisabledChecked: Story = {
  args: {
    disabled: true,
    checked: true,
    'aria-label': 'Disabled checked switch',
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled switch in checked state.',
      },
    },
  },
};

export const FormExample: Story = {
  render: () => (
    <div className="w-[300px] space-y-4 p-4 rounded-lg glass-panel">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="notifications">Push Notifications</Label>
          <p className="text-sm text-muted-foreground">Receive push notifications on your device</p>
        </div>
        <Switch id="notifications" />
      </div>
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="marketing">Marketing Emails</Label>
          <p className="text-sm text-muted-foreground">Receive emails about new products and features</p>
        </div>
        <Switch id="marketing" defaultChecked />
      </div>
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="security">Security Alerts</Label>
          <p className="text-sm text-muted-foreground">Get notified about suspicious activity</p>
        </div>
        <Switch id="security" defaultChecked disabled />
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'gradient' },
    docs: {
      description: {
        story: 'Real-world example of switches used in a settings panel with glassmorphism styling.',
      },
    },
  },
};

export const DarkMode: Story = {
  render: () => (
    <div className="flex items-center space-x-2 p-4 rounded-lg">
      <Switch id="dark-switch" />
      <Label htmlFor="dark-switch">Dark Mode Toggle</Label>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
