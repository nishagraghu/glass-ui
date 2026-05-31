import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Checkbox } from "../checkbox"
import { Switch } from "../switch"
import { Label } from "../label"

describe("Checkbox", () => {
  it("renders unchecked", () => {
    render(<Checkbox />)
    expect(screen.getByRole("checkbox")).not.toBeChecked()
  })

  it("toggles on click", async () => {
    const user = userEvent.setup()
    render(<Checkbox />)
    const checkbox = screen.getByRole("checkbox")
    await user.click(checkbox)
    expect(checkbox).toBeChecked()
  })
})

describe("Switch", () => {
  it("renders with role switch", () => {
    render(<Switch />)
    expect(screen.getByRole("switch")).toBeInTheDocument()
  })

  it("toggles on click", async () => {
    const user = userEvent.setup()
    render(<Switch />)
    const sw = screen.getByRole("switch")
    expect(sw).not.toBeChecked()
    await user.click(sw)
    expect(sw).toBeChecked()
  })
})

describe("Label", () => {
  it("renders text", () => {
    render(<Label>My Label</Label>)
    expect(screen.getByText("My Label")).toBeInTheDocument()
  })

  it("associates with input via htmlFor", () => {
    render(
      <>
        <Label htmlFor="test-input">Label</Label>
        <input id="test-input" />
      </>
    )
    expect(screen.getByLabelText("Label")).toBeInTheDocument()
  })
})
