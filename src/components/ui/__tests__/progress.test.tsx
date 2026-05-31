import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Progress, CircularProgress } from "../progress"

describe("Progress", () => {
  it("renders with value", () => {
    render(<Progress value={50} />)
    expect(screen.getByRole("progressbar")).toBeInTheDocument()
  })

  it("defaults value to 0", () => {
    render(<Progress />)
    expect(screen.getByRole("progressbar")).toBeInTheDocument()
  })

  it("applies glass class", () => {
    const { container } = render(<Progress value={30} />)
    expect(container.querySelector(".glass")).toBeInTheDocument()
  })
})

describe("CircularProgress", () => {
  it("renders with value", () => {
    render(<CircularProgress value={75} />)
    expect(document.querySelector("svg")).toBeInTheDocument()
  })

  it("renders children", () => {
    render(<CircularProgress value={50}><span data-testid="label">50%</span></CircularProgress>)
    expect(screen.getByTestId("label")).toBeInTheDocument()
  })

  it("accepts custom size and strokeWidth", () => {
    const { container } = render(<CircularProgress value={50} size={80} strokeWidth={8} />)
    const svg = container.querySelector("svg")
    expect(svg).toHaveAttribute("width", "80")
    expect(svg).toHaveAttribute("height", "80")
  })
})
