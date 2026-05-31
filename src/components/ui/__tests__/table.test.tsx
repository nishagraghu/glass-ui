import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  TableFooter,
} from "../table"

describe("Table", () => {
  it("renders table structure", () => {
    render(
      <Table>
        <TableCaption>Caption</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Age</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>John</TableCell>
            <TableCell>30</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Footer</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    )
    expect(screen.getByText("Caption")).toBeInTheDocument()
    expect(screen.getByText("Name")).toBeInTheDocument()
    expect(screen.getByText("John")).toBeInTheDocument()
    expect(screen.getByText("Footer")).toBeInTheDocument()
  })

  it("renders with glass prop", () => {
    const { container } = render(
      <Table glass>
        <TableHeader>
          <TableRow glass>
            <TableHead>Col</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow glass>
            <TableCell>Val</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )
    expect(screen.getByText("Val")).toBeInTheDocument()
    // Glass table has rounded-xl somewhere
    const tableEl = container.querySelector("table")
    expect(tableEl?.className).toContain("rounded-xl")
  })

  it("renders with size variants", () => {
    const sizes = ["default", "sm", "lg"] as const
    for (const size of sizes) {
      const { unmount } = render(
        <Table size={size}>
          <TableHeader><TableRow><TableHead>Col</TableHead></TableRow></TableHeader>
        </Table>
      )
      expect(screen.getByText("Col")).toBeInTheDocument()
      unmount()
    }
  })
})
