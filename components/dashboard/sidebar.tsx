"use client"

import { usePathname } from "next/navigation"
import { LayoutDashboard, BarChart3, Users, Settings, FileText, Bell, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/logo"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Users, label: "Users", href: "/dashboard/users" },
  { icon: FileText, label: "Reports", href: "/dashboard/reports" },
  { icon: Bell, label: "Notifications", href: "/dashboard/notifications" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden w-64 flex-col border-r border-[#1c1c1e] bg-[#0f0f11] lg:flex">
      <div className="flex items-center gap-3 border-b border-[#1c1c1e] p-6">
        <Logo size={32} />
        <span className="font-mono text-sm font-bold tracking-wider text-[#fafafa]">ARCHITECT</span>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-4">
        {navItems.map((item) => {
          const isActive = item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href)
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-[#2dd4bf]/10 text-[#2dd4bf]"
                  : "text-[#71717a] hover:bg-[#1c1c1e] hover:text-[#fafafa]"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>
      <div className="border-t border-[#1c1c1e] p-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-[#71717a] transition-colors hover:text-[#2dd4bf]"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </div>
    </aside>
  )
}
