"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Users, BookOpen, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface CourseCardProps {
  id: string
  title: string
  description: string
  lessons: number
  students?: number
  status?: "enrolled" | "full" | "open"
  variant?: "blue" | "yellow" | "pink" | "green"
  href?: string
}

const variantStyles = {
  blue: "bg-gradient-to-br from-blue-500 to-blue-600",
  yellow: "bg-gradient-to-br from-amber-400 to-amber-500",
  pink: "bg-gradient-to-br from-pink-400 to-pink-500",
  green: "bg-gradient-to-br from-emerald-400 to-emerald-500",
}

const statusLabels = {
  enrolled: "Enrolled",
  full: "Full",
  open: "Enroll",
}

const statusStyles = {
  enrolled: "bg-white/20 text-white",
  full: "bg-white/20 text-white",
  open: "bg-white text-foreground hover:bg-white/90",
}

export function CourseCard({
  id,
  title,
  description,
  lessons,
  students,
  status = "open",
  variant = "blue",
  href,
}: CourseCardProps) {
  const CardWrapper = href ? Link : "div"
  const cardProps = href ? { href } : {}

  return (
    <CardWrapper
      {...(cardProps as React.ComponentProps<typeof Link>)}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 text-white min-h-[180px] transition-transform hover:scale-[1.02]",
        variantStyles[variant]
      )}
    >
      {/* Decorative elements */}
      <div className="absolute -right-8 -top-8 size-24 rounded-full bg-white/10" />
      <div className="absolute -right-4 top-12 size-16 rounded-full bg-white/10" />
      
      {/* Icon */}
      <div className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-xl bg-white/20">
        <BookOpen className="size-5" />
      </div>

      <div className="relative z-10">
        <h3 className="text-lg font-semibold leading-tight pr-12">{title}</h3>
        <p className="mt-2 text-sm text-white/80 line-clamp-2">{description}</p>
      </div>

      <div className="relative z-10 mt-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-sm">
            <Clock className="size-4" />
            <span>{lessons}</span>
          </div>
          {students !== undefined && (
            <div className="flex items-center gap-1.5 text-sm">
              <Users className="size-4" />
              <span>{students}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium",
              statusStyles[status]
            )}
          >
            {statusLabels[status]}
          </span>
          {status === "open" && (
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          )}
        </div>
      </div>
    </CardWrapper>
  )
}
