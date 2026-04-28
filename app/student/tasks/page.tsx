"use client"

import * as React from "react"
import Link from "next/link"
import {
  Search,
  Filter,
  FileText,
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

const tasks = [
  {
    id: "1",
    title: "Bài tập 3 - Lập trình Web nâng cao",
    description: "Xây dựng trang web portfolio cá nhân sử dụng HTML, CSS, JavaScript",
    class: "Lập trình Web nâng cao",
    type: "essay",
    deadline: "2024-03-28",
    status: "pending",
    score: null,
  },
  {
    id: "2",
    title: "Kiểm tra giữa kỳ - CTDL",
    description: "Kiểm tra kiến thức về Stack, Queue, Linked List",
    class: "Cấu trúc dữ liệu & Giải thuật",
    type: "quiz",
    deadline: "2024-03-25",
    status: "pending",
    score: null,
  },
  {
    id: "3",
    title: "Bài tập 1 - Lập trình C++",
    description: "Viết chương trình tính tổng, hiệu, tích, thương của hai số nguyên",
    class: "Lập trình C++ cơ bản",
    type: "essay",
    deadline: "2024-03-20",
    status: "submitted",
    score: 8.5,
  },
  {
    id: "4",
    title: "Bài tập 2 - Machine Learning",
    description: "Xây dựng mô hình hồi quy tuyến tính đơn giản",
    class: "Machine Learning cơ bản",
    type: "file",
    deadline: "2024-03-18",
    status: "late",
    score: 7.0,
  },
  {
    id: "5",
    title: "Bài tập 1 - Web Development",
    description: "Tạo giao diện người dùng với Flexbox và Grid",
    class: "Lập trình Web nâng cao",
    type: "essay",
    deadline: "2024-03-15",
    status: "graded",
    score: 9.0,
  },
]

const typeLabels: Record<string, string> = {
  essay: "Tự luận",
  quiz: "Trắc nghiệm",
  file: "Nộp file",
}

const statusLabels: Record<string, string> = {
  pending: "Chưa nộp",
  submitted: "Đã nộp",
  late: "Nộp muộn",
  graded: "Đã chấm điểm",
}

const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  submitted: "bg-blue-100 text-blue-700",
  late: "bg-red-100 text-red-700",
  graded: "bg-emerald-100 text-emerald-700",
}

const statusIcons: Record<string, React.ReactNode> = {
  pending: <Clock className="size-4" />,
  submitted: <CheckCircle2 className="size-4" />,
  late: <AlertCircle className="size-4" />,
  graded: <CheckCircle2 className="size-4" />,
}

export default function StudentTasksPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [filterClass, setFilterClass] = React.useState("all")

  const getDaysRemaining = (deadline: string) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Nhiệm vụ học tập</h1>
        <p className="text-muted-foreground">Danh sách bài tập và bài kiểm tra cần hoàn thành</p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-0 shadow-sm bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Clock className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-700">2</p>
                <p className="text-xs text-amber-600">Chưa hoàn thành</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <CheckCircle2 className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-700">1</p>
                <p className="text-xs text-blue-600">Đã nộp</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-emerald-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-700">2</p>
                <p className="text-xs text-emerald-600">Đã chấm điểm</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <FileText className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">8.2</p>
                <p className="text-xs text-primary/80">Điểm trung bình</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm bài tập..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-xl"
          />
        </div>
        <div className="flex items-center gap-3">
          <Select value={filterClass} onValueChange={setFilterClass}>
            <SelectTrigger className="w-[200px] rounded-xl">
              <Filter className="mr-2 size-4" />
              <SelectValue placeholder="Lọc theo lớp" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả lớp</SelectItem>
              <SelectItem value="cpp">Lập trình C++ cơ bản</SelectItem>
              <SelectItem value="ctdl">Cấu trúc dữ liệu</SelectItem>
              <SelectItem value="web">Lập trình Web</SelectItem>
              <SelectItem value="ml">Machine Learning</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="bg-muted/50 p-1 rounded-xl">
          <TabsTrigger value="all" className="rounded-lg">
            Tất cả
          </TabsTrigger>
          <TabsTrigger value="pending" className="rounded-lg">
            Chưa nộp
          </TabsTrigger>
          <TabsTrigger value="submitted" className="rounded-lg">
            Đã nộp
          </TabsTrigger>
          <TabsTrigger value="graded" className="rounded-lg">
            Đã chấm
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {tasks.map((task) => {
            const daysRemaining = getDaysRemaining(task.deadline)
            const isUrgent = daysRemaining <= 2 && daysRemaining > 0 && task.status === "pending"
            const isOverdue = daysRemaining < 0 && task.status === "pending"

            return (
              <Card
                key={task.id}
                className={cn(
                  "border-0 shadow-sm overflow-hidden transition-all hover:shadow-md",
                  isUrgent && "ring-2 ring-amber-400",
                  isOverdue && "ring-2 ring-red-400"
                )}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex size-12 shrink-0 items-center justify-center rounded-xl",
                        task.type === "quiz"
                          ? "bg-amber-100 text-amber-600"
                          : task.type === "file"
                          ? "bg-emerald-100 text-emerald-600"
                          : "bg-blue-100 text-blue-600"
                      )}
                    >
                      {task.type === "quiz" ? (
                        <ClipboardList className="size-6" />
                      ) : (
                        <FileText className="size-6" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            href={`/student/tasks/${task.id}`}
                            className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
                          >
                            {task.title}
                          </Link>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                            {task.description}
                          </p>
                        </div>

                        {task.score !== null && (
                          <div className="text-right shrink-0">
                            <p className="text-2xl font-bold text-primary">{task.score}</p>
                            <p className="text-xs text-muted-foreground">/10</p>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 mt-3">
                        <Badge variant="secondary" className="rounded-lg">
                          {task.class}
                        </Badge>
                        <Badge variant="outline" className="rounded-lg">
                          {typeLabels[task.type]}
                        </Badge>
                        <Badge className={cn("rounded-lg gap-1", statusColors[task.status])}>
                          {statusIcons[task.status]}
                          {statusLabels[task.status]}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <Calendar className="size-4" />
                          <span>
                            Hạn nộp: {new Date(task.deadline).toLocaleDateString("vi-VN")}
                          </span>
                          {isUrgent && (
                            <Badge variant="outline" className="ml-2 text-amber-600 border-amber-300">
                              Còn {daysRemaining} ngày
                            </Badge>
                          )}
                          {isOverdue && (
                            <Badge variant="destructive" className="ml-2">
                              Quá hạn
                            </Badge>
                          )}
                        </div>

                        {task.status === "pending" && (
                          <Button asChild className="rounded-xl">
                            <Link href={`/student/tasks/${task.id}/submit`}>
                              {task.type === "quiz" ? "Làm bài" : "Nộp bài"}
                            </Link>
                          </Button>
                        )}

                        {task.status === "graded" && (
                          <Button variant="outline" asChild className="rounded-xl">
                            <Link href={`/student/tasks/${task.id}`}>Xem kết quả</Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>

        <TabsContent value="pending">
          <div className="text-center py-8 text-muted-foreground">
            Đang hiển thị bài tập chưa nộp...
          </div>
        </TabsContent>

        <TabsContent value="submitted">
          <div className="text-center py-8 text-muted-foreground">
            Đang hiển thị bài tập đã nộp...
          </div>
        </TabsContent>

        <TabsContent value="graded">
          <div className="text-center py-8 text-muted-foreground">
            Đang hiển thị bài tập đã chấm...
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
