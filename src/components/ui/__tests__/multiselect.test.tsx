import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { MultiSelect } from "../multiselect"

const options = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
  { value: "angular", label: "Angular" },
]

describe("MultiSelect", () => {
  it("renders with placeholder", () => {
    render(
      <MultiSelect options={options} value={[]} onChange={() => {}} placeholder="Choose frameworks..." />
    )
    expect(screen.getByText("Choose frameworks...")).toBeInTheDocument()
  })

  it("shows selected values as badges", () => {
    render(
      <MultiSelect options={options} value={["react", "vue"]} onChange={() => {}} />
    )
    expect(screen.getByText("React")).toBeInTheDocument()
    expect(screen.getByText("Vue")).toBeInTheDocument()
  })

  it("shows +N more when exceeding maxCount", () => {
    render(
      <MultiSelect
        options={options}
        value={["react", "vue", "svelte", "angular"]}
        onChange={() => {}}
        maxCount={2}
      />
    )
    expect(screen.getByText("React")).toBeInTheDocument()
    expect(screen.getByText("Vue")).toBeInTheDocument()
    expect(screen.getByText("+2 more")).toBeInTheDocument()
  })
})
