import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator } from "../command"

describe("Command", () => {
  it("renders with input", () => {
    render(
      <Command>
        <CommandInput placeholder="Search..." />
        <CommandList>
          <CommandEmpty>No results</CommandEmpty>
          <CommandGroup heading="Results">
            <CommandItem>Item 1</CommandItem>
            <CommandItem>Item 2</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    )
    expect(screen.getByPlaceholderText("Search...")).toBeInTheDocument()
    // cmdk filters items by default, and "Item 1" doesn't match "No results" so Empty won't show
    // But the items themselves are always rendered in the list
    expect(screen.getByText("Item 1")).toBeInTheDocument()
    expect(screen.getByText("Item 2")).toBeInTheDocument()
  })

  it("has glass-panel class", () => {
    const { container } = render(
      <Command>
        <CommandEmpty>Empty</CommandEmpty>
      </Command>
    )
    expect(container.querySelector(".glass-panel")).toBeInTheDocument()
  })

  it("renders shortcut in an item", () => {
    render(
      <Command>
        <CommandList>
          <CommandGroup>
            <CommandItem>
              Save
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    )
    expect(screen.getByText("Save")).toBeInTheDocument()
    expect(screen.getByText("⌘S")).toBeInTheDocument()
  })

  it("renders separator between groups", () => {
    const { container } = render(
      <Command>
        <CommandList>
          <CommandGroup>
            <CommandItem>A</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup>
            <CommandItem>B</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    )
    expect(container.querySelector(".bg-border")).toBeInTheDocument()
  })
})
