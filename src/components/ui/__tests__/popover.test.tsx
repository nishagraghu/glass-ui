import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Popover, PopoverTrigger, PopoverContent } from "../popover"
import { Button } from "../button"

describe("Popover", () => {
  it("renders trigger", () => {
    render(
      <Popover>
        <PopoverTrigger asChild>
          <Button>Open</Button>
        </PopoverTrigger>
        <PopoverContent>Content</PopoverContent>
      </Popover>
    )
    expect(screen.getByText("Open")).toBeInTheDocument()
  })

  it("content has glass-panel class", () => {
    render(
      <Popover open>
        <PopoverTrigger asChild>
          <Button>Open</Button>
        </PopoverTrigger>
        <PopoverContent>Content</PopoverContent>
      </Popover>
    )
    expect(screen.getByText("Content")).toBeInTheDocument()
    expect(screen.getByText("Content").className).toContain("glass-panel")
  })
})
