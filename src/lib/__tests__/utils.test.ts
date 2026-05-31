import { describe, it, expect } from "vitest"
import { cn } from "../utils"

describe("utils - cn", () => {
  it("merges class names", () => {
    expect(cn("a", "b")).toBe("a b")
  })

  it("filters falsy values", () => {
    expect(cn("a", false, undefined, null, "b")).toBe("a b")
  })

  it("merges tailwind classes with twMerge", () => {
    expect(cn("px-2 px-4")).toBe("px-4")
  })

  it("handles empty input", () => {
    expect(cn()).toBe("")
  })

  it("handles conditional classes", () => {
    expect(cn("base", true && "active")).toBe("base active")
    expect(cn("base", false && "inactive")).toBe("base")
  })
})
