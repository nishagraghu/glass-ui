import * as React from "react"

export interface GlassTheme {
  /** Background opacity (0-1) */
  opacity: number
  /** Blur amount in pixels */
  blur: number
  /** Color saturation percentage */
  saturation: number
  /** Border opacity (0-1) */
  borderOpacity: number
  /** Shadow opacity (0-1) */
  shadowOpacity: number
  /** Border radius in rem */
  radius: number
  /** Enable/disable animations */
  animate: boolean
}

const defaultGlassTheme: GlassTheme = {
  opacity: 0.1,
  blur: 16,
  saturation: 180,
  borderOpacity: 0.2,
  shadowOpacity: 0.1,
  radius: 1,
  animate: true,
}

interface GlassContextValue extends GlassTheme {
  /** Update glass theme properties */
  setGlassTheme: (theme: Partial<GlassTheme>) => void
  /** Reset to default theme */
  resetTheme: () => void
  /** Apply custom CSS class */
  customClass?: string
  /** Apply custom inline styles */
  customStyles?: React.CSSProperties
}

const GlassContext = React.createContext<GlassContextValue | undefined>(undefined)

interface GlassProviderProps {
  children: React.ReactNode
  /** Initial glass theme configuration */
  defaultTheme?: Partial<GlassTheme>
  /** Custom CSS class to apply to all glass elements */
  customClass?: string
  /** Custom inline styles */
  customStyles?: React.CSSProperties
}

function GlassProvider({
  children,
  defaultTheme,
  customClass,
  customStyles,
}: GlassProviderProps) {
  const [theme, setTheme] = React.useState<GlassTheme>({
    ...defaultGlassTheme,
    ...defaultTheme,
  })

  const setGlassTheme = React.useCallback((newTheme: Partial<GlassTheme>) => {
    setTheme((prev) => ({ ...prev, ...newTheme }))
  }, [])

  const resetTheme = React.useCallback(() => {
    setTheme(defaultGlassTheme)
  }, [])

  // Apply CSS custom properties to document root
  React.useEffect(() => {
    const root = document.documentElement
    root.style.setProperty("--glass-opacity", String(theme.opacity))
    root.style.setProperty("--glass-blur", `${theme.blur}px`)
    root.style.setProperty("--glass-saturation", `${theme.saturation}%`)
    root.style.setProperty("--glass-border-opacity", String(theme.borderOpacity))
    root.style.setProperty("--glass-shadow-opacity", String(theme.shadowOpacity))
    root.style.setProperty("--glass-radius", `${theme.radius}rem`)
  }, [theme])

  const value = React.useMemo(
    () => ({
      ...theme,
      setGlassTheme,
      resetTheme,
      customClass,
      customStyles,
    }),
    [theme, setGlassTheme, resetTheme, customClass, customStyles]
  )

  return <GlassContext.Provider value={value}>{children}</GlassContext.Provider>
}

function useGlass() {
  const context = React.useContext(GlassContext)
  if (!context) {
    throw new Error("useGlass must be used within a GlassProvider")
  }
  return context
}

/** Hook to get glass style properties for custom components */
function useGlassStyles() {
  const glass = useGlass()
  
  return React.useMemo(() => ({
    background: `rgba(255, 255, 255, ${glass.opacity})`,
    backdropFilter: `blur(${glass.blur}px) saturate(${glass.saturation}%)`,
    WebkitBackdropFilter: `blur(${glass.blur}px) saturate(${glass.saturation}%)`,
    border: `1px solid rgba(255, 255, 255, ${glass.borderOpacity})`,
    borderRadius: `${glass.radius}rem`,
    boxShadow: `0 8px 32px rgba(0, 0, 0, ${glass.shadowOpacity})`,
    transition: glass.animate ? "all 0.2s ease" : undefined,
  }), [glass])
}

/** Utility to generate glass class names with optional custom classes */
function glassCn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ")
}

// ============================================
// HIERARCHICAL CUSTOM CSS INJECTION
// ============================================

let glassStyleCounter = 0

export interface GlassStyleCSS {
  /** Custom CSS properties to inject into scope */
  css?: React.CSSProperties
  /** Raw CSS string to inject (supports full CSS, not just properties) */
  rawCSS?: string
  /** CSS class name to apply to the wrapper */
  className?: string
  /** Additional className for the wrapper div */
  wrapperClassName?: string
  /** HTML tag for the wrapper (defaults to "div"), set to null for no wrapper */
  as?: keyof React.JSX.IntrinsicElements | null
}

/**
 * GlassStyle injects custom CSS at any level of the component hierarchy.
 *
 * Each GlassStyle creates a scoped style tag. Nested GlassStyle components
 * naturally override parent styles via CSS specificity (order wins for
 * equal specificity).
 *
 * Use it to customize glass properties or any other CSS for a subtree:
 * ```tsx
 * <GlassStyle css={{ '--glass-blur': '32px' }}>
 *   <Card>Heavy blur glass in here</Card>
 * </GlassStyle>
 * ```
 *
 * For full CSS injection:
 * ```tsx
 * <GlassStyle rawCSS={`
 *   .my-custom .glass { border-color: red; }
 *   button { font-weight: bold; }
 * `}>
 *   <div className="my-custom">...</div>
 * </GlassStyle>
 * ```
 */
function GlassStyle({
  children,
  css,
  rawCSS,
  className,
  wrapperClassName,
  as = "div",
}: GlassStyleProps) {
  const scopeRef = React.useRef<string>(`glass-style-${++glassStyleCounter}`)

  // Build CSS for the style tag
  const styleContent = React.useMemo(() => {
    const parts: string[] = []
    const scopeClass = `.${scopeRef.current}`

    if (css) {
      const vars = Object.entries(css)
        .map(([prop, value]) => `  ${prop}: ${value};`)
        .join("\n")
      if (vars) {
        parts.push(`${scopeClass} {\n${vars}\n}`)
      }
    }

    if (rawCSS) {
      parts.push(rawCSS)
    }

    return parts.join("\n")
  }, [css, rawCSS])

  if (as === null) {
    return (
      <>
        {styleContent && (
          <style dangerouslySetInnerHTML={{ __html: styleContent }} />
        )}
        {children}
      </>
    )
  }

  const Wrapper = as as React.ElementType
  const finalClassName = [
    scopeRef.current,
    className,
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <>
      {styleContent && (
        <style dangerouslySetInnerHTML={{ __html: styleContent }} />
      )}
      <Wrapper className={finalClassName}>{children}</Wrapper>
    </>
  )
}

type GlassStyleProps = { children: React.ReactNode } & GlassStyleCSS

export {
  GlassProvider,
  useGlass,
  useGlassStyles,
  glassCn,
  GlassStyle,
  defaultGlassTheme,
}
