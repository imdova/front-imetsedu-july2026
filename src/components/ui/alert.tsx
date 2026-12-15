import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleCheckIcon, InfoIcon, OctagonXIcon, TriangleAlertIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative flex w-full items-start gap-3 rounded-xl border p-4 text-sm [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        info: "border-info/30 bg-info/[0.07] [&_svg]:text-info",
        success: "border-success/30 bg-success/[0.07] [&_svg]:text-success",
        warning: "border-warning/40 bg-warning/[0.1] [&_svg]:text-[color-mix(in_oklch,var(--warning)_60%,var(--foreground))]",
        destructive: "border-destructive/30 bg-destructive/[0.06] [&_svg]:text-destructive",
      },
    },
    defaultVariants: { variant: "info" },
  }
)

const ICONS = {
  info: InfoIcon,
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
  destructive: OctagonXIcon,
} as const

/**
 * Inline message box (form errors, notices, success confirmations). Replaces the
 * ~120 hand-built `border-destructive/30 bg-destructive/5` and `border-amber-*`
 * boxes. Errors use role="alert" (announced immediately); the rest use "status".
 */
function Alert({
  className,
  variant = "info",
  icon,
  title,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> &
  VariantProps<typeof alertVariants> & {
    /** Pass `false` to hide the icon, or a node to replace it. */
    icon?: React.ReactNode | false
    title?: React.ReactNode
  }) {
  const Icon = ICONS[variant ?? "info"]
  return (
    <div
      role={variant === "destructive" ? "alert" : "status"}
      data-slot="alert"
      data-variant={variant}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      {icon === false ? null : (icon ?? <Icon aria-hidden="true" />)}
      <div className="min-w-0 flex-1 space-y-1">
        {title ? <p className="font-semibold text-foreground">{title}</p> : null}
        {children ? <div className="text-foreground/80">{children}</div> : null}
      </div>
    </div>
  )
}

export { Alert, alertVariants }
