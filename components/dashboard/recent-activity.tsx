import { UserPlus, CreditCard, FileCheck, AlertCircle } from "lucide-react"

const activities = [
  { icon: UserPlus, text: "New user registered", detail: "sarah.eth joined the platform", time: "2 min ago", color: "text-[#2dd4bf]" },
  { icon: CreditCard, text: "Payment received", detail: "$1,250.00 from Enterprise plan", time: "15 min ago", color: "text-[#2dd4bf]" },
  { icon: FileCheck, text: "Report generated", detail: "Q4 Analytics exported as PDF", time: "1 hr ago", color: "text-[#14b8a6]" },
  { icon: AlertCircle, text: "System alert", detail: "API latency spike detected", time: "3 hrs ago", color: "text-[#f59e0b]" },
  { icon: UserPlus, text: "Team member added", detail: "daniel@company.io accepted invite", time: "5 hrs ago", color: "text-[#2dd4bf]" },
]

export function RecentActivity() {
  return (
    <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5">
      <div className="mb-4 flex flex-col gap-1">
        <h3 className="font-mono text-sm font-semibold text-[#fafafa]">Recent Activity</h3>
        <p className="text-xs text-[#71717a]">Latest actions and events</p>
      </div>
      <div className="flex flex-col">
        {activities.map((activity, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 border-b border-[#1c1c1e] py-3 last:border-0"
          >
            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1c1c1e] ${activity.color}`}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex flex-1 flex-col">
              <span className="text-sm font-medium text-[#fafafa]">{activity.text}</span>
              <span className="text-xs text-[#71717a]">{activity.detail}</span>
            </div>
            <span className="shrink-0 text-xs text-[#71717a]">{activity.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
