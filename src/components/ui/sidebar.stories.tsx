import type { Meta, StoryObj } from '@storybook/react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSubButton,
  SidebarCollapsible,
  SidebarRail,
} from './sidebar';
import {
  Home,
  Users,
  Settings,
  FileText,
  BarChart3,
  MessageSquare,
  Bell,
  HelpCircle,
  Plus,
  Folder,
  Mail,
  Calendar,
  Search,
} from 'lucide-react';
import { Badge } from './badge';

const meta = {
  title: 'UI/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <SidebarProvider>
        <div className="flex min-h-screen">
          <Story />
          <main className="flex-1 p-8 lg:pl-72">
            <h1 className="text-3xl font-bold mb-4">Main Content Area</h1>
            <p className="text-muted-foreground">
              This demonstrates the sidebar layout. Resize the window to see mobile behavior.
            </p>
          </main>
        </div>
      </SidebarProvider>
    ),
  ],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Sidebar>
      <SidebarHeader>
        <span className="font-bold text-lg">Glass UI</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <Home className="h-4 w-4" />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <BarChart3 className="h-4 w-4" />
                <span>Analytics</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Users className="h-4 w-4" />
                <span>Customers</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Content</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <FileText className="h-4 w-4" />
                <span>Documents</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <MessageSquare className="h-4 w-4" />
                <span>Messages</span>
                <Badge variant="secondary" className="ml-auto">12</Badge>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Bell className="h-4 w-4" />
                <span>Notifications</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <HelpCircle className="h-4 w-4" />
              <span>Help</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  ),
};

export const WithSubmenu: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Sidebar>
      <SidebarHeader>
        <span className="font-bold text-lg">App Name</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <Home className="h-4 w-4" />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarCollapsible
                defaultOpen={true}
                trigger={
                  <>
                    <Folder className="h-4 w-4" />
                    <span>Projects</span>
                  </>
                }
              >
                <SidebarMenuItem>
                  <SidebarMenuSubButton isActive>
                    <span>Web Application</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Mobile App</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>API Development</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
              </SidebarCollapsible>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarCollapsible
                trigger={
                  <>
                    <Users className="h-4 w-4" />
                    <span>Team</span>
                  </>
                }
              >
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Members</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Groups</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Permissions</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
              </SidebarCollapsible>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton>
                <Calendar className="h-4 w-4" />
                <span>Calendar</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Support</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <HelpCircle className="h-4 w-4" />
                <span>Documentation</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  ),
};

export const Collapsed: Story = {
  args: {
    children: null,
  },
  render: () => (
    <SidebarProvider defaultCollapsed={true}>
      <Sidebar>
        <SidebarHeader>
          <span className="font-bold text-lg">A</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>
                  <Home className="h-5 w-5" />
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Users className="h-5 w-5" />
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarCollapsible
                  trigger={<Folder className="h-5 w-5" />}
                >
                  <SidebarMenuItem>
                    <SidebarMenuSubButton>Project 1</SidebarMenuSubButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton>Project 2</SidebarMenuSubButton>
                  </SidebarMenuItem>
                </SidebarCollapsible>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings className="h-5 w-5" />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
    </SidebarProvider>
  ),
};

export const Complex: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold">G</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm">Glass UI</span>
            <span className="text-xs text-muted-foreground">Pro Plan</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <Home className="h-4 w-4" />
                <span>Overview</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Search className="h-4 w-4" />
                <span>Search</span>
                <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarCollapsible
                defaultOpen={true}
                trigger={
                  <>
                    <BarChart3 className="h-4 w-4" />
                    <span>Analytics</span>
                  </>
                }
              >
                <SidebarMenuItem>
                  <SidebarMenuSubButton isActive>
                    <span>Overview</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Reports</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Real-time</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
              </SidebarCollapsible>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarCollapsible
                trigger={
                  <>
                    <Folder className="h-4 w-4" />
                    <span>Design System</span>
                  </>
                }
              >
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Components</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Tokens</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Icons</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
              </SidebarCollapsible>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarCollapsible
                trigger={
                  <>
                    <Folder className="h-4 w-4" />
                    <span>Website</span>
                  </>
                }
              >
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Homepage</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton>
                    <span>Blog</span>
                  </SidebarMenuSubButton>
                </SidebarMenuItem>
              </SidebarCollapsible>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Plus className="h-4 w-4" />
                <span>Add Project</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-3 px-2">
          <div className="h-8 w-8 rounded-full bg-muted" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">John Doe</span>
            <span className="text-xs text-muted-foreground">john@example.com</span>
          </div>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  ),
};

export const DarkMode: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Sidebar>
      <SidebarHeader>
        <span className="font-bold text-lg">Dark Sidebar</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <Home className="h-4 w-4" />
                <span>Home</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarCollapsible
                defaultOpen={true}
                trigger={
                  <>
                    <Folder className="h-4 w-4" />
                    <span>Projects</span>
                  </>
                }
              >
                <SidebarMenuItem>
                  <SidebarMenuSubButton>Web App</SidebarMenuSubButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSubButton>Mobile</SidebarMenuSubButton>
                </SidebarMenuItem>
              </SidebarCollapsible>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
