import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Badge } from "../badge"
import { Chip } from "../chip"

describe("Badge", () => {
  it("renders all variants", () => {
    const variants = ["default", "secondary", "destructive", "outline", "glass", "glass-primary"] as const
    for (const variant of variants) {
      const { container } = render(<Badge variant={variant}>Badge</Badge>)
      expect(container.firstChild).toBeInTheDocument()
    }
  })

  it("renders with default variant", () => {
    render(<Badge>Default Badge</Badge>)
    expect(screen.getByText("Default Badge")).toBeInTheDocument()
  })

  it("merges className", () => {
    const { container } = render(<Badge className="custom">Badge</Badge>)
    expect(container.firstChild).toHaveClass("custom")
  })
})

describe("Chip", () => {
  it("renders all variants", () => {
    const variants = ["default", "secondary", "destructive", "outline", "glass", "glass-primary", "glass-accent"] as const
    for (const variant of variants) {
      const { container } = render(<Chip variant={variant}>Chip</Chip>)
      expect(container.firstChild).toBeInTheDocument()
    }
  })

  it("renders with delete button", () => {
    let deleted = false
    render(<Chip onDelete={() => { deleted = true }}>Deletable</Chip>)
    screen.getByRole("button").click()
    expect(deleted).toBe(true)
  })

  it("renders with icon", () => {
    render(<Chip icon={<span data-testid="icon">★</span>}>With Icon</Chip>)
    expect(screen.getByTestId("icon")).toBeInTheDocument()
  })

  it("renders with avatar", () => {
    render(<Chip avatar={<span data-testid="avatar">A</span>}>With Avatar</Chip>)
    expect(screen.getByTestId("avatar")).toBeInTheDocument()
  })

  it("renders all sizes", () => {
    const sizes = ["default", "sm", "lg"] as const
    for (const size of sizes) {
      const { container } = render(<Chip size={size}>Size</Chip>)
      expect(container.firstChild).toBeInTheDocument()
    }
  })
})
