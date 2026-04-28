"use client"

import * as React from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ArrowLeft, Upload, Plus, Trash2, GripVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

interface Question {
  id: string
  text: string
  type: "single" | "multiple" | "truefalse"
  options: string[]
  correctAnswer: number | number[]
}

export default function NewAssignmentPage() {
  const searchParams = useSearchParams()
  const isQuiz = searchParams.get("type") === "quiz"

  const [assignmentType, setAssignmentType] = React.useState<"essay" | "quiz" | "file">(
    isQuiz ? "quiz" : "essay"
  )
  const [questions, setQuestions] = React.useState<Question[]>([
    {
      id: "1",
      text: "",
      type: "single",
      options: ["", "", "", ""],
      correctAnswer: 0,
    },
  ])

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: String(Date.now()),
        text: "",
        type: "single",
        options: ["", "", "", ""],
        correctAnswer: 0,
      },
    ])
  }

  const removeQuestion = (id: string) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((q) => q.id !== id))
    }
  }

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, ...updates } : q)))
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/teacher/assignments">
            <ArrowLeft className="size-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {isQuiz ? "Tạo bài kiểm tra mới" : "Tạo bài tập mới"}
          </h1>
          <p className="text-muted-foreground">Điền thông tin chi tiết cho bài tập</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Thông tin cơ bản</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Tiêu đề bài tập</Label>
                <Input
                  id="title"
                  placeholder="Nhập tiêu đề bài tập..."
                  className="rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Mô tả / Yêu cầu</Label>
                <Textarea
                  id="description"
                  placeholder="Nhập mô tả chi tiết về bài tập..."
                  className="rounded-xl min-h-[120px]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="class">Lớp học</Label>
                  <Select>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Chọn lớp học" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cpp">Lập trình C++ cơ bản</SelectItem>
                      <SelectItem value="ctdl">Cấu trúc dữ liệu & Giải thuật</SelectItem>
                      <SelectItem value="web">Lập trình Web nâng cao</SelectItem>
                      <SelectItem value="ml">Machine Learning cơ bản</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Loại bài tập</Label>
                  <Select
                    value={assignmentType}
                    onValueChange={(v) => setAssignmentType(v as typeof assignmentType)}
                  >
                    <SelectTrigger className="rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="essay">Tự luận</SelectItem>
                      <SelectItem value="quiz">Trắc nghiệm</SelectItem>
                      <SelectItem value="file">Nộp file</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="deadline">Hạn nộp</Label>
                  <Input id="deadline" type="datetime-local" className="rounded-xl" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxScore">Điểm tối đa</Label>
                  <Input
                    id="maxScore"
                    type="number"
                    placeholder="100"
                    className="rounded-xl"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quiz Questions */}
          {assignmentType === "quiz" && (
            <Card className="border-0 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Câu hỏi trắc nghiệm</CardTitle>
                <Button variant="outline" size="sm" onClick={addQuestion} className="gap-2">
                  <Plus className="size-4" />
                  Thêm câu hỏi
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {questions.map((question, index) => (
                  <div
                    key={question.id}
                    className="p-4 rounded-xl border bg-muted/30 space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-semibold">
                        {index + 1}
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="flex items-start gap-2">
                          <Input
                            placeholder="Nhập nội dung câu hỏi..."
                            value={question.text}
                            onChange={(e) =>
                              updateQuestion(question.id, { text: e.target.value })
                            }
                            className="rounded-xl"
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeQuestion(question.id)}
                            disabled={questions.length === 1}
                          >
                            <Trash2 className="size-4 text-muted-foreground" />
                          </Button>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs text-muted-foreground">
                            Loại câu hỏi
                          </Label>
                          <Tabs
                            value={question.type}
                            onValueChange={(v) =>
                              updateQuestion(question.id, {
                                type: v as Question["type"],
                              })
                            }
                          >
                            <TabsList className="bg-muted/50 h-9">
                              <TabsTrigger value="single" className="text-xs">
                                Một đáp án
                              </TabsTrigger>
                              <TabsTrigger value="multiple" className="text-xs">
                                Nhiều đáp án
                              </TabsTrigger>
                              <TabsTrigger value="truefalse" className="text-xs">
                                Đúng/Sai
                              </TabsTrigger>
                            </TabsList>
                          </Tabs>
                        </div>

                        {question.type !== "truefalse" ? (
                          <div className="space-y-2">
                            <Label className="text-xs text-muted-foreground">
                              Các đáp án (đánh dấu đáp án đúng)
                            </Label>
                            <RadioGroup
                              value={String(question.correctAnswer)}
                              onValueChange={(v) =>
                                updateQuestion(question.id, {
                                  correctAnswer: parseInt(v),
                                })
                              }
                            >
                              {question.options.map((option, optIndex) => (
                                <div key={optIndex} className="flex items-center gap-2">
                                  <RadioGroupItem
                                    value={String(optIndex)}
                                    id={`q${question.id}-opt${optIndex}`}
                                  />
                                  <Input
                                    placeholder={`Đáp án ${String.fromCharCode(65 + optIndex)}`}
                                    value={option}
                                    onChange={(e) => {
                                      const newOptions = [...question.options]
                                      newOptions[optIndex] = e.target.value
                                      updateQuestion(question.id, { options: newOptions })
                                    }}
                                    className="rounded-xl flex-1"
                                  />
                                </div>
                              ))}
                            </RadioGroup>
                          </div>
                        ) : (
                          <RadioGroup
                            value={String(question.correctAnswer)}
                            onValueChange={(v) =>
                              updateQuestion(question.id, {
                                correctAnswer: parseInt(v),
                              })
                            }
                            className="flex gap-4"
                          >
                            <div className="flex items-center gap-2">
                              <RadioGroupItem value="0" id={`q${question.id}-true`} />
                              <Label htmlFor={`q${question.id}-true`}>Đúng</Label>
                            </div>
                            <div className="flex items-center gap-2">
                              <RadioGroupItem value="1" id={`q${question.id}-false`} />
                              <Label htmlFor={`q${question.id}-false`}>Sai</Label>
                            </div>
                          </RadioGroup>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* File Upload for essay/file type */}
          {assignmentType !== "quiz" && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Tài liệu đính kèm</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="size-10 mx-auto text-muted-foreground mb-3" />
                  <p className="text-sm font-medium text-foreground">
                    Kéo thả file vào đây hoặc click để chọn
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Hỗ trợ PDF, DOC, DOCX, PPT, PPTX (tối đa 25MB)
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Cài đặt</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Cho phép nộp muộn</Label>
                  <p className="text-xs text-muted-foreground">
                    Sinh viên có thể nộp sau hạn
                  </p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Hiển thị điểm ngay</Label>
                  <p className="text-xs text-muted-foreground">
                    Sinh viên xem điểm sau khi nộp
                  </p>
                </div>
                <Switch />
              </div>

              {assignmentType === "quiz" && (
                <>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Xáo trộn câu hỏi</Label>
                      <p className="text-xs text-muted-foreground">
                        Thứ tự câu hỏi ngẫu nhiên
                      </p>
                    </div>
                    <Switch />
                  </div>

                  <div className="space-y-2">
                    <Label>Thời gian làm bài (phút)</Label>
                    <Input type="number" placeholder="60" className="rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <Label>Số lần làm bài tối đa</Label>
                    <Input type="number" placeholder="1" className="rounded-xl" />
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <Button className="w-full rounded-xl">Lưu và Xuất bản</Button>
            <Button variant="outline" className="w-full rounded-xl">
              Lưu bản nháp
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
