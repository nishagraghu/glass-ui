import { describe, it, expect } from "vitest"
import { render, screen, act } from "@testing-library/react"
import { GlassProvider, useGlass, useGlassStyles, glassCn, GlassStyle, defaultGlassTheme } from "../../providers/glass-provider"
import { ThemeProvider } from "../../providers/theme-provider"

describe("GlassProvider", () => {
  it("provides default theme values", () => {
    let captured: ReturnType<typeof useGlass> | undefined
    function TestComponent() {
      captured = useGlass()
      return null
    }
    render(
      <GlassProvider>
        <TestComponent />
      </GlassProvider>
    )
    expect(captured).toBeDefined()
    expect(captured!.opacity).toBe(defaultGlassTheme.opacity)
    expect(captured!.blur).toBe(defaultGlassTheme.blur)
    expect(captured!.saturation).toBe(defaultGlassTheme.saturation)
  })

  it("accepts custom default theme", () => {
    let captured: ReturnType<typeof useGlass> | undefined
    function TestComponent() {
      captured = useGlass()
      return null
    }
    render(
      <GlassProvider defaultTheme={{ opacity: 0.5, blur: 32 }}>
        <TestComponent />
      </GlassProvider>
    )
    expect(captured!.opacity).toBe(0.5)
    expect(captured!.blur).toBe(32)
  })

  it("setGlassTheme updates values", () => {
    let captured: ReturnType<typeof useGlass> | undefined
    function TestComponent() {
      captured = useGlass()
      return <button onClick={() => captured!.setGlassTheme({ blur: 48 })}>Update</button>
    }
    render(
      <GlassProvider>
        <TestComponent />
      </GlassProvider>
    )
    act(() => {
      screen.getByRole("button").click()
    })
    expect(captured!.blur).toBe(48)
  })

  it("throws when useGlass used outside provider", () => {
    function BadComponent() {
      useGlass()
      return null
    }
    expect(() => render(<BadComponent />)).toThrow("useGlass must be used within a GlassProvider")
  })

  it("resetTheme restores defaults", () => {
    let captured: ReturnType<typeof useGlass> | undefined
    function TestComponent() {
      captured = useGlass()
      return <button onClick={() => captured!.resetTheme()}>Reset</button>
    }
    render(
      <GlassProvider defaultTheme={{ blur: 99 }}>
        <TestComponent />
      </GlassProvider>
    )
    act(() => {
      captured!.setGlassTheme({ blur: 200 })
    })
    expect(captured!.blur).toBe(200)
    act(() => {
      screen.getByRole("button", { name: "Reset" }).click()
    })
    expect(captured!.blur).toBe(defaultGlassTheme.blur)
  })
})

describe("useGlassStyles", () => {
  it("returns style object", () => {
    let styles: ReturnType<typeof useGlassStyles> | undefined
    function TestComponent() {
      styles = useGlassStyles()
      return null
    }
    render(
      <GlassProvider>
        <TestComponent />
      </GlassProvider>
    )
    expect(styles).toBeDefined()
    expect(styles!.backdropFilter).toContain("blur")
    expect(styles!.border).toContain("solid")
    expect(styles!.borderRadius).toBeDefined()
  })
})

describe("glassCn", () => {
  it("joins class names", () => {
    expect(glassCn("a", "b", "c")).toBe("a b c")
  })

  it("filters falsy values", () => {
    expect(glassCn("a", undefined, false, null, "b")).toBe("a b")
  })
})

describe("GlassStyle", () => {
  it("renders children", () => {
    render(
      <GlassProvider>
        <GlassStyle>
          <span data-testid="child">Hello</span>
        </GlassStyle>
      </GlassProvider>
    )
    expect(screen.getByTestId("child")).toBeInTheDocument()
  })

  it("renders without wrapper when as={null}", () => {
    const { container } = render(
      <GlassProvider>
        <GlassStyle as={null}>
          <span data-testid="direct">Direct</span>
        </GlassStyle>
      </GlassProvider>
    )
    expect(screen.getByTestId("direct")).toBeInTheDocument()
    // no wrapping div, just the span
    expect(container.innerHTML).toContain("Direct")
  })

  it("applies wrapper className", () => {
    const { container } = render(
      <GlassProvider>
        <GlassStyle wrapperClassName="wrapper-class">
          <span>Wrapped</span>
        </GlassStyle>
      </GlassProvider>
    )
    expect(container.querySelector(".wrapper-class")).toBeInTheDocument()
  })

  it("injects CSS custom properties", () => {
    const { container } = render(
      <GlassProvider>
        <GlassStyle css={{ "--test-var": "42px" } as React.CSSProperties}>
          <span>Styled</span>
        </GlassStyle>
      </GlassProvider>
    )
    const styleTags = container.querySelectorAll("style")
    expect(styleTags.length).toBeGreaterThan(0)
    const styleContent = Array.from(styleTags).map(s => s.innerHTML).join("")
    expect(styleContent).toContain("--test-var")
  })

  it("injects raw CSS", () => {
    const { container } = render(
      <GlassProvider>
        <GlassStyle rawCSS=".raw-test { color: red; }">
          <span>Raw</span>
        </GlassStyle>
      </GlassProvider>
    )
    const styleContent = container.querySelector("style")?.innerHTML || ""
    expect(styleContent).toContain(".raw-test")
  })
})

describe("ThemeProvider", () => {
  it("renders children", () => {
    render(
      <ThemeProvider>
        <span data-testid="child">Hello</span>
      </ThemeProvider>
    )
    expect(screen.getByTestId("child")).toBeInTheDocument()
  })
})
