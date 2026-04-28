"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  change?: number
  icon?: React.ReactNode
  variant?: "default" | "primary" | "success" | "warning"
}

const variantStyles = {
  default: "bg-card border",
  primary: "bg-primary text-primary-foreground",
  success: "bg-emerald-500 text-white",
  warning: "bg-amber-500 text-white",
}

export function StatCard({
  title,
  value,
  change,
  icon,
  variant = "default",
}: StatCardProps) {
  const isPositive = change && change > 0
  const isPrimary = variant !== "default"

  return (
    <div
      className={cn(
        "rounded-2xl p-5 shadow-sm transition-transform hover:scale-[1.02]",
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p
            className={cn(
              "text-sm font-medium",
              isPrimary ? "text-white/80" : "text-muted-foreground"
            )}
          >
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold">{value}</p>
          {change !== undefined && (
            <div className="mt-2 flex items-center gap-1 text-sm">
              {isPositive ? (
                <TrendingUp className="size-4" />
              ) : (
                <TrendingDown className="size-4" />
              )}
              <span
                className={cn(
                  isPrimary
                    ? "text-white/80"
                    : isPositive
                    ? "text-emerald-500"
                    : "text-red-500"
                )}
              >
                {isPositive ? "+" : ""}
                {change}%
              </span>
              <span className={isPrimary ? "text-white/60" : "text-muted-foreground"}>
                vs last month
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-xl",
              isPrimary ? "bg-white/20" : "bg-muted"
            )}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}
