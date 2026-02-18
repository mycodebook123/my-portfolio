import { TrendingUp, TrendingDown, Users, DollarSign, Activity, Eye } from "lucide-react"

const stats = [
  { title: "Total Revenue", value: "$45,231", change: "+20.1%", up: true, icon: DollarSign },
  { title: "Active Users", value: "2,350", change: "+18.2%", up: true, icon: Users },
  { title: "Bounce Rate", value: "12.5%", change: "-3.1%", up: false, icon: Activity },
  { title: "Page Views", value: "573K", change: "+12.4%", up: true, icon: Eye },
]

export function StatCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="flex flex-col gap-3 rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-[#71717a]">{stat.title}</span>
            <stat.icon className="h-4 w-4 text-[#71717a]" />
          </div>
          <div className="flex items-end gap-2">
            <span className="font-mono text-2xl font-bold text-[#fafafa]">{stat.value}</span>
            <span className={`flex items-center gap-1 text-xs font-medium ${stat.up ? "text-[#2dd4bf]" : "text-[#ef4444]"}`}>
              {stat.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {stat.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
