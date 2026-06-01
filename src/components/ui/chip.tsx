import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "../../lib/utils"
import { fadeSlideUp, hoverScale } from "../../lib/motion"

const chipVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground hover:bg-accent",
        glass:
          "border-white/30 bg-white/10 text-foreground backdrop-blur-md hover:bg-white/20 dark:border-white/20 dark:bg-black/20 dark:hover:bg-black/30",
        "glass-primary":
          "border-primary/30 bg-primary/20 text-primary backdrop-blur-md hover:bg-primary/30",
        "glass-accent":
          "border-accent/30 bg-accent/20 text-accent-foreground backdrop-blur-md hover:bg-accent/30",
      },
      size: {
        default: "h-8 px-3 text-sm",
        sm: "h-6 px-2 text-xs",
        lg: "h-10 px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chipVariants> {
  onDelete?: () => void
  icon?: React.ReactNode
  avatar?: React.ReactNode
}

function Chip({
  className,
  variant,
  size,
  onDelete,
  icon,
  avatar,
  children,
  ...props
}: ChipProps) {
  return (
    <motion.div
      className={cn(chipVariants({ variant, size }), className)}
      variants={fadeSlideUp}
      initial="hidden"
      animate="visible"
      whileHover={hoverScale}
      {...(props as any)}
    >
      {avatar && <span className="flex-shrink-0">{avatar}</span>}
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span className="truncate">{children}</span>
      {onDelete && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="ml-0.5 flex-shrink-0 rounded-full p-0.5 hover:bg-black/10 dark:hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </motion.div>
  )
}

export { Chip, chipVariants }
