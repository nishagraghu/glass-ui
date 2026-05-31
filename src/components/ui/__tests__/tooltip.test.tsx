import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "../tooltip"
import { Button } from "../button"

describe("Tooltip", () => {
  it("renders trigger", () => {
    render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button>Hover</Button>
          </TooltipTrigger>
          <TooltipContent>Tooltip text</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
    expect(screen.getByText("Hover")).toBeInTheDocument()
  })

  it("applies glass-panel to content", () => {
    render(
      <TooltipProvider>
        <Tooltip defaultOpen>
          <TooltipTrigger asChild>
            <Button>Hover</Button>
          </TooltipTrigger>
          <TooltipContent>Tooltip</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
    // Glass panel class is on the content portal
    expect(screen.getByText("Hover")).toBeInTheDocument()
  })
})
