import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * The one loading indicator. Replaces the hand-written
 * `<Loader2 className="size-4 animate-spin" />` repeated across ~140 files.
 * `label` is announced to screen readers. Pass `label={null}` when visible text
 * next to it already says what is loading (e.g. inside a "Saving…" button), so
 * it is not announced twice.
 */
function Spinner({
  className,
  label = "Loading",
  ...props
}: React.ComponentProps<"svg"> & { label?: string | null }) {
  return (
    <Loader2Icon
      {...(label === null ? { "aria-hidden": true } : { role: "status", "aria-label": label })}
      data-slot="spinner"
      className={cn("size-4 animate-spin motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { Spinner }
