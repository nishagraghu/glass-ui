import type { Meta, StoryObj } from "@storybook/react"
import { useState, useCallback } from "react"
import { DataGrid } from "./data-grid"
import { GridSelect } from "./grid-select"
import { GridMultiSelect } from "./grid-multi-select"
import { GridAsyncSelect } from "./grid-async-select"
import { Button } from "../button"
import { Badge } from "../badge"

const meta = {
  title: "UI/DataGrid",
  component: DataGrid,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof DataGrid>

export default meta
type Story = StoryObj<typeof meta>

interface Employee {
  id: number
  name: string
  email: string
  role: string
  status: "Active" | "Inactive" | "Pending"
  department: string
  salary: number
}

const generateEmployees = (count: number): Employee[] =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Employee ${i + 1}`,
    email: `emp${i + 1}@company.com`,
    role: i % 4 === 0 ? "Manager" : i % 3 === 0 ? "Senior" : "Junior",
    status: (
      i % 5 === 0 ? "Inactive" : i % 7 === 0 ? "Pending" : "Active"
    ) as Employee["status"],
    department: ["Engineering", "Marketing", "Sales", "HR", "Finance"][i % 5],
    salary: 50000 + (i % 50) * 2000,
  }))

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const cols: any[] = [
  { headerName: "ID", field: "id", width: 80, sortable: true },
  { headerName: "Name", field: "name", sortable: true, filter: true },
  { headerName: "Email", field: "email", filter: true },
  { headerName: "Role", field: "role", sortable: true, filter: true },
  {
    headerName: "Status",
    field: "status",
    cellRenderer: (params: { value: string }) => {
      const colors: Record<string, "default" | "destructive" | "secondary" | "outline"> = {
        Active: "default",
        Inactive: "destructive",
        Pending: "secondary",
      }
      return <Badge variant={colors[params.value] ?? "outline"}>{params.value}</Badge>
    },
  },
  { headerName: "Department", field: "department", filter: true },
  {
    headerName: "Salary",
    field: "salary",
    sortable: true,
    valueFormatter: (params: { value: number }) =>
      `$${params.value.toLocaleString()}`,
  },
]

const viewportStyle = { width: "100%", height: "100vh", padding: "2rem" }

export const Default: Story = {
  render: () => (
    <div style={viewportStyle}>
      <DataGrid
        rowData={generateEmployees(20)}
        columnDefs={cols}
        height={500}
        defaultColDef={{ resizable: true, flex: 1, minWidth: 100 }}
      />
    </div>
  ),
}

export const WithHeader: Story = {
  render: () => (
    <div style={viewportStyle}>
      <DataGrid
        title="Employees"
        description="Manage your organization's workforce"
        rowData={generateEmployees(25)}
        columnDefs={cols}
        height={500}
        searchable
        searchPlaceholder="Search employees..."
        headerActions={
          <div className="flex gap-2">
            <Button size="sm" variant="outline">Export CSV</Button>
            <Button size="sm">Add Employee</Button>
          </div>
        }
        defaultColDef={{ resizable: true, flex: 1, minWidth: 100 }}
        pagination
        paginationPageSize={10}
      />
    </div>
  ),
}

export const Glass: Story = {
  render: () => (
    <div style={{ ...viewportStyle, background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)" }}>
      <DataGrid
        title="Employee Directory"
        rowData={generateEmployees(15)}
        columnDefs={cols}
        height={500}
        glass
        defaultColDef={{ resizable: true, flex: 1, minWidth: 100 }}
      />
    </div>
  ),
}

export const GlassTheme: Story = {
  render: () => (
    <div style={{ ...viewportStyle, background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)" }}>
      <DataGrid
        title="Employee Directory"
        rowData={generateEmployees(15)}
        columnDefs={cols}
        height={500}
        glass
        className="data-grid-glass"
        defaultColDef={{ resizable: true, flex: 1, minWidth: 100 }}
      />
    </div>
  ),
}

export const SortableFilterable: Story = {
  render: () => (
    <div style={viewportStyle}>
      <DataGrid
        title="Sortable & Filterable"
        rowData={generateEmployees(50)}
        columnDefs={cols}
        height={500}
        searchable
        searchPlaceholder="Quick filter..."
        defaultColDef={{
          resizable: true,
          flex: 1,
          minWidth: 100,
          sortable: true,
          filter: true,
          floatingFilter: true,
        }}
        pagination
        paginationPageSize={15}
      />
    </div>
  ),
}

export const Editable: Story = {
  render: () => (
    <div style={viewportStyle}>
      <DataGrid
        title="Editable Grid"
        rowData={generateEmployees(10)}
        columnDefs={cols.map((col: Record<string, unknown>) => ({
          ...col,
          editable: col.field !== "id",
        }))}
        height={450}
        defaultColDef={{ resizable: true, flex: 1, minWidth: 100 }}
        onCellValueChanged={(e) => console.log("Changed:", e.data)}
      />
    </div>
  ),
}

export const RowSelection: Story = {
  render: () => {
    const [selectedCount, setSelectedCount] = useState(0)
    return (
      <div style={viewportStyle}>
        <p className="mb-2 text-sm text-muted-foreground">
          Selected: {selectedCount} row(s)
        </p>
        <DataGrid
          rowData={generateEmployees(30)}
          columnDefs={cols}
          height={450}
          rowSelection="multiple"
          suppressRowClickSelection={false}
          onSelectionChanged={(e) => setSelectedCount(e.api.getSelectedRows().length)}
          defaultColDef={{ resizable: true, flex: 1, minWidth: 100 }}
          pagination
          paginationPageSize={10}
        />
      </div>
    )
  },
}

export const Pagination: Story = {
  render: () => (
    <div style={viewportStyle}>
      <DataGrid
        title="Paginated Data"
        rowData={generateEmployees(200)}
        columnDefs={cols}
        height={500}
        pagination
        paginationPageSize={15}
        paginationPageSizeSelector={[10, 15, 25, 50, 100]}
        defaultColDef={{ resizable: true, flex: 1, minWidth: 100 }}
      />
    </div>
  ),
}

export const Loading: Story = {
  render: () => (
    <div style={viewportStyle}>
      <DataGrid
        title="Loading State"
        rowData={[]}
        columnDefs={cols}
        height={400}
        loading
        loadingMessage="Fetching employee data..."
        defaultColDef={{ resizable: true, flex: 1, minWidth: 100 }}
      />
    </div>
  ),
}

export const ColumnGroups: Story = {
  render: () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const groupedCols: any[] = [
      { headerName: "ID", field: "id", width: 80 },
      {
        headerName: "Personal Info",
        children: [
          { field: "name", headerName: "Name" },
          { field: "email", headerName: "Email" },
        ],
      },
      {
        headerName: "Work Info",
        children: [
          { field: "role", headerName: "Role" },
          { field: "department", headerName: "Department" },
          {
            field: "status",
            headerName: "Status",
            cellRenderer: (params: { value: string }) => {
              const colors: Record<string, "default" | "destructive" | "secondary" | "outline"> = {
                Active: "default",
                Inactive: "destructive",
                Pending: "secondary",
              }
              return <Badge variant={colors[params.value] ?? "outline"}>{params.value}</Badge>
            },
          },
        ],
      },
      {
        field: "salary",
        headerName: "Salary",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        valueFormatter: (params: any) =>
          `$${params.value.toLocaleString()}`,
      },
    ]
    return (
      <div style={viewportStyle}>
        <DataGrid
          title="Grouped Columns"
          rowData={generateEmployees(15)}
          columnDefs={groupedCols}
          height={450}
          defaultColDef={{ resizable: true, flex: 1, minWidth: 100 }}
        />
      </div>
    )
  },
}

export const WithGridSelect: Story = {
  render: () => {
    const [value, setValue] = useState<{ label: string; value: string } | null>(null)
    return (
      <div style={{ ...viewportStyle, maxWidth: 400 }}>
        <p className="mb-3 text-sm font-medium">GridSelect (Glass)</p>
        <GridSelect
          glass
          value={value}
          onChange={(v: unknown) => setValue(v as { label: string; value: string } | null)}
          options={[
            { label: "React", value: "react" },
            { label: "Vue", value: "vue" },
            { label: "Angular", value: "angular" },
            { label: "Svelte", value: "svelte" },
          ]}
          placeholder="Select framework..."
          isClearable
        />
        {value && (
          <p className="mt-2 text-sm text-muted-foreground">
            Selected: {value.label}
          </p>
        )}
      </div>
    )
  },
}

export const WithGridMultiSelect: Story = {
  render: () => {
    const [value, setValue] = useState<readonly { label: string; value: string }[]>([])
    return (
      <div style={{ ...viewportStyle, maxWidth: 400 }}>
        <p className="mb-3 text-sm font-medium">GridMultiSelect (Glass)</p>
        <GridMultiSelect
          glass
          value={value}
          onChange={(v: unknown) => setValue(v as readonly { label: string; value: string }[])}
          options={[
            { label: "Engineering", value: "eng" },
            { label: "Marketing", value: "mkt" },
            { label: "Sales", value: "sales" },
            { label: "HR", value: "hr" },
            { label: "Finance", value: "fin" },
          ]}
          placeholder="Select departments..."
          isClearable
        />
        {value.length > 0 && (
          <p className="mt-2 text-sm text-muted-foreground">
            Selected: {value.map((v) => v.label).join(", ")}
          </p>
        )}
      </div>
    )
  },
}

export const WithGridAsyncSelect: Story = {
  render: () => {
    const [value, setValue] = useState<{ label: string; value: string } | null>(null)
    const loadOptions = useCallback(
      (inputValue: string) =>
        new Promise<{ label: string; value: string }[]>((resolve) => {
          setTimeout(() => {
            const items = [
              { label: "New York", value: "ny" },
              { label: "Los Angeles", value: "la" },
              { label: "Chicago", value: "chi" },
              { label: "Houston", value: "hou" },
              { label: "Phoenix", value: "phx" },
            ]
            resolve(
              inputValue
                ? items.filter((i) =>
                    i.label.toLowerCase().includes(inputValue.toLowerCase()),
                  )
                : items,
            )
          }, 500)
        }),
      [],
    )
    return (
      <div style={{ ...viewportStyle, maxWidth: 400 }}>
        <p className="mb-3 text-sm font-medium">GridAsyncSelect (Glass)</p>
        <GridAsyncSelect
          glass
          value={value}
          onChange={(v) => setValue(v as { label: string; value: string } | null)}
          loadOptions={loadOptions}
          placeholder="Search cities..."
          isClearable
          cacheOptions
          defaultOptions
        />
        {value && (
          <p className="mt-2 text-sm text-muted-foreground">
            Selected: {value.label}
          </p>
        )}
      </div>
    )
  },
}

export const FullFeatured: Story = {
  render: () => (
    <div style={viewportStyle}>
      <DataGrid
        title="Employee Management"
        description="Full-featured data grid demo — sort, filter, search, paginate, and select rows"
        rowData={generateEmployees(100)}
        columnDefs={cols}
        height={550}
        glass
        searchable
        searchPlaceholder="Search employees..."
        headerActions={
          <div className="flex gap-2">
            <Button size="sm" variant="outline">Export CSV</Button>
            <Button size="sm">Add Employee</Button>
          </div>
        }
        defaultColDef={{
          resizable: true,
          flex: 1,
          minWidth: 100,
          sortable: true,
          filter: true,
        }}
        pagination
        paginationPageSize={16}
        paginationPageSizeSelector={[10, 16, 25, 50]}
        rowSelection="multiple"
      />
    </div>
  ),
}

export const DarkMode: Story = {
  render: () => (
    <div style={{ ...viewportStyle, background: "#1B1C1D" }}>
      <DataGrid
        title="Dark Mode Grid"
        rowData={generateEmployees(20)}
        columnDefs={cols}
        height={500}
        glass
        className="data-grid-glass"
        searchable
        defaultColDef={{ resizable: true, flex: 1, minWidth: 100 }}
        pagination
        paginationPageSize={10}
      />
    </div>
  ),
}
