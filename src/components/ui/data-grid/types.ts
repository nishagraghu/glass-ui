import type { AgGridReactProps } from "ag-grid-react"
import type {
  GridApi,
  GridOptions,
  ColDef,
  ColGroupDef,
  ColumnState,
  CellValueChangedEvent,
  RowSelectedEvent,
  SortChangedEvent,
  FilterChangedEvent,
  GridReadyEvent,
  ICellRendererParams,
  CellEditingStoppedEvent,
  CellEditingStartedEvent,
  CellClickedEvent,
  RowClickedEvent,
  PaginationChangedEvent,
  SelectionChangedEvent,
} from "ag-grid-community"

// Re-export common AG Grid types for consumers
export type {
  GridApi,
  GridOptions,
  ColDef,
  ColGroupDef,
  ColumnState,
  CellValueChangedEvent,
  RowSelectedEvent,
  SortChangedEvent,
  FilterChangedEvent,
  GridReadyEvent,
  ICellRendererParams,
  CellEditingStoppedEvent,
  CellEditingStartedEvent,
  CellClickedEvent,
  RowClickedEvent,
  PaginationChangedEvent,
  SelectionChangedEvent,
}

export type DataGridRef = {
  api: GridApi | null
  getElement: () => HTMLDivElement | null
}

export interface DataGridProps<TData = unknown>
  extends Omit<AgGridReactProps<TData>, "className"> {
  /** Apply glassmorphism container styling */
  glass?: boolean
  /** Additional CSS class for the wrapper div */
  className?: string
  /** Grid container height. Defaults to "100%" */
  height?: string | number
  /** Grid container width. Defaults to "100%" */
  width?: string | number
  /** Optional title displayed above the grid */
  title?: string
  /** Optional description/subtitle below the title */
  description?: string
  /** Show a loading overlay over the grid */
  loading?: boolean
  /** Custom loading message */
  loadingMessage?: string
  /** Custom header actions (buttons, filters, any JSX) */
  headerActions?: React.ReactNode
  /** Enable global search/quick filter input in the header */
  searchable?: boolean
  /** Placeholder text for the search input */
  searchPlaceholder?: string
}
