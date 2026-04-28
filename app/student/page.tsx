"use client"

import { Target, BookOpen, Award, Clock, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CourseCard } from "@/components/course-card"
import { LearningProgress } from "@/components/learning-progress"
import { PlanningCalendar } from "@/components/planning-calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const myLearning = [
  {
    id: 1,
    title: "Lập trình Web nâng cao",
    description: "Tiết kiệm thời gian và nâng cao hiệu quả...",
    progress: 53,
    variant: "red" as const,
  },
  {
    id: 2,
    title: "Cấu trúc dữ liệu",
    description: "Học phát triển Web bằng cách xây dựng 25 websites...",
    progress: 75,
    variant: "blue" as const,
  },
  {
    id: 3,
    title: "Lập trình C++ cơ bản",
    description: "Làm theo các bước đơn giản...",
    progress: 14,
    variant: "yellow" as const,
  },
]

const upcomingTasks = [
  { id: 1, title: "Bài tập 3 - Lập trình Web", deadline: "2 ngày nữa", type: "assignment" },
  { id: 2, title: "Kiểm tra giữa kỳ - CTDL", deadline: "5 ngày nữa", type: "quiz" },
  { id: 3, title: "Bài tập 2 - C++ cơ bản", deadline: "1 tuần nữa", type: "assignment" },
]

const courses = [
  { id: "1", name: "Lập trình Web nâng cao", lessons: 12, status: "enrolled" as const, variant: "blue" as const },
  { id: "2", name: "Cấu trúc dữ liệu & Giải thuật", lessons: 7, status: "enrolled" as const, variant: "yellow" as const },
  { id: "3", name: "Machine Learning cơ bản", lessons: 17, status: "full" as const, variant: "pink" as const },
  { id: "4", name: "Lập trình C++ cơ bản", lessons: 21, status: "enrolled" as const, variant: "green" as const },
]

export default function StudentDashboard() {
  const today = new Date().toLocaleDateString("vi-VN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hoạt động học tập</h1>
          <p className="text-primary font-medium capitalize">{today}</p>
        </div>
        <Button className="gap-2 rounded-xl">
          <BookOpen className="size-4" />
          Khám phá khóa học
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Courses */}
        <div className="lg:col-span-2 space-y-6">
          {/* Courses Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Khóa học</h2>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="size-8">
                  <ChevronLeft className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" className="size-8">
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  id={course.id}
                  title={course.name}
                  description="Làm theo các bước đơn giản"
                  lessons={course.lessons}
                  status={course.status}
                  variant={course.variant}
                  href={`/student/classes/${course.id}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - My Learning & Planning */}
        <div className="space-y-6">
          {/* My Learning */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold">Tiến độ học tập</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {myLearning.map((item) => (
                <LearningProgress
                  key={item.id}
                  title={item.title}
                  description={item.description}
                  progress={item.progress}
                  variant={item.variant}
                  icon={
                    item.variant === "red" ? (
                      <Target className="size-5" />
                    ) : item.variant === "blue" ? (
                      <BookOpen className="size-5" />
                    ) : (
                      <Award className="size-5" />
                    )
                  }
                />
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Tasks */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold">Nhiệm vụ sắp tới</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                    <Clock className="size-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {task.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{task.deadline}</p>
                  </div>
                  <Badge
                    variant={task.type === "quiz" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {task.type === "quiz" ? "Kiểm tra" : "Bài tập"}
                  </Badge>
                </div>
              ))}

              <Button variant="ghost" className="w-full text-primary hover:text-primary">
                Xem tất cả nhiệm vụ
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Planning Calendar */}
      <PlanningCalendar />
    </div>
  )
}
