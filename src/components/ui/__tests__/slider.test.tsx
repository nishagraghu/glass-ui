import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Slider } from "../slider"

describe("Slider", () => {
  it("renders", () => {
    render(<Slider defaultValue={[50]} />)
    expect(screen.getByRole("slider")).toBeInTheDocument()
  })

  it("applies glass class to track and thumb", () => {
    const { container } = render(<Slider defaultValue={[50]} />)
    const glassEls = container.querySelectorAll(".glass")
    expect(glassEls.length).toBeGreaterThan(0)
  })
})
