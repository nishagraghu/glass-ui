"use client"

import { useMemo } from "react"
import AsyncReactSelect from "react-select/async"
import { cn } from "../../../lib/utils"

type Option = { label: string; value: string }

export interface GridAsyncSelectProps {
  glass?: boolean
  className?: string
  /** react-select async props — all passed through */
  loadOptions: (inputValue: string) => Promise<Option[]>
  value?: Option | null
  onChange?: (option: Option | null) => void
  placeholder?: string
  isClearable?: boolean
  isDisabled?: boolean
  cacheOptions?: boolean
  defaultOptions?: boolean | Option[]
  noOptionsMessage?: (obj: { inputValue: string }) => string | null
  loadingMessage?: (obj: { inputValue: string }) => string | null
  styles?: object
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}

function glassAsyncStyles() {
  return {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control: (base: any) => ({
      ...base,
      backgroundColor: "rgba(255, 255, 255, 0.05)",
      backdropFilter: "blur(8px)",
      borderColor: "rgba(255, 255, 255, 0.1)",
      boxShadow: "none",
      "&:hover": {
        borderColor: "rgba(255, 255, 255, 0.25)",
      },
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    menu: (base: any) => ({
      ...base,
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      backdropFilter: "blur(16px)",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      borderRadius: "0.5rem",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    option: (base: any, state: { isSelected: boolean; isFocused: boolean }) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "rgba(99, 102, 241, 0.15)"
        : state.isFocused
          ? "rgba(255, 255, 255, 0.08)"
          : "transparent",
      color: "inherit",
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    singleValue: (base: any) => ({ ...base, color: "inherit" }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    input: (base: any) => ({ ...base, color: "inherit" }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    placeholder: (base: any) => ({ ...base, color: "rgba(255, 255, 255, 0.4)" }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    loadingMessage: (base: any) => ({ ...base, color: "inherit" }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    noOptionsMessage: (base: any) => ({ ...base, color: "inherit" }),
  }
}

function GridAsyncSelect({
  glass = false,
  className,
  styles,
  ...props
}: GridAsyncSelectProps) {
  const mergedStyles = useMemo(
    () =>
      glass ? { ...glassAsyncStyles(), ...styles } : styles,
    [glass, styles],
  )

  return (
    <AsyncReactSelect
      {...props}
      className={cn("text-sm", glass && "glass-select", className)}
      styles={mergedStyles}
    />
  )
}

export { GridAsyncSelect }
