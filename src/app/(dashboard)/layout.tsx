import { AppSidebar } from "@/components/layout/AppSidebar"
import { AppNavbar } from "@/components/layout/AppNavbar"
import { MobileNav } from "@/components/layout/MobileNav"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="flex flex-col min-h-screen pb-16 md:pb-0">
        <AppNavbar />
        <main className="flex-1 p-4 md:p-6 bg-slate-50/50">
          <div className="mx-auto max-w-7xl w-full">
            {children}
          </div>
        </main>
        <MobileNav />
      </SidebarInset>
    </SidebarProvider>
  )
}
