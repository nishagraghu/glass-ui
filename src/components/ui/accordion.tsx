import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { cva, type VariantProps } from "class-variance-authority"
import { ChevronDown } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "../../lib/utils"
import { accordionContent } from "../../lib/motion"

const accordionItemVariants = cva("border-b", {
  variants: {
    variant: {
      default: "",
      glass: "border-white/10 dark:border-white/5",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

interface AccordionItemProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>,
    VariantProps<typeof accordionItemVariants> {
  glass?: boolean
}

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  AccordionItemProps
>(({ className, variant, glass, ...props }, ref) => {
  const resolvedVariant = glass ? "glass" : variant
  return (
    <AccordionPrimitive.Item
      ref={ref}
      className={cn(accordionItemVariants({ variant: resolvedVariant }), className)}
      {...props}
    />
  )
})
AccordionItem.displayName = "AccordionItem"

interface AccordionTriggerProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
  glass?: boolean
}

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(({ className, children, glass, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        glass && "hover:bg-white/5 dark:hover:bg-white/5 px-3 rounded-md",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content asChild ref={ref} {...props}>
    <motion.div
      className="overflow-hidden text-sm"
      variants={accordionContent}
      initial="closed"
      animate="open"
      exit="closed"
    >
      <div className={cn("pb-4 pt-0", className)}>{children}</div>
    </motion.div>
  </AccordionPrimitive.Content>
))

AccordionContent.displayName = AccordionPrimitive.Content.displayName

const AccordionRoot = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root> & { glass?: boolean }
>(({ className, children, glass, ...props }, ref) => {
  if (glass) {
    return (
      <div className={cn("rounded-xl border border-white/20 dark:border-white/10 backdrop-blur-md bg-white/10 dark:bg-black/20", className)}>
        <AccordionPrimitive.Root ref={ref} {...props}>
          {children}
        </AccordionPrimitive.Root>
      </div>
    )
  }
  return (
    <AccordionPrimitive.Root ref={ref} className={className} {...props}>
      {children}
    </AccordionPrimitive.Root>
  )
})
AccordionRoot.displayName = "Accordion"

export { AccordionRoot as Accordion, AccordionItem, AccordionTrigger, AccordionContent, accordionItemVariants }
