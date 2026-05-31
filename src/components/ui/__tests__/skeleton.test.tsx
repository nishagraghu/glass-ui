import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import { Skeleton } from "../skeleton"

describe("Skeleton", () => {
  it("renders with default variant", () => {
    const { container } = render(<Skeleton />)
    expect(container.firstChild).toHaveClass("animate-pulse")
    expect(container.firstChild).toHaveClass("rounded-md")
  })

  it("renders with glass variant", () => {
    const { container } = render(<Skeleton variant="glass" />)
    expect(container.firstChild).toHaveClass("backdrop-blur-md")
  })

  it("renders with light variant", () => {
    const { container } = render(<Skeleton variant="light" />)
    expect(container.firstChild).toHaveClass("backdrop-blur-sm")
  })

  it("renders with glass prop shorthand", () => {
    const { container } = render(<Skeleton glass />)
    expect(container.firstChild).toHaveClass("backdrop-blur-md")
  })

  it("merges className", () => {
    const { container } = render(<Skeleton className="h-10 w-10" />)
    expect(container.firstChild).toHaveClass("h-10")
    expect(container.firstChild).toHaveClass("w-10")
  })
})
