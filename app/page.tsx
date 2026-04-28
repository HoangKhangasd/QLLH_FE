"use client"

import Link from "next/link"
import {
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  BarChart3,
  Users,
  FileText,
  ArrowRight,
  CheckCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: FileText,
    title: "Quản lý bài tập",
    description: "Tạo và quản lý bài tập với đầy đủ thông tin, tài liệu đính kèm",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: ClipboardCheck,
    title: "Kiểm tra trắc nghiệm",
    description: "Tạo bài thi trực tuyến với ngân hàng câu hỏi đa dạng",
    color: "bg-amber-100 text-amber-600",
  },
  {
    icon: BarChart3,
    title: "Chấm điểm tự động",
    description: "Hệ thống tự động chấm điểm cho bài trắc nghiệm",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: BookOpen,
    title: "Quản lý bảng điểm",
    description: "Lưu trữ và thống kê kết quả học tập theo lớp hoặc sinh viên",
    color: "bg-pink-100 text-pink-600",
  },
]

const roles = [
  {
    title: "Giảng viên",
    description: "Quản lý lớp học, tạo bài tập và chấm điểm",
    icon: Users,
    href: "/teacher",
    color: "from-blue-500 to-blue-600",
    features: ["Tạo bài tập & kiểm tra", "Chấm điểm thủ công", "Xem báo cáo thống kê"],
  },
  {
    title: "Sinh viên",
    description: "Xem bài tập, nộp bài và theo dõi kết quả",
    icon: GraduationCap,
    href: "/student",
    color: "from-emerald-500 to-emerald-600",
    features: ["Xem danh sách bài tập", "Nộp bài trực tuyến", "Theo dõi điểm số"],
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary">
              <GraduationCap className="size-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">EduManager</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/teacher">Giảng viên</Link>
            </Button>
            <Button asChild>
              <Link href="/student">Sinh viên</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Hệ thống Quản lý Bài tập & Kiểm tra
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Số hóa quy trình giao bài, làm bài và chấm điểm để khắc phục các nhược điểm
            của phương pháp thủ công truyền thống.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" className="gap-2 rounded-xl" asChild>
              <Link href="/teacher">
                Bắt đầu ngay
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-xl" asChild>
              <Link href="#features">Tìm hiểu thêm</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              6 Chức năng chính
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hệ thống tập trung vào việc số hóa quy trình học tập, giúp giảng viên
              và sinh viên tương tác hiệu quả hơn.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="border-0 shadow-sm hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <div
                    className={`size-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}
                  >
                    <feature.icon className="size-6" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Chọn vai trò của bạn
            </h2>
            <p className="text-muted-foreground">
              Truy cập hệ thống với vai trò phù hợp
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {roles.map((role) => (
              <Card
                key={role.title}
                className="border-0 shadow-sm overflow-hidden group hover:shadow-lg transition-all"
              >
                <Link href={role.href}>
                  <div
                    className={`bg-gradient-to-r ${role.color} p-6 text-white`}
                  >
                    <role.icon className="size-12 mb-4" />
                    <h3 className="text-2xl font-bold mb-2">{role.title}</h3>
                    <p className="text-white/80">{role.description}</p>
                  </div>
                  <CardContent className="p-6">
                    <ul className="space-y-3">
                      {role.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="size-4 text-emerald-500" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full mt-6 gap-2 rounded-xl group-hover:bg-primary/90"
                    >
                      Truy cập
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-card">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>EduManager - Hệ thống Quản lý Bài tập & Kiểm tra</p>
        </div>
      </footer>
    </div>
  )
}
