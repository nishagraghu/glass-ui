import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Combobox } from "../combobox"

const options = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
]

describe("Combobox", () => {
  it("renders with placeholder", () => {
    render(<Combobox options={options} placeholder="Pick a fruit" />)
    expect(screen.getByText("Pick a fruit")).toBeInTheDocument()
  })

  it("renders selected value label", () => {
    render(<Combobox options={options} value="apple" />)
    expect(screen.getByText("Apple")).toBeInTheDocument()
  })

  it("opens popover on click", async () => {
    const user = userEvent.setup()
    render(<Combobox options={options} />)
    const trigger = screen.getByRole("combobox")
    await user.click(trigger)
    expect(screen.getByPlaceholderText("Search...")).toBeInTheDocument()
  })
})
