import * as React from "react"
import { motion } from "framer-motion"

import { cn } from "../../lib/utils"
import { fadeSlideUp } from "../../lib/motion"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <motion.textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 glass-input resize-y",
          className
        )}
        ref={ref}
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
        {...(props as any)}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
