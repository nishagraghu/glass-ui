"use client"

import { useRef, useImperativeHandle, forwardRef, useCallback, useState, useMemo, useEffect } from "react"
import { AgGridReact } from "ag-grid-react"
import { ModuleRegistry, AllCommunityModule, type GridApi } from "ag-grid-community"
import { Search, Loader2 } from "lucide-react"
import { cn } from "../../../lib/utils"
import type { DataGridProps, DataGridRef } from "./types"

import "./glass-theme.css"

let modulesRegistered = false
function ensureModules() {
  if (!modulesRegistered) {
    ModuleRegistry.registerModules([AllCommunityModule])
    modulesRegistered = true
  }
}

const DataGrid = forwardRef(
  <TData,>(props: DataGridProps<TData>, ref: React.ForwardedRef<DataGridRef>) => {
    const {
      glass = false,
      className,
      height = "100%",
      width = "100%",
      title,
      description,
      loading = false,
      loadingMessage = "Loading...",
      headerActions,
      searchable = false,
      searchPlaceholder = "Search...",
      ...agGridProps
    } = props

    ensureModules()

    const gridRef = useRef<AgGridReact<TData>>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const [gridApi, setGridApi] = useState<GridApi | null>(null)
    const [quickFilter, setQuickFilter] = useState("")

    const onGridReady = useCallback(
      (params: { api: GridApi }) => {
        setGridApi(params.api)
        agGridProps.onGridReady?.(params as never)
      },
      [agGridProps.onGridReady],
    )

    useImperativeHandle(
      ref,
      () => ({
        api: gridApi,
        getElement: () => containerRef.current,
      }),
      [gridApi],
    )

    useEffect(() => {
      if (gridApi && searchable) {
        gridApi.setGridOption("quickFilterText", quickFilter)
      }
    }, [quickFilter, gridApi, searchable])

    const gridHeight = typeof height === "number" ? `${height}px` : height
    const gridWidth = typeof width === "number" ? `${width}px` : width

    const headerContent = title || description || headerActions || searchable

    const containerClasses = useMemo(
      () =>
        cn(
          "flex flex-col overflow-hidden",
          glass && "glass-panel",
          className,
        ),
      [glass, className],
    )

    return (
      <div ref={containerRef} className={containerClasses} style={{ height: gridHeight, width: gridWidth }}>
        {headerContent && (
          <div
            className={cn(
              "flex flex-wrap items-center justify-between gap-3 px-4 py-3",
              glass && "border-b border-white/10 dark:border-white/5",
            )}
          >
            <div className="flex flex-col gap-0.5 min-w-0">
              {title && (
                <h3 className="text-base font-semibold truncate">{title}</h3>
              )}
              {description && (
                <p className="text-xs text-muted-foreground truncate">
                  {description}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 flex-1 justify-end">
              {searchable && (
                <div className="relative max-w-xs flex-1">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder={searchPlaceholder}
                    value={quickFilter}
                    onChange={(e) => setQuickFilter(e.target.value)}
                    className={cn(
                      "w-full rounded-md border border-input bg-background pl-8 pr-3 py-1.5 text-sm",
                      "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-0",
                      glass && "bg-white/5 border-white/10 dark:bg-black/20",
                    )}
                  />
                </div>
              )}
              {headerActions}
            </div>
          </div>
        )}
        <div className="flex-1 min-h-0 relative">
          <AgGridReact<TData>
            ref={gridRef}
            {...agGridProps}
            onGridReady={onGridReady}
          />
          {loading && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/60 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                {loadingMessage}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  },
)

DataGrid.displayName = "DataGrid"

export { DataGrid }
