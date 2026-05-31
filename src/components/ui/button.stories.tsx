import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { Loader2 } from 'lucide-react';

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile button component with glassmorphism support. Features multiple variants, sizes, and a loading state.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link', 'glass', 'glass-primary'],
      description: 'The visual style variant of the button',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
      description: 'The size of the button',
    },
    loading: {
      control: 'boolean',
      description: 'When true, shows a loading spinner and disables the button',
    },
    asChild: {
      control: 'boolean',
      description: 'When true, renders the button as its child element',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, prevents user interaction',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'default',
  },
};

export const Destructive: Story = {
  args: {
    children: 'Delete',
    variant: 'destructive',
  },
  parameters: {
    docs: {
      description: {
        story: 'Destructive variant for dangerous actions like delete.',
      },
    },
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline',
    variant: 'outline',
  },
  parameters: {
    docs: {
      description: {
        story: 'Outline variant with transparent background and border.',
      },
    },
  },
};

export const Secondary: Story = {
  args: {
    children: 'Secondary',
    variant: 'secondary',
  },
  parameters: {
    docs: {
      description: {
        story: 'Secondary variant for less prominent actions.',
      },
    },
  },
};

export const Ghost: Story = {
  args: {
    children: 'Ghost',
    variant: 'ghost',
  },
  parameters: {
    docs: {
      description: {
        story: 'Ghost variant with no background until hover.',
      },
    },
  },
};

export const Link: Story = {
  args: {
    children: 'Link Button',
    variant: 'link',
  },
  parameters: {
    docs: {
      description: {
        story: 'Link variant that looks like a text link.',
      },
    },
  },
};

export const Glass: Story = {
  args: {
    children: 'Glass Button',
    variant: 'glass',
  },
  parameters: {
    backgrounds: { default: 'gradient' },
    docs: {
      description: {
        story: 'Glassmorphism variant with backdrop blur effect. Best viewed on gradient or image backgrounds.',
      },
    },
  },
};

export const GlassPrimary: Story = {
  args: {
    children: 'Primary Glass',
    variant: 'glass-primary',
  },
  parameters: {
    backgrounds: { default: 'gradient' },
    docs: {
      description: {
        story: 'Primary glassmorphism variant with colored backdrop.',
      },
    },
  },
};

export const Loading: Story = {
  args: {
    children: 'Please wait',
    loading: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Loading state with spinner animation.',
      },
    },
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Button in different sizes.',
      },
    },
  },
};

export const Icon: Story = {
  render: () => (
    <Button size="icon" variant="outline">
      <Loader2 className="h-4 w-4 animate-spin" />
    </Button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Icon-only button with square aspect ratio.',
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 items-center justify-center max-w-2xl">
      <Button variant="default">Default</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All standard button variants displayed together.',
      },
    },
  },
};

export const GlassVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 items-center justify-center p-8 rounded-xl" 
      style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)' }}>
      <Button variant="glass">Glass</Button>
      <Button variant="glass-primary">Glass Primary</Button>
      <Button variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20">Custom Glass</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Glassmorphism button variants on gradient background.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled button state.',
      },
    },
  },
};

export const DarkMode: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="default">Default</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="glass">Glass</Button>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'All button variants in dark mode.',
      },
    },
  },
};
