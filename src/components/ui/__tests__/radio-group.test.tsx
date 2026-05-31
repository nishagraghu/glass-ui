import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { RadioGroup, RadioGroupItem } from "../radio-group"
import { Label } from "../label"

describe("RadioGroup", () => {
  it("renders radio items", () => {
    render(
      <RadioGroup defaultValue="a">
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="a" id="a" />
          <Label htmlFor="a">Option A</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="b" id="b" />
          <Label htmlFor="b">Option B</Label>
        </div>
      </RadioGroup>
    )
    expect(screen.getByLabelText("Option A")).toBeInTheDocument()
    expect(screen.getByLabelText("Option B")).toBeInTheDocument()
  })

  it("checks default value", () => {
    render(
      <RadioGroup defaultValue="a">
        <RadioGroupItem value="a" id="a" />
        <RadioGroupItem value="b" id="b" />
      </RadioGroup>
    )
    // Radio group renders with role radiogroup
    expect(screen.getByRole("radiogroup")).toBeInTheDocument()
    // First radio (value "a") should be checked
    const radios = screen.getAllByRole("radio")
    expect(radios).toHaveLength(2)
    expect(radios[0]).toHaveAttribute("aria-checked", "true")
  })
})
