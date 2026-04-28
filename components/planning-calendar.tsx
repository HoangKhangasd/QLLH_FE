"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type ViewMode = "week" | "month" | "year"

interface Task {
  id: string
  title: string
  day: number
  startHour: number
  duration: number
  color: "blue" | "green" | "yellow" | "pink"
}

const colorStyles = {
  blue: "bg-blue-100 border-l-blue-500",
  green: "bg-emerald-100 border-l-emerald-500",
  yellow: "bg-amber-100 border-l-amber-500",
  pink: "bg-pink-100 border-l-pink-500",
}

const days = ["M", "T", "W", "Th", "Fr", "Sa"]
const hours = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00"]

interface PlanningCalendarProps {
  tasks?: Task[]
}

const defaultTasks: Task[] = [
  { id: "1", title: "", day: 2, startHour: 7, duration: 3, color: "pink" },
  { id: "2", title: "Don't forget to call John...", day: 4, startHour: 8, duration: 2, color: "yellow" },
  { id: "3", title: "", day: 3, startHour: 9, duration: 2, color: "green" },
]

export function PlanningCalendar({ tasks = defaultTasks }: PlanningCalendarProps) {
  const [viewMode, setViewMode] = React.useState<ViewMode>("week")

  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Planning</h3>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="size-8">
            <ChevronLeft className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" className="size-8">
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      {/* View mode tabs */}
      <div className="flex gap-6 border-b mb-4">
        {(["week", "month", "year"] as ViewMode[]).map((mode) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            className={cn(
              "pb-2 text-sm font-medium capitalize transition-colors relative",
              viewMode === mode
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {mode === "week" ? "This week" : mode === "month" ? "This Month" : "This Year"}
            {viewMode === mode && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[400px]">
          {/* Days header */}
          <div className="grid grid-cols-7 gap-px mb-2">
            <div className="w-12" />
            {days.map((day) => (
              <div
                key={day}
                className="text-center text-sm font-medium text-muted-foreground py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Time slots */}
          <div className="relative">
            {hours.map((hour, hourIndex) => (
              <div key={hour} className="grid grid-cols-7 gap-px h-12 relative">
                <div className="w-12 text-xs text-muted-foreground pr-2 text-right -mt-2">
                  {hour}
                </div>
                {days.map((_, dayIndex) => (
                  <div
                    key={dayIndex}
                    className="border-t border-muted h-full relative"
                  />
                ))}
              </div>
            ))}

            {/* Tasks overlay */}
            {tasks.map((task) => {
              const top = (task.startHour - 7) * 48 // 48px per hour
              const height = task.duration * 48
              const left = `calc(${(task.day / 7) * 100}% + 48px)`

              return (
                <div
                  key={task.id}
                  className={cn(
                    "absolute rounded-lg border-l-4 p-2 text-xs w-[calc(14%-4px)]",
                    colorStyles[task.color]
                  )}
                  style={{
                    top: `${top}px`,
                    left,
                    height: `${height}px`,
                  }}
                >
                  {task.title && (
                    <p className="text-foreground font-medium truncate">{task.title}</p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
