import { useState, useCallback, createContext, useContext } from "react"
import type { ReactNode, HTMLAttributes } from "react"
import { Menu, X, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "../../lib/utils"

//

interface LayoutContextValue {
  collapsed: boolean
  toggleCollapsed: () => void
}

const LayoutContext = createContext<LayoutContextValue>({
  collapsed: false,
  toggleCollapsed: () => {},
})

function useLayout() {
  return useContext(LayoutContext)
}

//

export interface LayoutProps extends HTMLAttributes<HTMLDivElement> {
  /** Apply glassmorphism styling */
  glass?: boolean
  /** Sidebar content */
  sidebar?: ReactNode
  /** Sidebar width (CSS value). Defaults to "16rem" */
  sidebarWidth?: string
  /** Enable collapsible sidebar */
  sidebarCollapsible?: boolean
  /** Sidebar starts collapsed */
  sidebarDefaultCollapsed?: boolean
  /** Callback when sidebar collapse state changes */
  onSidebarCollapseChange?: (collapsed: boolean) => void
  /** Header content (top bar) */
  header?: ReactNode
  /** Header height. Defaults to "3.5rem" */
  headerHeight?: string
  /** Footer content */
  footer?: ReactNode
  /** Main content */
  children: ReactNode
}

function Layout({
  glass = false,
  sidebar,
  sidebarWidth = "16rem",
  sidebarCollapsible = false,
  sidebarDefaultCollapsed = false,
  onSidebarCollapseChange,
  header,
  headerHeight = "3.5rem",
  footer,
  children,
  className,
  ...props
}: LayoutProps) {
  const [collapsed, setCollapsed] = useState(sidebarDefaultCollapsed)

  const toggleCollapsed = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev
      onSidebarCollapseChange?.(next)
      return next
    })
  }, [onSidebarCollapseChange])

  const hasSidebar = Boolean(sidebar)
  const collapsedWidth = "3.5rem"

  return (
    <LayoutContext.Provider value={{ collapsed, toggleCollapsed }}>
      <div
        className={cn(
          "flex h-screen overflow-hidden",
          glass && "glass-panel",
          className,
        )}
        {...props}
      >
        {/* Header */}
        {header && (
          <div
            className={cn(
              "fixed top-0 left-0 right-0 z-30 flex items-center gap-3 border-b px-4",
              glass && "bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/10 dark:border-white/5",
            )}
            style={{ height: headerHeight }}
          >
            {hasSidebar && sidebarCollapsible && (
              <button
                type="button"
                onClick={toggleCollapsed}
                className="rounded-md p-1.5 hover:bg-white/10 transition-colors"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {collapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </button>
            )}
            <div className="flex-1 flex items-center gap-3 overflow-hidden">
              {header}
            </div>
            {/* Mobile menu toggle */}
            {hasSidebar && (
              <button
                type="button"
                onClick={toggleCollapsed}
                className="lg:hidden rounded-md p-1.5 hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                {collapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
              </button>
            )}
          </div>
        )}

        {/* Sidebar */}
        {hasSidebar && (
          <aside
            className={cn(
              "fixed left-0 z-20 flex flex-col overflow-y-auto transition-all duration-300 ease-in-out",
              glass && "bg-white/20 dark:bg-black/30 backdrop-blur-xl border-r border-white/10 dark:border-white/5",
              !header && "top-0",
              header && "top-[var(--layout-header-height)]",
            )}
            style={{
              width: collapsed ? collapsedWidth : sidebarWidth,
              height: header ? `calc(100vh - ${headerHeight})` : "100vh",
              "--layout-header-height": headerHeight,
              top: header ? headerHeight : 0,
            } as React.CSSProperties}
          >
            <div className="flex flex-col h-full p-2">
              {sidebar}
            </div>
          </aside>
        )}

        {/* Main + Footer */}
        <div
          className="flex flex-col flex-1 min-w-0 transition-all duration-300 ease-in-out"
          style={{
            marginLeft: hasSidebar ? (collapsed ? collapsedWidth : sidebarWidth) : 0,
            marginTop: header ? headerHeight : 0,
          }}
        >
          <main className="flex-1 overflow-auto p-6">{children}</main>
          {footer && (
            <footer
              className={cn(
                "border-t px-6 py-3 text-sm text-muted-foreground",
                glass && "border-white/10 dark:border-white/5 bg-white/5 dark:bg-black/10",
              )}
            >
              {footer}
            </footer>
          )}
        </div>
      </div>
    </LayoutContext.Provider>
  )
}

Layout.displayName = "Layout"

export { Layout, LayoutContext, useLayout }
