import type { Meta, StoryObj } from '@storybook/react';
import { Toast, ToastAction, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from './toast';
import { Button } from './button';
import { useToast } from '../../hooks/use-toast';

const meta = {
  title: 'UI/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive'],
      description: 'The visual style of the toast',
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

// Toast Demo Component
const ToastDemo = ({ title, description, variant, action }: any) => {
  const { toast } = useToast();
  
  return (
    <Button
      onClick={() => {
        toast({
          title,
          description,
          variant,
          action: action ? (
            <ToastAction altText="Try again" onClick={() => console.log('Action clicked')}>
              Try again
            </ToastAction>
          ) : undefined,
        });
      }}
    >
      Show Toast
    </Button>
  );
};

// Wrapper with Toaster
const ToastWrapper = ({ children }: { children: React.ReactNode }) => {
  const { toasts } = useToast();
  
  return (
    <>
      {children}
      <ToastProvider>
        {toasts.map(function ({ id, title, description, action, ...props }) {
          return (
            <Toast key={id} {...props}>
              <div className="grid gap-1">
                {title && <ToastTitle>{title}</ToastTitle>}
                {description && (
                  <ToastDescription>{description}</ToastDescription>
                )}
              </div>
              {action}
              <ToastClose />
            </Toast>
          )
        })}
        <ToastViewport />
      </ToastProvider>
    </>
  );
};

export const Default: Story = {
  render: () => (
    <ToastWrapper>
      <ToastDemo 
        title="Scheduled: Catch up" 
        description="Friday, February 10, 2024 at 5:57 PM"
      />
    </ToastWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Default toast notification with title and description.',
      },
    },
  },
};

export const Simple: Story = {
  render: () => (
    <ToastWrapper>
      <ToastDemo title="Changes saved successfully" />
    </ToastWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Simple toast with just a title.',
      },
    },
  },
};

export const WithAction: Story = {
  render: () => (
    <ToastWrapper>
      <ToastDemo 
        title="Upload failed" 
        description="There was a problem uploading your file."
        action={true}
      />
    </ToastWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toast with an action button for user interaction.',
      },
    },
  },
};

const DestructiveToastDemo = () => {
  const { toast } = useToast();
  
  return (
    <Button
      onClick={() => {
        toast({
          title: "Error",
          description: "Your session has expired. Please log in again.",
          variant: "destructive",
        });
      }}
    >
      Show Error Toast
    </Button>
  );
};

export const Destructive: Story = {
  render: () => (
    <ToastWrapper>
      <DestructiveToastDemo />
    </ToastWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Destructive toast for error messages with red styling.',
      },
    },
  },
};

export const GlassToast: Story = {
  render: () => (
    <ToastWrapper>
      <ToastDemo 
        title="New feature available" 
        description="Check out our latest glassmorphism components."
      />
    </ToastWrapper>
  ),
  parameters: {
    backgrounds: { default: 'gradient' },
    docs: {
      description: {
        story: 'Toast with glassmorphism effect on gradient background.',
      },
    },
  },
};

// Static preview component for visual testing
const StaticToast = ({ variant = 'default', title, description }: any) => (
  <ToastProvider>
    <Toast variant={variant} className="relative" open>
      <div className="grid gap-1">
        {title && <ToastTitle>{title}</ToastTitle>}
        {description && <ToastDescription>{description}</ToastDescription>}
      </div>
      <ToastClose className="relative opacity-100" />
    </Toast>
    <ToastViewport />
  </ToastProvider>
);

export const StaticDefault: Story = {
  render: () => (
    <StaticToast 
      title="Default Toast" 
      description="This is how a default toast looks." 
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Static view of default toast for visual testing.',
      },
    },
  },
};

export const StaticDestructive: Story = {
  render: () => (
    <StaticToast 
      variant="destructive"
      title="Error Toast" 
      description="This is how a destructive toast looks." 
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Static view of destructive toast for visual testing.',
      },
    },
  },
};

export const DarkMode: Story = {
  render: () => (
    <StaticToast 
      title="Dark Mode Toast" 
      description="Toast styled for dark backgrounds." 
    />
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
