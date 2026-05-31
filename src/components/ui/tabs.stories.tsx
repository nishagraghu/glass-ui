import type { Meta, StoryObj } from '@storybook/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card';

const meta = {
  title: 'UI/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-[400px]">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>
              Make changes to your account here. Click save when you're done.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>Account settings content goes here.</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="password">
        <Card>
          <CardHeader>
            <CardTitle>Password</CardTitle>
            <CardDescription>
              Change your password here. After saving, you'll be logged out.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>Password settings content goes here.</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  ),
};

export const ThreeTabs: Story = {
  render: () => (
    <Tabs defaultValue="tab1" className="w-[400px]">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="tab1">Overview</TabsTrigger>
        <TabsTrigger value="tab2">Analytics</TabsTrigger>
        <TabsTrigger value="tab3">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">
        <div className="p-4 rounded-lg border">
          <h3 className="font-medium">Overview Content</h3>
          <p className="text-sm text-muted-foreground mt-2">
            This is the overview tab content.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="tab2">
        <div className="p-4 rounded-lg border">
          <h3 className="font-medium">Analytics Content</h3>
          <p className="text-sm text-muted-foreground mt-2">
            This is the analytics tab content.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="tab3">
        <div className="p-4 rounded-lg border">
          <h3 className="font-medium">Reports Content</h3>
          <p className="text-sm text-muted-foreground mt-2">
            This is the reports tab content.
          </p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

export const DarkMode: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-[400px]">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <div className="p-4 rounded-lg glass-panel">
          <h3 className="font-medium">Account Settings</h3>
          <p className="text-sm text-muted-foreground mt-2">
            Manage your account settings here.
          </p>
        </div>
      </TabsContent>
    </Tabs>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
