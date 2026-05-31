import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Button } from "../button"

describe("Button", () => {
  it("renders with default variant", () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument()
  })

  it("renders all variants", () => {
    const variants = ["default", "destructive", "outline", "secondary", "ghost", "link", "glass", "glass-primary"] as const
    for (const variant of variants) {
      const { container } = render(<Button variant={variant}>Variant {variant}</Button>)
      expect(container.firstChild).toBeInTheDocument()
    }
  })

  it("renders all sizes", () => {
    const sizes = ["default", "sm", "lg", "icon"] as const
    for (const size of sizes) {
      const { container } = render(<Button size={size}>Size {size}</Button>)
      expect(container.firstChild).toBeInTheDocument()
    }
  })

  it("renders loading state with spinner", () => {
    render(<Button loading>Loading</Button>)
    expect(screen.getByRole("button")).toBeDisabled()
    const spinner = screen.getByRole("button").querySelector(".animate-spin")
    expect(spinner).toBeInTheDocument()
  })

  it("merges className correctly", () => {
    render(<Button className="custom-class">Styled</Button>)
    expect(screen.getByRole("button").className).toContain("custom-class")
  })

  it("disables when disabled prop is set", () => {
    render(<Button disabled>Disabled</Button>)
    expect(screen.getByRole("button")).toBeDisabled()
  })

  it("forwards ref correctly", () => {
    let ref: HTMLButtonElement | null = null
    render(<Button ref={(el) => { ref = el }}>Ref</Button>)
    expect(ref).toBeInstanceOf(HTMLButtonElement)
  })
})
