"use client"

import { useMemo } from "react"
import ReactSelect, { type Props as ReactSelectProps } from "react-select"
import { cn } from "../../../lib/utils"

type Option = { label: string; value: string }

export interface GridMultiSelectProps
  extends Omit<ReactSelectProps<Option, true>, "isMulti" | "className"> {
  glass?: boolean
  className?: string
}

function glassSelectStyles() {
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
    multiValue: (base: any) => ({
      ...base,
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      borderRadius: "0.25rem",
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    multiValueLabel: (base: any) => ({
      ...base,
      color: "inherit",
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    multiValueRemove: (base: any) => ({
      ...base,
      color: "inherit",
      ":hover": {
        backgroundColor: "rgba(239, 68, 68, 0.3)",
        color: "white",
      },
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    singleValue: (base: any) => ({ ...base, color: "inherit" }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    input: (base: any) => ({ ...base, color: "inherit" }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    placeholder: (base: any) => ({ ...base, color: "rgba(255, 255, 255, 0.4)" }),
  }
}

function GridMultiSelect({
  glass = false,
  className,
  styles,
  ...props
}: GridMultiSelectProps) {
  const mergedStyles = useMemo(
    () =>
      glass ? { ...glassSelectStyles(), ...styles } : styles,
    [glass, styles],
  )

  return (
    <ReactSelect
      {...props}
      isMulti
      className={cn("text-sm", glass && "glass-select", className)}
      styles={mergedStyles}
    />
  )
}

export { GridMultiSelect }
