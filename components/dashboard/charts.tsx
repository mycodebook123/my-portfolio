"use client"

import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const revenueData = [
  { month: "Jan", revenue: 4000, users: 2400 },
  { month: "Feb", revenue: 3000, users: 1398 },
  { month: "Mar", revenue: 5000, users: 3800 },
  { month: "Apr", revenue: 4500, users: 3908 },
  { month: "May", revenue: 6000, users: 4800 },
  { month: "Jun", revenue: 5500, users: 3800 },
  { month: "Jul", revenue: 7000, users: 4300 },
]

const weeklyData = [
  { day: "Mon", visits: 120 },
  { day: "Tue", visits: 180 },
  { day: "Wed", visits: 150 },
  { day: "Thu", visits: 250 },
  { day: "Fri", visits: 200 },
  { day: "Sat", visits: 90 },
  { day: "Sun", visits: 60 },
]

export function DashboardCharts() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Revenue Chart */}
      <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5">
        <div className="mb-4 flex flex-col gap-1">
          <h3 className="font-mono text-sm font-semibold text-[#fafafa]">Revenue Overview</h3>
          <p className="text-xs text-[#71717a]">Monthly revenue and user growth</p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="neonGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c1c1e" />
              <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
              <YAxis stroke="#71717a" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f0f11",
                  border: "1px solid #1c1c1e",
                  borderRadius: "8px",
                  color: "#fafafa",
                  fontSize: "12px",
                }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#2dd4bf" fill="url(#neonGradient)" strokeWidth={2} />
              <Area type="monotone" dataKey="users" stroke="#14b8a6" fill="none" strokeWidth={1.5} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weekly Visits */}
      <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5">
        <div className="mb-4 flex flex-col gap-1">
          <h3 className="font-mono text-sm font-semibold text-[#fafafa]">Weekly Visits</h3>
          <p className="text-xs text-[#71717a]">Daily page visits this week</p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c1c1e" />
              <XAxis dataKey="day" stroke="#71717a" fontSize={12} />
              <YAxis stroke="#71717a" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f0f11",
                  border: "1px solid #1c1c1e",
                  borderRadius: "8px",
                  color: "#fafafa",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="visits" fill="#2dd4bf" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
