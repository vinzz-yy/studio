import { SidebarNav } from "@/components/layout/sidebar-nav"
import { Toaster } from "@/components/ui/toaster"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="fixed left-0 top-0 hidden h-full w-64 border-r bg-sidebar md:block z-50">
        <SidebarNav />
      </aside>
      <main className="flex-1 md:ml-64">
        <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
          <div className="flex h-16 items-center justify-between px-8">
            <h1 className="text-lg font-semibold text-primary">PropManage AI Portal</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Manager Access</span>
              <div className="h-8 w-8 rounded-full bg-accent" />
            </div>
          </div>
        </header>
        <div className="p-8 pb-16">
          {children}
        </div>
      </main>
      <Toaster />
    </div>
  )
}