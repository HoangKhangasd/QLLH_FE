"use client"

import * as React from "react"
import {
  TrendingUp,
  TrendingDown,
  Award,
  BookOpen,
  Target,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

const courses = [
  {
    id: "1",
    name: "Lập trình C++ cơ bản",
    grades: [
      { name: "Bài tập 1", score: 8.5, maxScore: 10, date: "2024-03-10" },
      { name: "Bài tập 2", score: 9.0, maxScore: 10, date: "2024-03-15" },
      { name: "Kiểm tra giữa kỳ", score: 7.5, maxScore: 10, date: "2024-03-20" },
    ],
    average: 8.33,
    progress: 65,
  },
  {
    id: "2",
    name: "Cấu trúc dữ liệu & Giải thuật",
    grades: [
      { name: "Bài tập 1", score: 7.0, maxScore: 10, date: "2024-03-08" },
      { name: "Bài tập 2", score: 8.0, maxScore: 10, date: "2024-03-14" },
    ],
    average: 7.5,
    progress: 45,
  },
  {
    id: "3",
    name: "Lập trình Web nâng cao",
    grades: [
      { name: "Bài tập 1", score: 9.5, maxScore: 10, date: "2024-03-12" },
    ],
    average: 9.5,
    progress: 30,
  },
]

const overallStats = {
  totalCourses: 4,
  averageGPA: 8.2,
  completedAssignments: 12,
  totalAssignments: 16,
  ranking: 5,
  totalStudents: 135,
}

export default function StudentResultsPage() {
  const [selectedSemester, setSelectedSemester] = React.useState("2024-1")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Kết quả học tập</h1>
          <p className="text-muted-foreground">Xem điểm số và tiến độ học tập</p>
        </div>
        <Select value={selectedSemester} onValueChange={setSelectedSemester}>
          <SelectTrigger className="w-[200px] rounded-xl">
            <SelectValue placeholder="Chọn học kỳ" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2024-1">Học kỳ 1 - 2024</SelectItem>
            <SelectItem value="2023-2">Học kỳ 2 - 2023</SelectItem>
            <SelectItem value="2023-1">Học kỳ 1 - 2023</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-sm bg-gradient-to-br from-primary/10 to-primary/5">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Award className="size-7" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{overallStats.averageGPA}</p>
                <p className="text-sm text-muted-foreground">Điểm trung bình</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                <Target className="size-7" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">
                  {overallStats.completedAssignments}/{overallStats.totalAssignments}
                </p>
                <p className="text-sm text-muted-foreground">Bài tập hoàn thành</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                <BookOpen className="size-7" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{overallStats.totalCourses}</p>
                <p className="text-sm text-muted-foreground">Môn học</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                <TrendingUp className="size-7" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">
                  #{overallStats.ranking}
                </p>
                <p className="text-sm text-muted-foreground">
                  Xếp hạng / {overallStats.totalStudents}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grade Progress Chart */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Biểu đồ tiến bộ</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between gap-2 h-48">
            {[7.2, 7.8, 8.0, 7.5, 8.3, 8.5, 8.2, 8.8, 8.5, 9.0].map((score, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "w-full rounded-t-lg transition-all",
                    score >= 8.5
                      ? "bg-emerald-500"
                      : score >= 7.5
                      ? "bg-blue-500"
                      : "bg-amber-500"
                  )}
                  style={{ height: `${(score / 10) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground">T{index + 1}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t">
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-muted-foreground">Xuất sắc (8.5+)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-blue-500" />
              <span className="text-xs text-muted-foreground">Khá (7.5-8.4)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-amber-500" />
              <span className="text-xs text-muted-foreground">Trung bình (5-7.4)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Grades */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Điểm theo môn học</h2>

        {courses.map((course) => (
          <Card key={course.id} className="border-0 shadow-sm overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-semibold text-foreground">{course.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {course.grades.length} bài đã chấm
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{course.average.toFixed(1)}</p>
                  <p className="text-xs text-muted-foreground">Điểm TB</p>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Tiến độ khóa học</span>
                  <span className="font-medium text-foreground">{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>

              {/* Individual Grades */}
              <div className="space-y-2">
                {course.grades.map((grade, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-xl bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "size-2 rounded-full",
                          grade.score >= 8
                            ? "bg-emerald-500"
                            : grade.score >= 6.5
                            ? "bg-blue-500"
                            : grade.score >= 5
                            ? "bg-amber-500"
                            : "bg-red-500"
                        )}
                      />
                      <div>
                        <p className="text-sm font-medium text-foreground">{grade.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(grade.date).toLocaleDateString("vi-VN")}
                        </p>
                      </div>
                    </div>
                    <Badge
                      className={cn(
                        "rounded-lg font-semibold text-sm",
                        grade.score >= 8
                          ? "bg-emerald-100 text-emerald-700"
                          : grade.score >= 6.5
                          ? "bg-blue-100 text-blue-700"
                          : grade.score >= 5
                          ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                      )}
                    >
                      {grade.score}/{grade.maxScore}
                    </Badge>
                  </div>
                ))}
              </div>

              <Button
                variant="ghost"
                className="w-full mt-4 text-primary hover:text-primary gap-2"
              >
                Xem chi tiết
                <ChevronRight className="size-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
