import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { motion } from "framer-motion"

import { cn } from "../../lib/utils"
import { slideFromSide } from "../../lib/motion"

const Popover = PopoverPrimitive.Root
const PopoverTrigger = PopoverPrimitive.Trigger

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, children, ...props }, ref) => {
  const side = (props.side || "bottom") as keyof typeof slideFromSide
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content asChild ref={ref} align={align} sideOffset={sideOffset}>
        <motion.div
          className={cn(
            "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none glass-panel",
            className
          )}
          variants={slideFromSide[side] || slideFromSide.bottom}
          initial="hidden"
          animate="visible"
        >
          {children}
        </motion.div>
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
})
PopoverContent.displayName = PopoverPrimitive.Content.displayName

export { Popover, PopoverTrigger, PopoverContent }
