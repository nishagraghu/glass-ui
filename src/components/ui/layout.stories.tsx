import type { Meta, StoryObj } from "@storybook/react"
import { Fragment } from "react"
import { Layout } from "./layout"
import { Button } from "./button"

const meta = {
  title: "UI/Layout",
  component: Layout,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof Layout>

export default meta
type Story = StoryObj<typeof meta>

const SidebarContent = () => (
  <nav className="flex flex-col gap-1">
    <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
      Main
    </div>
    {["Dashboard", "Analytics", "Reports"].map((item) => (
      <a
        key={item}
        href="#"
        className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-white/10 transition-colors"
      >
        {item}
      </a>
    ))}
    <div className="px-3 py-2 mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
      Management
    </div>
    {["Employees", "Departments", "Settings"].map((item) => (
      <a
        key={item}
        href="#"
        className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-white/10 transition-colors"
      >
        {item}
      </a>
    ))}
  </nav>
)

const HeaderContent = () => (
  <Fragment>
    <h1 className="text-sm font-semibold truncate">Glass UI Dashboard</h1>
    <div className="ml-auto flex items-center gap-2">
      <Button size="sm" variant="ghost">Help</Button>
      <Button size="sm">Profile</Button>
    </div>
  </Fragment>
)

export const Default: Story = {
  args: {
    children: null,
  } as never,
  render: () => (
    <Layout
      header={<HeaderContent />}
      sidebar={<SidebarContent />}
    >
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["Revenue", "Users", "Orders"].map((card) => (
            <div key={card} className="rounded-lg border bg-card p-4">
              <p className="text-sm text-muted-foreground">{card}</p>
              <p className="text-2xl font-bold mt-1">$12,345</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  ),
}

export const Glass: Story = {
  args: {
    children: null,
  } as never,
  parameters: {
    backgrounds: { default: "gradient" },
  },
  render: () => (
    <Layout
      glass
      header={<HeaderContent />}
      sidebar={<SidebarContent />}
    >
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Glass Dashboard</h2>
        <p className="text-muted-foreground">
          All panels use glassmorphism styling with backdrop blur.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["Revenue", "Users", "Orders"].map((card) => (
            <div key={card} className="glass-panel p-4">
              <p className="text-sm opacity-70">{card}</p>
              <p className="text-2xl font-bold mt-1">$12,345</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  ),
}

export const CollapsibleSidebar: Story = {
  args: {
    children: null,
  } as never,
  render: () => (
    <Layout
      header={<HeaderContent />}
      sidebar={<SidebarContent />}
      sidebarCollapsible
    >
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Collapsible Sidebar</h2>
        <p className="text-muted-foreground">
          Click the chevron in the header to toggle the sidebar.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["Analytics", "Performance"].map((card) => (
            <div key={card} className="rounded-lg border bg-card p-4 h-32">
              <p className="text-sm text-muted-foreground">{card}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  ),
}

export const Minimal: Story = {
  args: {
    children: null,
  } as never,
  render: () => (
    <Layout header={<HeaderContent />}>
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Minimal Layout</h2>
        <p className="text-muted-foreground">
          Just a header and content — no sidebar, no footer.
        </p>
      </div>
    </Layout>
  ),
}

export const DarkMode: Story = {
  args: {
    children: null,
  } as never,
  parameters: {
    backgrounds: { default: "dark" },
  },
  render: () => (
    <Layout
      glass
      header={<HeaderContent />}
      sidebar={<SidebarContent />}
    >
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Dark Mode Layout</h2>
        <p className="text-muted-foreground">
          Glass layout in dark mode with glassmorphism styling.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["Revenue", "Users", "Orders"].map((card) => (
            <div key={card} className="glass-panel p-4">
              <p className="text-sm opacity-70">{card}</p>
              <p className="text-2xl font-bold mt-1">$12,345</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  ),
}
