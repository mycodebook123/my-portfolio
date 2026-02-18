import { StatCards } from "@/components/dashboard/stat-cards"
import { DashboardCharts } from "@/components/dashboard/charts"
import { RecentActivity } from "@/components/dashboard/recent-activity"

export const metadata = {
  title: "The Architect | Dashboard",
  description: "A dark-themed Pro SaaS Dashboard showcase by Meklit Workineh Daba",
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-mono text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-[#71717a]">Welcome back, Meklit. Here is your overview.</p>
      </div>
      <StatCards />
      <DashboardCharts />
      <RecentActivity />
    </div>
  )
}
