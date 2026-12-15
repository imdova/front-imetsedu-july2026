import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * The one loading indicator. Replaces the hand-written
 * `<Loader2 className="size-4 animate-spin" />` repeated across ~140 files.
 * `label` is announced to screen readers; omit it only when a nearby visible
 * text already says what is loading.
 */
function Spinner({
  className,
  label = "Loading",
  ...props
}: React.ComponentProps<"svg"> & { label?: string }) {
  return (
    <Loader2Icon
      role="status"
      aria-label={label}
      data-slot="spinner"
      className={cn("size-4 animate-spin motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { Spinner }
