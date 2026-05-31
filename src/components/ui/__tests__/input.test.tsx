import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import { Input } from "../input"
import { Textarea } from "../textarea"

describe("Input", () => {
  it("renders", () => {
    const { container } = render(<Input placeholder="Enter text" />)
    expect(container.querySelector("input")).toBeInTheDocument()
  })

  it("applies glass-input class", () => {
    const { container } = render(<Input />)
    expect(container.firstChild).toHaveClass("glass-input")
  })

  it("merges className", () => {
    const { container } = render(<Input className="custom" />)
    expect(container.firstChild).toHaveClass("custom")
  })

  it("passes type attribute", () => {
    const { container } = render(<Input type="email" />)
    expect(container.querySelector("input")).toHaveAttribute("type", "email")
  })
})

describe("Textarea", () => {
  it("renders", () => {
    const { container } = render(<Textarea placeholder="Enter text" />)
    expect(container.querySelector("textarea")).toBeInTheDocument()
  })

  it("applies glass-input class", () => {
    const { container } = render(<Textarea />)
    expect(container.firstChild).toHaveClass("glass-input")
  })
})
