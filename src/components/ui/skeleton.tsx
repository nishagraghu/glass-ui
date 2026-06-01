import { cva, type VariantProps } from "class-variance-authority"
import { motion } from "framer-motion"
import { cn } from "../../lib/utils"
import { pulse } from "../../lib/motion"

const skeletonVariants = cva("rounded-md", {
  variants: {
    variant: {
      default: "bg-muted",
      glass:
        "backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10",
      light:
        "backdrop-blur-sm bg-white/5 dark:bg-black/10",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {
  glass?: boolean
}

function Skeleton({
  className,
  variant,
  glass,
  ...props
}: SkeletonProps) {
  const resolvedVariant = glass ? "glass" : variant
  return (
    <motion.div
      className={cn(skeletonVariants({ variant: resolvedVariant }), className)}
      variants={pulse}
      animate="animate"
      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      {...(props as any)}
    />
  )
}

export { Skeleton, skeletonVariants }
