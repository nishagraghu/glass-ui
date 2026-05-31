"use client"

import { useMemo } from "react"
import ReactSelect, { type Props as ReactSelectProps } from "react-select"
import { cn } from "../../../lib/utils"

type Option = { label: string; value: string }

export interface GridSelectProps
  extends Omit<ReactSelectProps<Option, false>, "isMulti" | "className"> {
  glass?: boolean
  className?: string
}

function GridSelect({ glass = false, className, styles, ...props }: GridSelectProps) {
  const glassStyles = useMemo(
    () =>
      glass
        ? {
            control: (base: Record<string, unknown>) => ({
              ...base,
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(8px)",
              borderColor: "rgba(255, 255, 255, 0.1)",
              boxShadow: "none",
              "&:hover": {
                borderColor: "rgba(255, 255, 255, 0.25)",
              },
            }),
            menu: (base: Record<string, unknown>) => ({
              ...base,
              backgroundColor: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "0.5rem",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
            }),
            option: (
              base: Record<string, unknown>,
              state: { isSelected: boolean; isFocused: boolean },
            ) => ({
              ...base,
              backgroundColor: state.isSelected
                ? "rgba(99, 102, 241, 0.15)"
                : state.isFocused
                  ? "rgba(255, 255, 255, 0.08)"
                  : "transparent",
              color: "inherit",
            }),
            singleValue: (base: Record<string, unknown>) => ({
              ...base,
              color: "inherit",
            }),
            input: (base: Record<string, unknown>) => ({
              ...base,
              color: "inherit",
            }),
            placeholder: (base: Record<string, unknown>) => ({
              ...base,
              color: "rgba(255, 255, 255, 0.4)",
            }),
          }
        : undefined,
    [glass],
  )

  const mergedStyles = useMemo(
    () => (glass ? { ...glassStyles, ...styles } : styles),
    [glass, glassStyles, styles],
  )

  return (
    <ReactSelect
      {...props}
      className={cn("text-sm", glass && "glass-select", className)}
      styles={mergedStyles}
    />
  )
}

export { GridSelect }
