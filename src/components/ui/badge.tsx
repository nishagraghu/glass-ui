import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { motion } from "framer-motion"

import { cn } from "../../lib/utils"
import { fadeSlideUp, hoverScale } from "../../lib/motion"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        glass:
          "border-white/30 bg-white/10 text-foreground backdrop-blur-md hover:bg-white/20 dark:border-white/20 dark:bg-black/20 dark:hover:bg-black/30",
        "glass-primary":
          "border-primary/30 bg-primary/20 text-primary backdrop-blur-md hover:bg-primary/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <motion.div
      className={cn(badgeVariants({ variant }), className)}
      variants={fadeSlideUp}
      initial="hidden"
      animate="visible"
      whileHover={hoverScale}
      {...(props as any)}
    />
  )
}

export { Badge, badgeVariants }
