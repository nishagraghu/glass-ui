import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Divider } from "../divider"

describe("Divider", () => {
  it("renders horizontal by default", () => {
    const { container } = render(<Divider />)
    expect(container.firstChild).toHaveClass("h-[1px]")
    expect(container.firstChild).toHaveClass("w-full")
  })

  it("renders vertical", () => {
    const { container } = render(<Divider orientation="vertical" className="h-20" />)
    expect(container.firstChild).toHaveClass("w-[1px]")
    // When className="h-20" is passed, the cva default "h-full" is overridden by twMerge
    expect((container.firstChild as HTMLElement).className).toContain("w-[1px]")
  })

  it("renders with text", () => {
    render(<Divider text="OR" />)
    expect(screen.getByText("OR")).toBeInTheDocument()
  })

  it("renders glass variant", () => {
    const { container } = render(<Divider variant="glass" />)
    expect(container.firstChild).toHaveClass("bg-white/20")
  })

  it("renders primary variant", () => {
    const { container } = render(<Divider variant="primary" />)
    expect(container.firstChild).toHaveClass("bg-primary/30")
  })
})
