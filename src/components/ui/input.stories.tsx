import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './input';
import { Label } from './label';
import { Button } from './button';

const meta = {
  title: 'UI/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A form input component with glassmorphism styling support.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'number', 'search', 'tel', 'url'],
      description: 'The type of input field',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, prevents user interaction',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text shown when input is empty',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text here...',
    type: 'text',
  },
};

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="Enter your email" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input paired with a label for better form accessibility.',
      },
    },
  },
};

export const Password: Story = {
  args: {
    placeholder: 'Password',
    type: 'password',
  },
  parameters: {
    docs: {
      description: {
        story: 'Password input with masked characters.',
      },
    },
  },
};

export const Email: Story = {
  args: {
    placeholder: 'name@example.com',
    type: 'email',
  },
  parameters: {
    docs: {
      description: {
        story: 'Email input with appropriate keyboard and validation.',
      },
    },
  },
};

export const Number: Story = {
  args: {
    placeholder: '12345',
    type: 'number',
  },
  parameters: {
    docs: {
      description: {
        story: 'Number input with numeric keyboard.',
      },
    },
  },
};

export const Search: Story = {
  args: {
    placeholder: 'Search...',
    type: 'search',
  },
  parameters: {
    docs: {
      description: {
        story: 'Search input with search-specific keyboard features.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled input',
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled input that cannot be interacted with.',
      },
    },
  },
};

export const FormExample: Story = {
  render: () => (
    <div className="w-[350px] space-y-4 p-6 rounded-lg glass-panel">
      <div className="space-y-2">
        <Label htmlFor="username">Username</Label>
        <Input id="username" placeholder="johndoe" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="john@example.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" />
      </div>
      <Button className="w-full">Create Account</Button>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'gradient' },
    docs: {
      description: {
        story: 'Input fields in a form with glassmorphism styling.',
      },
    },
  },
};

export const DarkMode: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-4">
      <div className="space-y-2">
        <Label htmlFor="dark-input">Username</Label>
        <Input id="dark-input" placeholder="Enter username" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="dark-password">Password</Label>
        <Input id="dark-password" type="password" placeholder="Enter password" />
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Input fields in dark mode with glassmorphism effect.',
      },
    },
  },
};
