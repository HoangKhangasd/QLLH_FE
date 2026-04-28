"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Download, MessageSquare, Send, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

// Mock data for the submission
const submission = {
  id: "1",
  student: {
    name: "Trần Minh Đức",
    avatar: null,
    studentId: "2021001",
    email: "duc.tran@student.edu.vn",
  },
  assignment: {
    title: "Bài tập 1 - Lập trình C++",
    description: "Viết chương trình tính tổng, hiệu, tích, thương của hai số nguyên",
    maxScore: 10,
    deadline: "2024-03-20",
  },
  class: "Lập trình C++ cơ bản",
  submittedAt: "2024-03-20T14:30:00",
  isLate: false,
  files: [
    { name: "bai_tap_1.cpp", size: "2.4 KB" },
    { name: "readme.txt", size: "1.1 KB" },
  ],
  content: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cout << "Nhap so a: ";
    cin >> a;
    cout << "Nhap so b: ";
    cin >> b;
    
    cout << "Tong: " << a + b << endl;
    cout << "Hieu: " << a - b << endl;
    cout << "Tich: " << a * b << endl;
    
    if (b != 0) {
        cout << "Thuong: " << (float)a / b << endl;
    } else {
        cout << "Khong the chia cho 0" << endl;
    }
    
    return 0;
}`,
}

export default function GradingDetailPage() {
  const [score, setScore] = React.useState<number[]>([8])
  const [comment, setComment] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmitGrade = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    // Would redirect or show success message
  }

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/teacher/grading">
              <ArrowLeft className="size-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Chấm điểm bài nộp</h1>
            <p className="text-muted-foreground">{submission.assignment.title}</p>
          </div>
        </div>
        <Badge variant={submission.isLate ? "destructive" : "default"}>
          {submission.isLate ? "Nộp muộn" : "Đúng hạn"}
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content - Submission */}
        <div className="lg:col-span-2 space-y-6">
          {/* Student Info */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <Avatar className="size-14">
                  <AvatarImage
                    src={submission.student.avatar || undefined}
                    alt={submission.student.name}
                  />
                  <AvatarFallback className="bg-primary/10 text-primary text-lg font-medium">
                    {submission.student.name.split(" ").slice(-1)[0][0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-lg">
                    {submission.student.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    MSSV: {submission.student.studentId}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {submission.student.email}
                  </p>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <p>Nộp lúc:</p>
                  <p className="font-medium text-foreground">
                    {new Date(submission.submittedAt).toLocaleString("vi-VN")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Yêu cầu bài tập</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{submission.assignment.description}</p>
              <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                <span>Lớp: {submission.class}</span>
                <span>
                  Hạn nộp:{" "}
                  {new Date(submission.assignment.deadline).toLocaleDateString("vi-VN")}
                </span>
                <span>Điểm tối đa: {submission.assignment.maxScore}</span>
              </div>
            </CardContent>
          </Card>

          {/* Submitted Files */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">File đã nộp</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {submission.files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <span className="text-xs font-medium">
                        {file.name.split(".").pop()?.toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.size}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Download className="size-4" />
                    Tải xuống
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Code Preview */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Nội dung bài làm</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl bg-zinc-900 p-4 overflow-x-auto">
                <pre className="text-sm text-zinc-100 font-mono">
                  <code>{submission.content}</code>
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Grading Form */}
        <div className="space-y-6">
          <Card className="border-0 shadow-sm sticky top-6">
            <CardHeader>
              <CardTitle className="text-lg">Chấm điểm</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Score Input */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Điểm số</Label>
                  <span className="text-2xl font-bold text-primary">
                    {score[0]}/{submission.assignment.maxScore}
                  </span>
                </div>
                <Slider
                  value={score}
                  onValueChange={setScore}
                  max={submission.assignment.maxScore}
                  step={0.5}
                  className="py-4"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0</span>
                  <span>{submission.assignment.maxScore / 2}</span>
                  <span>{submission.assignment.maxScore}</span>
                </div>
              </div>

              {/* Quick Score Buttons */}
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Chấm nhanh</Label>
                <div className="grid grid-cols-5 gap-2">
                  {[5, 6, 7, 8, 9, 10].map((s) => (
                    <Button
                      key={s}
                      variant={score[0] === s ? "default" : "outline"}
                      size="sm"
                      onClick={() => setScore([s])}
                      className="rounded-lg"
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Comment */}
              <div className="space-y-2">
                <Label htmlFor="comment">Nhận xét</Label>
                <Textarea
                  id="comment"
                  placeholder="Nhập nhận xét cho sinh viên..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="rounded-xl min-h-[120px]"
                />
              </div>

              {/* Quick Comments */}
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Nhận xét nhanh</Label>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Bài làm tốt!",
                    "Cần cải thiện",
                    "Thiếu comment",
                    "Logic tốt",
                  ].map((c) => (
                    <Button
                      key={c}
                      variant="outline"
                      size="sm"
                      onClick={() => setComment((prev) => prev + (prev ? " " : "") + c)}
                      className="rounded-lg text-xs"
                    >
                      {c}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t">
                <Button
                  className="w-full rounded-xl gap-2"
                  onClick={handleSubmitGrade}
                  disabled={isSubmitting}
                >
                  <Send className="size-4" />
                  {isSubmitting ? "Đang lưu..." : "Lưu điểm & Trả bài"}
                </Button>
                <Button variant="outline" className="w-full rounded-xl gap-2">
                  <RotateCcw className="size-4" />
                  Yêu cầu làm lại
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
