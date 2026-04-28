"use client"

import { Plus, BookOpen, Users, FileText, ClipboardCheck, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/stat-card"
import { CourseCard } from "@/components/course-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const recentSubmissions = [
  { id: 1, student: "Trần Minh Đức", assignment: "Bài tập 1 - Lập trình C++", time: "2 giờ trước", status: "pending" },
  { id: 2, student: "Lê Thị Hương", assignment: "Kiểm tra giữa kỳ", time: "3 giờ trước", status: "graded" },
  { id: 3, student: "Phạm Văn Long", assignment: "Bài tập 2 - Cấu trúc dữ liệu", time: "5 giờ trước", status: "pending" },
  { id: 4, student: "Nguyễn Thu Hà", assignment: "Bài tập 1 - Lập trình C++", time: "6 giờ trước", status: "late" },
]

const classes = [
  { id: "1", name: "Lập trình C++ cơ bản", lessons: 12, students: 35, variant: "blue" as const },
  { id: "2", name: "Cấu trúc dữ liệu & Giải thuật", lessons: 7, students: 28, variant: "yellow" as const },
  { id: "3", name: "Lập trình Web nâng cao", lessons: 17, students: 42, variant: "pink" as const },
  { id: "4", name: "Machine Learning cơ bản", lessons: 21, students: 30, variant: "green" as const },
]

export default function TeacherDashboard() {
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
          <h1 className="text-2xl font-bold text-foreground">Tổng quan</h1>
          <p className="text-primary font-medium capitalize">{today}</p>
        </div>
        <Button className="gap-2 rounded-xl">
          <Plus className="size-4" />
          Tạo bài tập mới
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Lớp đang dạy"
          value="4"
          change={12}
          icon={<BookOpen className="size-6 text-primary" />}
        />
        <StatCard
          title="Tổng sinh viên"
          value="135"
          change={8}
          icon={<Users className="size-6 text-primary" />}
        />
        <StatCard
          title="Bài tập đã giao"
          value="24"
          change={15}
          icon={<FileText className="size-6 text-primary" />}
        />
        <StatCard
          title="Bài cần chấm"
          value="18"
          icon={<ClipboardCheck className="size-6 text-amber-500" />}
          variant="warning"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Courses Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Lớp học của tôi</h2>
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
            {classes.map((cls) => (
              <CourseCard
                key={cls.id}
                id={cls.id}
                title={cls.name}
                description="Khóa học lập trình chuyên sâu"
                lessons={cls.lessons}
                students={cls.students}
                status="enrolled"
                variant={cls.variant}
                href={`/teacher/classes/${cls.id}`}
              />
            ))}
          </div>
        </div>

        {/* Recent Submissions */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold">Bài nộp gần đây</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors"
              >
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold">
                  {submission.student.split(" ").slice(-1)[0][0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {submission.student}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {submission.assignment}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {submission.time}
                  </p>
                </div>
                <Badge
                  variant={
                    submission.status === "graded"
                      ? "default"
                      : submission.status === "late"
                      ? "destructive"
                      : "secondary"
                  }
                  className="text-xs"
                >
                  {submission.status === "graded"
                    ? "Đã chấm"
                    : submission.status === "late"
                    ? "Trễ hạn"
                    : "Chờ chấm"}
                </Badge>
              </div>
            ))}

            <Button variant="ghost" className="w-full text-primary hover:text-primary">
              Xem tất cả
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
