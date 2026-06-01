import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "../../lib/utils"
import { fadeInOut, scaleInOut, slideFromPosition } from "../../lib/motion"

const Modal = DialogPrimitive.Root
const ModalTrigger = DialogPrimitive.Trigger
const ModalPortal = DialogPrimitive.Portal
const ModalClose = DialogPrimitive.Close

interface ModalOverlayProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay> {
  blur?: "none" | "sm" | "md" | "lg"
}

const ModalOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  ModalOverlayProps
>(({ className, blur = "sm", ...props }, ref) => {
  const blurMap = {
    none: "",
    sm: "backdrop-blur-sm",
    md: "backdrop-blur-md",
    lg: "backdrop-blur-xl",
  }
  return (
    <DialogPrimitive.Overlay asChild ref={ref} {...props}>
      <motion.div
        className={cn(
          "fixed inset-0 z-50 bg-black/60",
          blurMap[blur],
          className
        )}
        variants={fadeInOut}
        initial="hidden"
        animate="visible"
      />
    </DialogPrimitive.Overlay>
  )
})
ModalOverlay.displayName = "ModalOverlay"

const modalContentVariants = cva(
  "z-50 grid gap-4 border shadow-lg sm:rounded-lg",
  {
    variants: {
      size: {
        sm: "w-full max-w-sm",
        md: "w-full max-w-md",
        lg: "w-full max-w-lg",
        xl: "w-full max-w-xl",
        "2xl": "w-full max-w-2xl",
        "3xl": "w-full max-w-3xl",
        "4xl": "w-full max-w-4xl",
        full: "w-[calc(100vw-2rem)] h-[calc(100vh-2rem)] max-w-none",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

const positionClasses: Record<string, string> = {
  center: "fixed inset-0 z-50 flex items-center justify-center",
  top: "fixed inset-x-0 top-4 z-50 flex justify-center",
  bottom: "fixed inset-x-0 bottom-4 z-50 flex justify-center",
  left: "fixed inset-y-0 left-4 z-50 flex items-center",
  right: "fixed inset-y-0 right-4 z-50 flex items-center",
}

const positionVariants = {
  center: scaleInOut,
  top: slideFromPosition.top,
  bottom: slideFromPosition.bottom,
  left: slideFromPosition.left,
  right: slideFromPosition.right,
}

interface ModalContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    VariantProps<typeof modalContentVariants> {
  position?: "center" | "top" | "bottom" | "left" | "right"
  hideClose?: boolean
  glass?: boolean
}

const ModalContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  ModalContentProps
>(
  (
    { className, children, size, position = "center", hideClose = false, glass = true, ...props },
    ref
  ) => {
    const variants = positionVariants[position ?? "center"]
    const wrapperClass = positionClasses[position ?? "center"]
    const { "data-testid": _, ...radixProps } = props as any
    return (
      <ModalPortal>
        <ModalOverlay />
        <DialogPrimitive.Content asChild ref={ref} {...radixProps}>
          <div className={wrapperClass}>
            <motion.div
              className={cn(
                modalContentVariants({ size }),
                "bg-background text-foreground",
                glass !== false && "glass-panel",
                "p-6",
                className
              )}
              data-testid={(props as any)["data-testid"]}
              variants={variants}
              initial="hidden"
              animate="visible"
            >
              {children}
              {!hideClose && (
                <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                  <X className="h-4 w-4" />
                  <span className="sr-only">Close</span>
                </DialogPrimitive.Close>
              )}
            </motion.div>
          </div>
        </DialogPrimitive.Content>
      </ModalPortal>
    )
  }
)
ModalContent.displayName = "ModalContent"

const ModalHeader = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex flex-col space-y-1.5 border-b border-border/40 pb-4", className)}
    {...props}
  >
    {children}
  </div>
)
ModalHeader.displayName = "ModalHeader"

const ModalTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
))
ModalTitle.displayName = "ModalTitle"

const ModalDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
ModalDescription.displayName = "ModalDescription"

const ModalBody = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("py-2", className)} {...props}>
    {children}
  </div>
)
ModalBody.displayName = "ModalBody"

const ModalFooter = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 border-t border-border/40 pt-4",
      className
    )}
    {...props}
  >
    {children}
  </div>
)
ModalFooter.displayName = "ModalFooter"

export {
  Modal,
  ModalTrigger,
  ModalPortal,
  ModalClose,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
  modalContentVariants,
}
