import type { ComponentProps } from "react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"

// Soft status pills on the stock Badge, following its destructive variant.
// Wrapping instead of editing badge.tsx keeps `shadcn add badge` conflict-free.
const tones = {
  success: "bg-success/10 text-success dark:bg-success/20",
  warning: "bg-warning/10 text-warning dark:bg-warning/20",
  neutral: "bg-muted text-muted-foreground",
  error: "",
} as const

type StatusBadgeProps = Omit<ComponentProps<typeof Badge>, "variant"> & {
  status: keyof typeof tones
}

export function StatusBadge({ status, className, ...props }: StatusBadgeProps) {
  return (
    <Badge
      variant={status === "error" ? "destructive" : "secondary"}
      className={cn(tones[status], className)}
      {...props}
    />
  )
}
