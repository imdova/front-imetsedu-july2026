import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * "Nothing here yet" panel for lists, tables and tabs. Replaces the seven
 * separate local `Empty` / `EmptyState` helpers. Pass an `action` (a Button)
 * whenever the user can do something about it.
 */
function EmptyState({
  className,
  icon,
  title,
  description,
  action,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/70 bg-gradient-to-b from-muted/30 to-transparent px-6 py-14 text-center",
        className
      )}
      {...props}
    >
      {icon ? (
        <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary [&_svg]:size-7">
          {icon}
        </span>
      ) : null}
      <p className="font-medium text-foreground">{title}</p>
      {description ? (
        <p className="mx-auto max-w-md text-sm text-muted-foreground">{description}</p>
      ) : null}
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  )
}

export { EmptyState }
