import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from './card';
import { Button } from './button';
import { Input } from './input';
import { Label } from './label';
import { Checkbox } from './checkbox';
import { Avatar, AvatarFallback, AvatarImage } from './avatar';
import { Switch } from './switch';

const meta = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A card component with glassmorphism styling. Composed of CardHeader, CardTitle, CardDescription, CardContent, and CardFooter subcomponents.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          This is a glassmorphism card that blends with the background beautifully.
        </p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button variant="glass-primary">Deploy</Button>
      </CardFooter>
    </Card>
  ),
  parameters: {
    backgrounds: { default: 'gradient' },
    docs: {
      description: {
        story: 'Basic card with header, content, and footer on gradient background.',
      },
    },
  },
};

export const Login: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Login</CardTitle>
        <CardDescription>
          Enter your email and password to access your account
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="name@example.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox id="remember" />
          <Label htmlFor="remember" className="text-sm font-normal">Remember me</Label>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button className="w-full">Sign In</Button>
        <p className="text-sm text-center text-muted-foreground">
          Don't have an account?{' '}
          <a href="#" className="underline underline-offset-4 hover:text-primary">
            Sign up
          </a>
        </p>
      </CardFooter>
    </Card>
  ),
  parameters: {
    backgrounds: { default: 'gradient' },
    docs: {
      description: {
        story: 'Login form card with email, password, and remember me checkbox.',
      },
    },
  },
};

export const UserProfile: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-14 w-14">
          <AvatarImage src="https://github.com/shadcn.png" alt="User" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle>Jane Doe</CardTitle>
          <CardDescription>@janedoe</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Notifications</span>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Dark Mode</span>
          <Switch />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Public Profile</span>
          <Switch defaultChecked />
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" className="flex-1">Cancel</Button>
        <Button className="flex-1">Save Changes</Button>
      </CardFooter>
    </Card>
  ),
  parameters: {
    backgrounds: { default: 'ocean' },
    docs: {
      description: {
        story: 'User profile card with avatar, settings toggles, and action buttons.',
      },
    },
  },
};

export const Pricing: Story = {
  render: () => (
    <Card className="w-[320px]">
      <CardHeader>
        <CardTitle className="text-3xl">$29</CardTitle>
        <CardDescription className="text-base">per month</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-2 text-sm">
          <li className="flex items-center">
            <span className="mr-2 text-primary">✓</span>
            Unlimited projects
          </li>
          <li className="flex items-center">
            <span className="mr-2 text-primary">✓</span>
            Team collaboration
          </li>
          <li className="flex items-center">
            <span className="mr-2 text-primary">✓</span>
            24/7 support
          </li>
          <li className="flex items-center">
            <span className="mr-2 text-primary">✓</span>
            Analytics dashboard
          </li>
          <li className="flex items-center text-muted-foreground">
            <span className="mr-2">×</span>
            Custom integrations
          </li>
        </ul>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="glass-primary">Get Started</Button>
      </CardFooter>
    </Card>
  ),
  parameters: {
    backgrounds: { default: 'sunset' },
    docs: {
      description: {
        story: 'Pricing card with feature list and CTA button.',
      },
    },
  },
};

export const Alert: Story = {
  render: () => (
    <Card className="w-[400px] border-destructive/50">
      <CardHeader>
        <CardTitle className="text-destructive flex items-center gap-2">
          <span>⚠️</span> Warning
        </CardTitle>
        <CardDescription>
          Your subscription will expire in 3 days
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Renew now to maintain uninterrupted access to all features and data.
        </p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" className="flex-1">Remind me later</Button>
        <Button variant="destructive" className="flex-1">Renew now</Button>
      </CardFooter>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Alert card with warning styling for important notifications.',
      },
    },
  },
};

export const DarkMode: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Dark Mode Card</CardTitle>
        <CardDescription>This card adapts to dark themes.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          The glassmorphism effect automatically adjusts for dark backgrounds.
        </p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline">Cancel</Button>
        <Button variant="glass-primary">Submit</Button>
      </CardFooter>
    </Card>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Card in dark mode with adjusted glassmorphism colors.',
      },
    },
  },
};

export const Minimal: Story = {
  render: () => (
    <Card className="w-[300px]">
      <CardContent className="pt-6">
        <p className="text-sm text-muted-foreground">
          This is a minimal card with only content, no header or footer.
        </p>
      </CardContent>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Minimal card with just content area.',
      },
    },
  },
};
