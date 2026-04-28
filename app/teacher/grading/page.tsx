"use client"

import * as React from "react"
import Link from "next/link"
import {
  Search,
  Filter,
  Clock,
  CheckCircle2,
  AlertTriangle,
  User,
  FileText,
  ClipboardList,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const submissions = [
  {
    id: "1",
    student: {
      name: "Trần Minh Đức",
      avatar: null,
      studentId: "2021001",
    },
    assignment: "Bài tập 1 - Lập trình C++",
    class: "Lập trình C++ cơ bản",
    type: "essay",
    submittedAt: "2024-03-20T14:30:00",
    status: "pending",
    isLate: false,
  },
  {
    id: "2",
    student: {
      name: "Lê Thị Hương",
      avatar: null,
      studentId: "2021002",
    },
    assignment: "Bài tập 2 - Web Development",
    class: "Lập trình Web nâng cao",
    type: "essay",
    submittedAt: "2024-03-20T10:15:00",
    status: "pending",
    isLate: false,
  },
  {
    id: "3",
    student: {
      name: "Phạm Văn Long",
      avatar: null,
      studentId: "2021003",
    },
    assignment: "Bài tập 1 - Lập trình C++",
    class: "Lập trình C++ cơ bản",
    type: "essay",
    submittedAt: "2024-03-21T08:45:00",
    status: "pending",
    isLate: true,
  },
  {
    id: "4",
    student: {
      name: "Nguyễn Thu Hà",
      avatar: null,
      studentId: "2021004",
    },
    assignment: "Kiểm tra giữa kỳ - CTDL",
    class: "Cấu trúc dữ liệu & Giải thuật",
    type: "quiz",
    submittedAt: "2024-03-19T16:00:00",
    status: "graded",
    isLate: false,
    score: 8.5,
  },
  {
    id: "5",
    student: {
      name: "Hoàng Minh Tuấn",
      avatar: null,
      studentId: "2021005",
    },
    assignment: "Bài tập 2 - Machine Learning",
    class: "Machine Learning cơ bản",
    type: "file",
    submittedAt: "2024-03-18T20:30:00",
    status: "graded",
    isLate: false,
    score: 9.0,
  },
]

const typeIcons: Record<string, React.ReactNode> = {
  essay: <FileText className="size-4" />,
  quiz: <ClipboardList className="size-4" />,
  file: <FileText className="size-4" />,
}

export default function GradingPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [filterClass, setFilterClass] = React.useState("all")

  const pendingCount = submissions.filter((s) => s.status === "pending").length
  const gradedCount = submissions.filter((s) => s.status === "graded").length
  const lateCount = submissions.filter((s) => s.isLate).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Chấm điểm</h1>
        <p className="text-muted-foreground">Quản lý và chấm điểm bài nộp của sinh viên</p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-0 shadow-sm bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Clock className="size-6" />
              </div>
              <div>
                <p className="text-3xl font-bold text-amber-700">{pendingCount}</p>
                <p className="text-sm text-amber-600">Chờ chấm điểm</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-emerald-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="size-6" />
              </div>
              <div>
                <p className="text-3xl font-bold text-emerald-700">{gradedCount}</p>
                <p className="text-sm text-emerald-600">Đã chấm điểm</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <AlertTriangle className="size-6" />
              </div>
              <div>
                <p className="text-3xl font-bold text-red-700">{lateCount}</p>
                <p className="text-sm text-red-600">Nộp muộn</p>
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
            placeholder="Tìm kiếm theo tên sinh viên..."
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
      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList className="bg-muted/50 p-1 rounded-xl">
          <TabsTrigger value="pending" className="rounded-lg">
            Chờ chấm ({pendingCount})
          </TabsTrigger>
          <TabsTrigger value="graded" className="rounded-lg">
            Đã chấm ({gradedCount})
          </TabsTrigger>
          <TabsTrigger value="all" className="rounded-lg">
            Tất cả
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {submissions
            .filter((s) => s.status === "pending")
            .map((submission) => (
              <Card key={submission.id} className="border-0 shadow-sm overflow-hidden">
                <CardContent className="p-5">
                  <div className="flex items-center gap-4">
                    <Avatar className="size-12">
                      <AvatarImage
                        src={submission.student.avatar || undefined}
                        alt={submission.student.name}
                      />
                      <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                        {submission.student.name
                          .split(" ")
                          .slice(-1)[0][0]}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">
                          {submission.student.name}
                        </h3>
                        <span className="text-sm text-muted-foreground">
                          ({submission.student.studentId})
                        </span>
                        {submission.isLate && (
                          <Badge variant="destructive" className="text-xs">
                            Nộp muộn
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {submission.assignment}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>{submission.class}</span>
                        <span>
                          Nộp lúc:{" "}
                          {new Date(submission.submittedAt).toLocaleString("vi-VN")}
                        </span>
                      </div>
                    </div>

                    <Button asChild className="gap-2 rounded-xl">
                      <Link href={`/teacher/grading/${submission.id}`}>
                        Chấm điểm
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="graded" className="space-y-4">
          {submissions
            .filter((s) => s.status === "graded")
            .map((submission) => (
              <Card key={submission.id} className="border-0 shadow-sm overflow-hidden">
                <CardContent className="p-5">
                  <div className="flex items-center gap-4">
                    <Avatar className="size-12">
                      <AvatarImage
                        src={submission.student.avatar || undefined}
                        alt={submission.student.name}
                      />
                      <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                        {submission.student.name
                          .split(" ")
                          .slice(-1)[0][0]}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">
                          {submission.student.name}
                        </h3>
                        <span className="text-sm text-muted-foreground">
                          ({submission.student.studentId})
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {submission.assignment}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>{submission.class}</span>
                        <span>
                          Nộp lúc:{" "}
                          {new Date(submission.submittedAt).toLocaleString("vi-VN")}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">
                        {submission.score}
                      </p>
                      <p className="text-xs text-muted-foreground">/10</p>
                    </div>

                    <Button variant="outline" asChild className="rounded-xl">
                      <Link href={`/teacher/grading/${submission.id}`}>
                        Xem lại
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          {submissions.map((submission) => (
            <Card key={submission.id} className="border-0 shadow-sm overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <Avatar className="size-12">
                    <AvatarImage
                      src={submission.student.avatar || undefined}
                      alt={submission.student.name}
                    />
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                      {submission.student.name
                        .split(" ")
                        .slice(-1)[0][0]}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">
                        {submission.student.name}
                      </h3>
                      <Badge
                        variant={submission.status === "pending" ? "secondary" : "default"}
                        className="text-xs"
                      >
                        {submission.status === "pending" ? "Chờ chấm" : "Đã chấm"}
                      </Badge>
                      {submission.isLate && (
                        <Badge variant="destructive" className="text-xs">
                          Nộp muộn
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {submission.assignment}
                    </p>
                  </div>

                  {submission.status === "graded" && (
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">
                        {submission.score}
                      </p>
                      <p className="text-xs text-muted-foreground">/10</p>
                    </div>
                  )}

                  <Button
                    variant={submission.status === "pending" ? "default" : "outline"}
                    asChild
                    className="rounded-xl"
                  >
                    <Link href={`/teacher/grading/${submission.id}`}>
                      {submission.status === "pending" ? "Chấm điểm" : "Xem lại"}
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
