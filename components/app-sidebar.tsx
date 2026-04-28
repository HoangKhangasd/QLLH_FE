"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  ClipboardCheck,
  BarChart3,
  Database,
  Users,
  Settings,
  GraduationCap,
  ChevronUp,
  LogOut,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type UserRole = "teacher" | "student" | "admin"

interface NavItem {
  title: string
  url: string
  icon: React.ElementType
}

const teacherNavItems: NavItem[] = [
  { title: "Tổng quan", url: "/teacher", icon: LayoutDashboard },
  { title: "Quản lý Lớp học", url: "/teacher/classes", icon: BookOpen },
  { title: "Ngân hàng Câu hỏi", url: "/teacher/questions", icon: Database },
  { title: "Bài tập & Kiểm tra", url: "/teacher/assignments", icon: FileText },
  { title: "Chấm điểm", url: "/teacher/grading", icon: ClipboardCheck },
  { title: "Bảng điểm", url: "/teacher/grades", icon: BarChart3 },
]

const studentNavItems: NavItem[] = [
  { title: "Trang chủ", url: "/student", icon: LayoutDashboard },
  { title: "Lớp học của tôi", url: "/student/classes", icon: BookOpen },
  { title: "Nhiệm vụ học tập", url: "/student/tasks", icon: FileText },
  { title: "Kết quả học tập", url: "/student/results", icon: BarChart3 },
]

const adminNavItems: NavItem[] = [
  { title: "Tổng quan", url: "/admin", icon: LayoutDashboard },
  { title: "Quản lý Người dùng", url: "/admin/users", icon: Users },
  { title: "Quản lý Lớp học", url: "/admin/classes", icon: BookOpen },
  { title: "Cài đặt Hệ thống", url: "/admin/settings", icon: Settings },
]

interface AppSidebarProps {
  role: UserRole
  user: {
    name: string
    email: string
    avatar?: string
    role: string
  }
}

export function AppSidebar({ role, user }: AppSidebarProps) {
  const pathname = usePathname()

  const navItems = React.useMemo(() => {
    switch (role) {
      case "teacher":
        return teacherNavItems
      case "student":
        return studentNavItems
      case "admin":
        return adminNavItems
      default:
        return []
    }
  }, [role])

  const roleLabels: Record<UserRole, string> = {
    teacher: "Giảng viên",
    student: "Sinh viên",
    admin: "Quản trị viên",
  }

  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="size-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold text-foreground">EduManager</span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {roleLabels[role]}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = pathname === item.url || pathname.startsWith(item.url + "/")
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={
                        isActive
                          ? "bg-primary/10 text-primary hover:bg-primary/15"
                          : "text-muted-foreground hover:text-foreground"
                      }
                    >
                      <Link href={item.url}>
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 p-4 mb-4">
          <p className="text-sm font-medium text-foreground">Nâng cấp Pro</p>
          <p className="text-xs text-muted-foreground mt-1">Mở khóa tính năng nâng cao</p>
          <Link
            href="#"
            className="mt-3 flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            Xem thêm
            <ChevronUp className="size-4 rotate-90" />
          </Link>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-3 rounded-lg p-2 hover:bg-muted transition-colors">
              <Avatar className="size-9">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.role}</p>
              </div>
              <ChevronUp className="size-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem>
              <Settings className="mr-2 size-4" />
              Cài đặt
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              <LogOut className="mr-2 size-4" />
              Đăng xuất
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
