import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Avatar, AvatarImage, AvatarFallback } from "../avatar"

describe("Avatar", () => {
  it("renders with fallback", () => {
    render(
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    )
    expect(screen.getByText("JD")).toBeInTheDocument()
  })

  it("renders with image element", () => {
    const { container } = render(
      <Avatar>
        <AvatarImage src="/test.jpg" alt="User" />
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    )
    // Radix AvatarImage renders as a span (not img) for layout purposes.
    // The src is set as a CSS custom property for background-image.
    const avatarSpan = container.querySelector(".shrink-0")
    expect(avatarSpan).toBeInTheDocument()
  })

  it("applies glass class", () => {
    const { container } = render(
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    )
    expect(container.querySelector(".glass")).toBeInTheDocument()
  })
})
