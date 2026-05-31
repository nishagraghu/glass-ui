import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { ChevronRight, Menu, X } from "lucide-react"

import { cn } from "../../lib/utils"
import { Button } from "./button"

// Context for sidebar state
interface SidebarContextValue {
  collapsed: boolean
  setCollapsed: (value: boolean) => void
  mobileOpen: boolean
  setMobileOpen: (value: boolean) => void
}

const SidebarContext = React.createContext<SidebarContextValue | undefined>(undefined)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider")
  }
  return context
}

// Sidebar Provider
interface SidebarProviderProps {
  children: React.ReactNode
  defaultCollapsed?: boolean
}

function SidebarProvider({ children, defaultCollapsed = false }: SidebarProviderProps) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  return (
    <SidebarContext.Provider value={{ collapsed, setCollapsed, mobileOpen, setMobileOpen }}>
      {children}
    </SidebarContext.Provider>
  )
}

// Sidebar
interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
}

function Sidebar({ children, className, ...props }: SidebarProps) {
  const { collapsed, mobileOpen, setMobileOpen } = useSidebar()

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen transition-all duration-300 ease-in-out",
          "border-r bg-background glass-sidebar",
          "lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          collapsed ? "lg:w-16" : "lg:w-64",
          className
        )}
        {...props}
      >
        <div className="flex h-full flex-col">
          {children}
        </div>
      </aside>
    </>
  )
}

// Sidebar Header
function SidebarHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { collapsed } = useSidebar()

  return (
    <div
      className={cn(
        "flex h-16 items-center border-b px-4",
        collapsed ? "justify-center" : "justify-between",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

// Sidebar Content
function SidebarContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex-1 overflow-auto py-4", className)}
      {...props}
    >
      {children}
    </div>
  )
}

// Sidebar Footer
function SidebarFooter({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("border-t p-4", className)}
      {...props}
    >
      {children}
    </div>
  )
}

// Sidebar Group
function SidebarGroup({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("px-3 py-2", className)} {...props}>
      {children}
    </div>
  )
}

// Sidebar Group Label
function SidebarGroupLabel({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { collapsed } = useSidebar()

  if (collapsed) return null

  return (
    <div
      className={cn(
        "mb-2 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

// Sidebar Menu
function SidebarMenu({ className, children, ...props }: React.HTMLAttributes<HTMLUListElement>) {
  return (
    <ul className={cn("space-y-1", className)} {...props}>
      {children}
    </ul>
  )
}

// Sidebar Menu Item
function SidebarMenuItem({ className, children, ...props }: React.HTMLAttributes<HTMLLIElement>) {
  return (
    <li className={cn("", className)} {...props}>
      {children}
    </li>
  )
}

// Sidebar Menu Button Variants
const sidebarMenuButtonVariants = cva(
  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "text-foreground",
        active: "bg-accent text-accent-foreground",
      },
      size: {
        default: "h-10",
        sm: "h-8 text-xs",
        lg: "h-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

interface SidebarMenuButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof sidebarMenuButtonVariants> {
  asChild?: boolean
  isActive?: boolean
}

function SidebarMenuButton({
  className,
  variant,
  size,
  asChild = false,
  isActive,
  children,
  ...props
}: SidebarMenuButtonProps) {
  const { collapsed } = useSidebar()
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      className={cn(
        sidebarMenuButtonVariants({ variant: isActive ? "active" : variant, size }),
        collapsed && "justify-center px-2",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  )
}

// Sidebar Menu Sub
interface SidebarMenuSubProps {
  children: React.ReactNode
  className?: string
  open?: boolean
}

function SidebarMenuSub({ children, className, open = true }: SidebarMenuSubProps) {
  const { collapsed } = useSidebar()

  if (collapsed) return null

  return (
    <div
      className={cn(
        "overflow-hidden transition-all duration-200",
        open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        className
      )}
    >
      <ul className="ml-4 mt-1 space-y-1 border-l pl-3">
        {children}
      </ul>
    </div>
  )
}

// Sidebar Menu Sub Button
function SidebarMenuSubButton({
  className,
  children,
  isActive,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { isActive?: boolean }) {
  return (
    <button
      className={cn(
        "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
        "hover:bg-accent hover:text-accent-foreground",
        isActive && "bg-accent text-accent-foreground",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

// Collapsible Menu Item
interface SidebarCollapsibleProps {
  children: React.ReactNode
  defaultOpen?: boolean
  trigger: React.ReactNode
  className?: string
}

function SidebarCollapsible({
  children,
  defaultOpen = false,
  trigger,
  className,
}: SidebarCollapsibleProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const { collapsed } = useSidebar()

  if (collapsed) {
    return (
      <div className="relative group">
        {trigger}
        {/* Tooltip-style submenu for collapsed state */}
        <div className="absolute left-full top-0 ml-2 hidden group-hover:block z-50">
          <div className="rounded-lg border bg-popover p-2 shadow-lg glass-panel min-w-[200px]">
            {children}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("", className)}>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        <span className="flex items-center gap-3">{trigger}</span>
        <ChevronRight
          className={cn(
            "h-4 w-4 transition-transform duration-200",
            open && "rotate-90"
          )}
        />
      </button>
      <SidebarMenuSub open={open}>{children}</SidebarMenuSub>
    </div>
  )
}

// Sidebar Rail (collapse toggle area)
function SidebarRail({ className }: { className?: string }) {
  const { collapsed, setCollapsed } = useSidebar()

  return (
    <button
      onClick={() => setCollapsed(!collapsed)}
      className={cn(
        "absolute right-0 top-0 h-full w-1 cursor-pointer hover:bg-border transition-colors",
        className
      )}
      title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
    />
  )
}

export {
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarCollapsible,
  SidebarRail,
  useSidebar,
  sidebarMenuButtonVariants,
}
