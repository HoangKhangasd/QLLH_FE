"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface LearningProgressProps {
  title: string
  description: string
  progress: number
  icon?: React.ReactNode
  variant?: "red" | "blue" | "yellow"
}

const variantStyles = {
  red: {
    bg: "bg-red-50",
    icon: "bg-red-100 text-red-500",
    progress: "text-red-500",
  },
  blue: {
    bg: "bg-blue-50",
    icon: "bg-blue-100 text-blue-500",
    progress: "text-blue-500",
  },
  yellow: {
    bg: "bg-amber-50",
    icon: "bg-amber-100 text-amber-500",
    progress: "text-amber-500",
  },
}

export function LearningProgress({
  title,
  description,
  progress,
  icon,
  variant = "red",
}: LearningProgressProps) {
  const styles = variantStyles[variant]

  return (
    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 transition-colors">
      <div
        className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded-xl",
          styles.icon
        )}
      >
        {icon}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-foreground truncate">{title}</h4>
        <p className="text-xs text-muted-foreground truncate mt-0.5">{description}</p>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative size-12">
          <svg className="size-12 -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              className="stroke-muted"
              strokeWidth="2"
            />
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              className={cn("stroke-current", styles.progress)}
              strokeWidth="2"
              strokeDasharray={`${progress} 100`}
              strokeLinecap="round"
            />
          </svg>
          <span
            className={cn(
              "absolute inset-0 flex items-center justify-center text-xs font-semibold",
              styles.progress
            )}
          >
            {progress}%
          </span>
        </div>
      </div>
    </div>
  )
}
