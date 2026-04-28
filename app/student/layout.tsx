import { DashboardLayout } from "@/components/dashboard-layout"

const studentUser = {
  name: "Trần Minh Đức",
  email: "duc.tran@student.edu.vn",
  role: "Sinh viên",
}

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardLayout role="student" user={studentUser}>
      {children}
    </DashboardLayout>
  )
}
