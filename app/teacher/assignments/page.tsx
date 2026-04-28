"use client"

import * as React from "react"
import Link from "next/link"
import {
  Plus,
  Search,
  Filter,
  FileText,
  ClipboardList,
  MoreHorizontal,
  Calendar,
  Users,
  Clock,
  Edit,
  Trash2,
  Eye,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

const assignments = [
  {
    id: "1",
    title: "Bài tập 1 - Lập trình C++ cơ bản",
    description: "Viết chương trình tính tổng, hiệu, tích, thương của hai số nguyên",
    class: "Lập trình C++ cơ bản",
    type: "essay",
    deadline: "2024-03-25",
    submissions: 28,
    totalStudents: 35,
    status: "active",
  },
  {
    id: "2",
    title: "Kiểm tra giữa kỳ - CTDL",
    description: "Kiểm tra kiến thức về Stack, Queue, Linked List",
    class: "Cấu trúc dữ liệu & Giải thuật",
    type: "quiz",
    deadline: "2024-03-20",
    submissions: 28,
    totalStudents: 28,
    status: "completed",
  },
  {
    id: "3",
    title: "Bài tập 2 - Web Development",
    description: "Xây dựng trang web portfolio cá nhân sử dụng HTML, CSS, JavaScript",
    class: "Lập trình Web nâng cao",
    type: "essay",
    deadline: "2024-03-28",
    submissions: 15,
    totalStudents: 42,
    status: "active",
  },
  {
    id: "4",
    title: "Bài tập 3 - Machine Learning",
    description: "Xây dựng mô hình phân loại hình ảnh sử dụng CNN",
    class: "Machine Learning cơ bản",
    type: "file",
    deadline: "2024-04-01",
    submissions: 0,
    totalStudents: 30,
    status: "draft",
  },
]

const typeLabels: Record<string, string> = {
  essay: "Tự luận",
  quiz: "Trắc nghiệm",
  file: "Nộp file",
}

const typeColors: Record<string, string> = {
  essay: "bg-blue-100 text-blue-700",
  quiz: "bg-amber-100 text-amber-700",
  file: "bg-emerald-100 text-emerald-700",
}

const statusLabels: Record<string, string> = {
  active: "Đang diễn ra",
  completed: "Đã kết thúc",
  draft: "Bản nháp",
}

const statusColors: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700",
  completed: "bg-muted text-muted-foreground",
  draft: "bg-amber-100 text-amber-700",
}

export default function AssignmentsPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [filterClass, setFilterClass] = React.useState("all")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Bài tập & Kiểm tra</h1>
          <p className="text-muted-foreground">Quản lý bài tập và bài kiểm tra</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 rounded-xl" asChild>
            <Link href="/teacher/assignments/new?type=quiz">
              <ClipboardList className="size-4" />
              Tạo bài kiểm tra
            </Link>
          </Button>
          <Button className="gap-2 rounded-xl" asChild>
            <Link href="/teacher/assignments/new">
              <Plus className="size-4" />
              Tạo bài tập
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <FileText className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">24</p>
                <p className="text-xs text-muted-foreground">Tổng bài tập</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <ClipboardList className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">8</p>
                <p className="text-xs text-muted-foreground">Bài kiểm tra</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Clock className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">3</p>
                <p className="text-xs text-muted-foreground">Đang diễn ra</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
                <Users className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">71</p>
                <p className="text-xs text-muted-foreground">Bài nộp chờ chấm</p>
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
          <TabsTrigger value="active" className="rounded-lg">
            Đang diễn ra
          </TabsTrigger>
          <TabsTrigger value="completed" className="rounded-lg">
            Đã kết thúc
          </TabsTrigger>
          <TabsTrigger value="draft" className="rounded-lg">
            Bản nháp
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {assignments.map((assignment) => (
            <Card key={assignment.id} className="border-0 shadow-sm overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "flex size-12 shrink-0 items-center justify-center rounded-xl",
                      assignment.type === "quiz"
                        ? "bg-amber-100 text-amber-600"
                        : assignment.type === "file"
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-blue-100 text-blue-600"
                    )}
                  >
                    {assignment.type === "quiz" ? (
                      <ClipboardList className="size-6" />
                    ) : (
                      <FileText className="size-6" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          href={`/teacher/assignments/${assignment.id}`}
                          className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
                        >
                          {assignment.title}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                          {assignment.description}
                        </p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="shrink-0">
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 size-4" />
                            Xem chi tiết
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 size-4" />
                            Chỉnh sửa
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 size-4" />
                            Xóa
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-3">
                      <Badge variant="secondary" className="rounded-lg">
                        {assignment.class}
                      </Badge>
                      <Badge className={cn("rounded-lg", typeColors[assignment.type])}>
                        {typeLabels[assignment.type]}
                      </Badge>
                      <Badge className={cn("rounded-lg", statusColors[assignment.status])}>
                        {statusLabels[assignment.status]}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="size-4" />
                        <span>Hạn nộp: {new Date(assignment.deadline).toLocaleDateString("vi-VN")}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="size-4" />
                        <span>
                          {assignment.submissions}/{assignment.totalStudents} đã nộp
                        </span>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="mt-3">
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{
                            width: `${(assignment.submissions / assignment.totalStudents) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="active">
          <div className="text-center py-8 text-muted-foreground">
            Đang hiển thị bài tập đang diễn ra...
          </div>
        </TabsContent>

        <TabsContent value="completed">
          <div className="text-center py-8 text-muted-foreground">
            Đang hiển thị bài tập đã kết thúc...
          </div>
        </TabsContent>

        <TabsContent value="draft">
          <div className="text-center py-8 text-muted-foreground">
            Đang hiển thị bài tập bản nháp...
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
