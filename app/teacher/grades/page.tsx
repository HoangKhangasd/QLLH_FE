"use client"

import * as React from "react"
import {
  Search,
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  Users,
  Award,
  BarChart3,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

const students = [
  {
    id: "1",
    name: "Trần Minh Đức",
    studentId: "2021001",
    avatar: null,
    grades: [8.5, 9.0, 7.5, 8.0],
    average: 8.25,
    rank: 1,
    trend: "up",
  },
  {
    id: "2",
    name: "Lê Thị Hương",
    studentId: "2021002",
    avatar: null,
    grades: [7.5, 8.0, 8.5, 9.0],
    average: 8.25,
    rank: 2,
    trend: "up",
  },
  {
    id: "3",
    name: "Phạm Văn Long",
    studentId: "2021003",
    avatar: null,
    grades: [6.5, 7.0, 7.5, 8.0],
    average: 7.25,
    rank: 3,
    trend: "up",
  },
  {
    id: "4",
    name: "Nguyễn Thu Hà",
    studentId: "2021004",
    avatar: null,
    grades: [8.0, 7.5, 6.5, 7.0],
    average: 7.25,
    rank: 4,
    trend: "down",
  },
  {
    id: "5",
    name: "Hoàng Minh Tuấn",
    studentId: "2021005",
    avatar: null,
    grades: [9.0, 8.5, 9.5, 9.0],
    average: 9.0,
    rank: 1,
    trend: "stable",
  },
  {
    id: "6",
    name: "Vũ Thị Mai",
    studentId: "2021006",
    avatar: null,
    grades: [5.5, 6.0, 6.5, 7.0],
    average: 6.25,
    rank: 5,
    trend: "up",
  },
]

const assignments = ["Bài tập 1", "Bài tập 2", "Giữa kỳ", "Bài tập 3"]

const classStats = {
  totalStudents: 35,
  averageScore: 7.8,
  highestScore: 9.5,
  lowestScore: 4.5,
  passRate: 91.4,
}

export default function GradesPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedClass, setSelectedClass] = React.useState("cpp")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Bảng điểm & Thống kê</h1>
          <p className="text-muted-foreground">Xem và xuất báo cáo điểm số</p>
        </div>
        <Button className="gap-2 rounded-xl">
          <Download className="size-4" />
          Xuất Excel
        </Button>
      </div>

      {/* Class Selector */}
      <div className="flex items-center gap-4">
        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="w-[300px] rounded-xl">
            <SelectValue placeholder="Chọn lớp học" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cpp">Lập trình C++ cơ bản (35 SV)</SelectItem>
            <SelectItem value="ctdl">Cấu trúc dữ liệu & Giải thuật (28 SV)</SelectItem>
            <SelectItem value="web">Lập trình Web nâng cao (42 SV)</SelectItem>
            <SelectItem value="ml">Machine Learning cơ bản (30 SV)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Users className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{classStats.totalStudents}</p>
                <p className="text-xs text-muted-foreground">Tổng sinh viên</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BarChart3 className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{classStats.averageScore}</p>
                <p className="text-xs text-muted-foreground">Điểm trung bình</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <TrendingUp className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{classStats.highestScore}</p>
                <p className="text-xs text-muted-foreground">Điểm cao nhất</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <TrendingDown className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{classStats.lowestScore}</p>
                <p className="text-xs text-muted-foreground">Điểm thấp nhất</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Award className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{classStats.passRate}%</p>
                <p className="text-xs text-muted-foreground">Tỷ lệ đậu</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grade Distribution Chart */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Phân bố điểm số</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { range: "9.0 - 10", count: 5, percentage: 14 },
              { range: "8.0 - 8.9", count: 12, percentage: 34 },
              { range: "7.0 - 7.9", count: 10, percentage: 29 },
              { range: "5.0 - 6.9", count: 6, percentage: 17 },
              { range: "< 5.0", count: 2, percentage: 6 },
            ].map((item) => (
              <div key={item.range} className="flex items-center gap-4">
                <div className="w-24 text-sm font-medium text-foreground">{item.range}</div>
                <div className="flex-1">
                  <Progress
                    value={item.percentage}
                    className={cn(
                      "h-4 rounded-full",
                      item.range.startsWith("9") && "[&>div]:bg-emerald-500",
                      item.range.startsWith("8") && "[&>div]:bg-blue-500",
                      item.range.startsWith("7") && "[&>div]:bg-amber-500",
                      item.range.startsWith("5") && "[&>div]:bg-orange-500",
                      item.range.startsWith("<") && "[&>div]:bg-red-500"
                    )}
                  />
                </div>
                <div className="w-20 text-sm text-muted-foreground text-right">
                  {item.count} SV ({item.percentage}%)
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Tìm kiếm sinh viên..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 rounded-xl"
        />
      </div>

      {/* Grades Table */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-12">#</TableHead>
                <TableHead>Sinh viên</TableHead>
                <TableHead className="w-24">MSSV</TableHead>
                {assignments.map((assignment) => (
                  <TableHead key={assignment} className="text-center w-24">
                    {assignment}
                  </TableHead>
                ))}
                <TableHead className="text-center w-24">TB</TableHead>
                <TableHead className="text-center w-20">Xu hướng</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student, index) => (
                <TableRow key={student.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium text-muted-foreground">
                    {index + 1}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-8">
                        <AvatarImage
                          src={student.avatar || undefined}
                          alt={student.name}
                        />
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                          {student.name.split(" ").slice(-1)[0][0]}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-foreground">{student.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{student.studentId}</TableCell>
                  {student.grades.map((grade, gradeIndex) => (
                    <TableCell key={gradeIndex} className="text-center">
                      <span
                        className={cn(
                          "font-medium",
                          grade >= 8
                            ? "text-emerald-600"
                            : grade >= 6.5
                            ? "text-foreground"
                            : grade >= 5
                            ? "text-amber-600"
                            : "text-red-600"
                        )}
                      >
                        {grade}
                      </span>
                    </TableCell>
                  ))}
                  <TableCell className="text-center">
                    <Badge
                      className={cn(
                        "rounded-lg font-semibold",
                        student.average >= 8
                          ? "bg-emerald-100 text-emerald-700"
                          : student.average >= 6.5
                          ? "bg-blue-100 text-blue-700"
                          : student.average >= 5
                          ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                      )}
                    >
                      {student.average.toFixed(2)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    {student.trend === "up" && (
                      <TrendingUp className="size-5 text-emerald-500 mx-auto" />
                    )}
                    {student.trend === "down" && (
                      <TrendingDown className="size-5 text-red-500 mx-auto" />
                    )}
                    {student.trend === "stable" && (
                      <div className="w-5 h-0.5 bg-muted-foreground mx-auto rounded" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
