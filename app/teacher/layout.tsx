import { DashboardLayout } from "@/components/dashboard-layout"

const teacherUser = {
  name: "Nguyễn Văn An",
  email: "an.nguyen@edu.vn",
  role: "Giảng viên",
}

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardLayout role="teacher" user={teacherUser}>
      {children}
    </DashboardLayout>
  )
}
