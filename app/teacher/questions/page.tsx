"use client"

import * as React from "react"
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Copy,
  FolderOpen,
  CheckCircle,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"

const categories = [
  { id: "cpp", name: "Lập trình C++", count: 45 },
  { id: "ctdl", name: "Cấu trúc dữ liệu", count: 38 },
  { id: "web", name: "Lập trình Web", count: 52 },
  { id: "ml", name: "Machine Learning", count: 28 },
]

const questions = [
  {
    id: "1",
    text: "Trong C++, từ khóa nào được sử dụng để khai báo một hằng số?",
    type: "single",
    category: "cpp",
    difficulty: "easy",
    options: ["var", "const", "let", "static"],
    correctAnswer: 1,
    usedCount: 12,
  },
  {
    id: "2",
    text: "Stack hoạt động theo nguyên tắc nào?",
    type: "single",
    category: "ctdl",
    difficulty: "easy",
    options: ["FIFO", "LIFO", "Random", "Priority"],
    correctAnswer: 1,
    usedCount: 8,
  },
  {
    id: "3",
    text: "Đâu là các thuộc tính CSS hợp lệ để căn giữa một phần tử?",
    type: "multiple",
    category: "web",
    difficulty: "medium",
    options: [
      "margin: auto",
      "text-align: center",
      "justify-content: center",
      "center: true",
    ],
    correctAnswer: [0, 1, 2],
    usedCount: 15,
  },
  {
    id: "4",
    text: "Gradient Descent là thuật toán tối ưu hóa lồi.",
    type: "truefalse",
    category: "ml",
    difficulty: "hard",
    correctAnswer: false,
    usedCount: 5,
  },
  {
    id: "5",
    text: "Độ phức tạp thời gian của thuật toán Quick Sort trong trường hợp trung bình là?",
    type: "single",
    category: "ctdl",
    difficulty: "medium",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    correctAnswer: 1,
    usedCount: 20,
  },
]

const difficultyLabels: Record<string, string> = {
  easy: "Dễ",
  medium: "Trung bình",
  hard: "Khó",
}

const difficultyColors: Record<string, string> = {
  easy: "bg-emerald-100 text-emerald-700",
  medium: "bg-amber-100 text-amber-700",
  hard: "bg-red-100 text-red-700",
}

const typeLabels: Record<string, string> = {
  single: "Một đáp án",
  multiple: "Nhiều đáp án",
  truefalse: "Đúng/Sai",
}

export default function QuestionsPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [filterCategory, setFilterCategory] = React.useState("all")
  const [filterDifficulty, setFilterDifficulty] = React.useState("all")
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Ngân hàng câu hỏi</h1>
          <p className="text-muted-foreground">Quản lý và tổ chức câu hỏi trắc nghiệm</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 rounded-xl">
              <Plus className="size-4" />
              Thêm câu hỏi
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Thêm câu hỏi mới</DialogTitle>
              <DialogDescription>
                Tạo câu hỏi mới cho ngân hàng câu hỏi
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Nội dung câu hỏi</Label>
                <Textarea placeholder="Nhập nội dung câu hỏi..." className="rounded-xl" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Danh mục</Label>
                  <Select>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Chọn danh mục" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Độ khó</Label>
                  <Select>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Chọn độ khó" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="easy">Dễ</SelectItem>
                      <SelectItem value="medium">Trung bình</SelectItem>
                      <SelectItem value="hard">Khó</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Loại câu hỏi</Label>
                <RadioGroup defaultValue="single" className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="single" id="single" />
                    <Label htmlFor="single" className="font-normal">
                      Một đáp án
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="multiple" id="multiple" />
                    <Label htmlFor="multiple" className="font-normal">
                      Nhiều đáp án
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="truefalse" id="truefalse" />
                    <Label htmlFor="truefalse" className="font-normal">
                      Đúng/Sai
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label>Các đáp án</Label>
                <div className="space-y-2">
                  {["A", "B", "C", "D"].map((letter) => (
                    <div key={letter} className="flex items-center gap-2">
                      <RadioGroupItem value={letter} id={`opt-${letter}`} />
                      <Input placeholder={`Đáp án ${letter}`} className="rounded-xl" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Hủy
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>Lưu câu hỏi</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Categories Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        {categories.map((category) => (
          <Card
            key={category.id}
            className={cn(
              "border-0 shadow-sm cursor-pointer transition-all hover:shadow-md",
              filterCategory === category.id && "ring-2 ring-primary"
            )}
            onClick={() =>
              setFilterCategory(filterCategory === category.id ? "all" : category.id)
            }
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FolderOpen className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{category.name}</p>
                  <p className="text-xs text-muted-foreground">{category.count} câu hỏi</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm câu hỏi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-xl"
          />
        </div>
        <div className="flex items-center gap-3">
          <Select value={filterDifficulty} onValueChange={setFilterDifficulty}>
            <SelectTrigger className="w-[150px] rounded-xl">
              <SelectValue placeholder="Độ khó" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="easy">Dễ</SelectItem>
              <SelectItem value="medium">Trung bình</SelectItem>
              <SelectItem value="hard">Khó</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((question, index) => (
          <Card key={question.id} className="border-0 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground font-semibold">
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-foreground font-medium">{question.text}</p>

                  {question.type !== "truefalse" && question.options && (
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {question.options.map((option, optIndex) => {
                        const isCorrect = Array.isArray(question.correctAnswer)
                          ? question.correctAnswer.includes(optIndex)
                          : question.correctAnswer === optIndex

                        return (
                          <div
                            key={optIndex}
                            className={cn(
                              "flex items-center gap-2 p-2 rounded-lg text-sm",
                              isCorrect
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-muted/50 text-muted-foreground"
                            )}
                          >
                            {isCorrect && <CheckCircle className="size-4 shrink-0" />}
                            <span>
                              {String.fromCharCode(65 + optIndex)}. {option}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {question.type === "truefalse" && (
                    <div className="mt-3 flex gap-4">
                      <div
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm",
                          question.correctAnswer === true
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-muted/50 text-muted-foreground"
                        )}
                      >
                        {question.correctAnswer === true && (
                          <CheckCircle className="size-4" />
                        )}
                        Đúng
                      </div>
                      <div
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm",
                          question.correctAnswer === false
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-muted/50 text-muted-foreground"
                        )}
                      >
                        {question.correctAnswer === false && (
                          <CheckCircle className="size-4" />
                        )}
                        Sai
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 mt-4">
                    <Badge variant="secondary" className="rounded-lg">
                      {categories.find((c) => c.id === question.category)?.name}
                    </Badge>
                    <Badge className={cn("rounded-lg", difficultyColors[question.difficulty])}>
                      {difficultyLabels[question.difficulty]}
                    </Badge>
                    <Badge variant="outline" className="rounded-lg">
                      {typeLabels[question.type]}
                    </Badge>
                    <span className="text-xs text-muted-foreground ml-2">
                      Đã sử dụng: {question.usedCount} lần
                    </span>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="shrink-0">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Edit className="mr-2 size-4" />
                      Chỉnh sửa
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Copy className="mr-2 size-4" />
                      Nhân bản
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 size-4" />
                      Xóa
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
