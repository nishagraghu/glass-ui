import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

const dividerVariants = cva("shrink-0 bg-border", {
  variants: {
    orientation: {
      horizontal: "h-[1px] w-full",
      vertical: "h-full w-[1px]",
    },
    variant: {
      default: "bg-border",
      glass: "bg-white/20 dark:bg-white/10",
      primary: "bg-primary/30",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
    variant: "default",
  },
})

export interface DividerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dividerVariants> {
  text?: string
  textPosition?: "left" | "center" | "right"
}

const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  (
    { className, orientation, variant, text, textPosition = "center", ...props },
    ref
  ) => {
    if (text && orientation !== "vertical") {
      return (
        <div
          ref={ref}
          className={cn(
            "flex items-center w-full",
            textPosition === "left" && "[&>span]:pr-4",
            textPosition === "right" && "[&>span]:pl-4",
            textPosition === "center" && "[&>span]:px-4",
            className
          )}
          {...props}
        >
          <div className={cn("flex-1", dividerVariants({ orientation, variant }))} />
          <span className="text-sm text-muted-foreground whitespace-nowrap">{text}</span>
          <div className={cn("flex-1", dividerVariants({ orientation, variant }))} />
        </div>
      )
    }

    return (
      <div
        ref={ref}
        className={cn(dividerVariants({ orientation, variant }), className)}
        {...props}
      />
    )
  }
)
Divider.displayName = "Divider"

export { Divider, dividerVariants }
