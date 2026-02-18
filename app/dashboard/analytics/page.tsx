"use client"

import { BarChart3, TrendingUp, Clock, ArrowDownRight, Globe, Monitor, Smartphone, Tablet } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts"

const statsData = [
  { title: "Total Sessions", value: "84,232", change: "+14.2%", up: true, icon: BarChart3 },
  { title: "Page Views", value: "573,102", change: "+12.4%", up: true, icon: TrendingUp },
  { title: "Avg. Duration", value: "4m 32s", change: "+8.1%", up: true, icon: Clock },
  { title: "Bounce Rate", value: "24.3%", change: "-3.1%", up: false, icon: ArrowDownRight },
]

const trafficSourceData = [
  { source: "Direct", visitors: 35200 },
  { source: "Organic", visitors: 28400 },
  { source: "Referral", visitors: 12100 },
  { source: "Social", visitors: 8500 },
  { source: "Email", visitors: 5200 },
]

const topPages = [
  { page: "/dashboard", views: "45,231", uniques: "32,100", avgTime: "3m 12s", bounce: "18%" },
  { page: "/products", views: "32,450", uniques: "24,300", avgTime: "2m 45s", bounce: "24%" },
  { page: "/pricing", views: "28,100", uniques: "21,200", avgTime: "4m 02s", bounce: "12%" },
  { page: "/blog/ai-trends", views: "18,900", uniques: "15,600", avgTime: "5m 30s", bounce: "8%" },
  { page: "/about", views: "12,300", uniques: "9,800", avgTime: "1m 55s", bounce: "32%" },
]

const deviceData = [
  { name: "Desktop", value: 58, icon: Monitor },
  { name: "Mobile", value: 34, icon: Smartphone },
  { name: "Tablet", value: 8, icon: Tablet },
]

const DEVICE_COLORS = ["#2dd4bf", "#14b8a6", "#0d9488"]

const dailyTraffic = [
  { date: "Feb 1", visitors: 1200 },
  { date: "Feb 3", visitors: 1800 },
  { date: "Feb 5", visitors: 1500 },
  { date: "Feb 7", visitors: 2200 },
  { date: "Feb 9", visitors: 2800 },
  { date: "Feb 11", visitors: 2400 },
  { date: "Feb 13", visitors: 3100 },
  { date: "Feb 15", visitors: 2900 },
  { date: "Feb 17", visitors: 3400 },
]

const geoData = [
  { country: "United States", visitors: "28,400", percentage: 34 },
  { country: "Ethiopia", visitors: "12,100", percentage: 14 },
  { country: "United Kingdom", visitors: "9,800", percentage: 12 },
  { country: "Germany", visitors: "7,200", percentage: 9 },
  { country: "Canada", visitors: "5,600", percentage: 7 },
]

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-mono text-2xl font-bold">Analytics</h1>
        <p className="text-sm text-[#71717a]">Traffic overview and performance metrics.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => (
          <div key={stat.title} className="flex flex-col gap-3 rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-[#71717a]">{stat.title}</span>
              <stat.icon className="h-4 w-4 text-[#71717a]" />
            </div>
            <div className="flex items-end gap-2">
              <span className="font-mono text-2xl font-bold text-[#fafafa]">{stat.value}</span>
              <span className={`flex items-center gap-1 text-xs font-medium ${stat.up ? "text-[#2dd4bf]" : "text-[#ef4444]"}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Daily Traffic Chart */}
      <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5">
        <div className="mb-4 flex flex-col gap-1">
          <h3 className="font-mono text-sm font-semibold text-[#fafafa]">Daily Traffic</h3>
          <p className="text-xs text-[#71717a]">Visitor count over the last 2 weeks</p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dailyTraffic}>
              <defs>
                <linearGradient id="analyticsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c1c1e" />
              <XAxis dataKey="date" stroke="#71717a" fontSize={12} />
              <YAxis stroke="#71717a" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: "#0f0f11", border: "1px solid #1c1c1e", borderRadius: "8px", color: "#fafafa", fontSize: "12px" }} />
              <Area type="monotone" dataKey="visitors" stroke="#2dd4bf" fill="url(#analyticsGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Traffic Sources */}
        <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5">
          <div className="mb-4 flex flex-col gap-1">
            <h3 className="font-mono text-sm font-semibold text-[#fafafa]">Traffic Sources</h3>
            <p className="text-xs text-[#71717a]">Where your visitors come from</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trafficSourceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1c1c1e" />
                <XAxis type="number" stroke="#71717a" fontSize={12} />
                <YAxis dataKey="source" type="category" stroke="#71717a" fontSize={12} width={60} />
                <Tooltip contentStyle={{ backgroundColor: "#0f0f11", border: "1px solid #1c1c1e", borderRadius: "8px", color: "#fafafa", fontSize: "12px" }} />
                <Bar dataKey="visitors" fill="#2dd4bf" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Breakdown */}
        <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5">
          <div className="mb-4 flex flex-col gap-1">
            <h3 className="font-mono text-sm font-semibold text-[#fafafa]">Device Breakdown</h3>
            <p className="text-xs text-[#71717a]">Traffic by device type</p>
          </div>
          <div className="flex items-center gap-8">
            <div className="h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={deviceData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} dataKey="value" stroke="none">
                    {deviceData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={DEVICE_COLORS[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-4">
              {deviceData.map((device, idx) => (
                <div key={device.name} className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: DEVICE_COLORS[idx] }} />
                  <device.icon className="h-4 w-4 text-[#71717a]" />
                  <span className="text-sm text-[#fafafa]">{device.name}</span>
                  <span className="ml-auto font-mono text-sm font-semibold text-[#fafafa]">{device.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Pages */}
      <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5">
        <div className="mb-4 flex flex-col gap-1">
          <h3 className="font-mono text-sm font-semibold text-[#fafafa]">Top Pages</h3>
          <p className="text-xs text-[#71717a]">Most visited pages this month</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1c1c1e]">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-[#71717a]">Page</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-[#71717a]">Views</th>
                <th className="hidden pb-3 text-right text-xs font-medium uppercase tracking-wider text-[#71717a] sm:table-cell">Uniques</th>
                <th className="hidden pb-3 text-right text-xs font-medium uppercase tracking-wider text-[#71717a] md:table-cell">Avg. Time</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-[#71717a]">Bounce</th>
              </tr>
            </thead>
            <tbody>
              {topPages.map((page) => (
                <tr key={page.page} className="border-b border-[#1c1c1e] last:border-0">
                  <td className="py-3 text-sm font-medium text-[#fafafa]">{page.page}</td>
                  <td className="py-3 text-right font-mono text-sm text-[#fafafa]">{page.views}</td>
                  <td className="hidden py-3 text-right font-mono text-sm text-[#71717a] sm:table-cell">{page.uniques}</td>
                  <td className="hidden py-3 text-right font-mono text-sm text-[#71717a] md:table-cell">{page.avgTime}</td>
                  <td className="py-3 text-right font-mono text-sm text-[#71717a]">{page.bounce}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Geographic Breakdown */}
      <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5">
        <div className="mb-4 flex items-center gap-2">
          <Globe className="h-4 w-4 text-[#71717a]" />
          <div className="flex flex-col gap-1">
            <h3 className="font-mono text-sm font-semibold text-[#fafafa]">Geographic Breakdown</h3>
            <p className="text-xs text-[#71717a]">Top countries by visitor count</p>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {geoData.map((geo) => (
            <div key={geo.country} className="flex items-center gap-4">
              <span className="w-32 text-sm text-[#fafafa]">{geo.country}</span>
              <div className="flex-1">
                <div className="h-2 rounded-full bg-[#1c1c1e]">
                  <div className="h-2 rounded-full bg-[#2dd4bf]" style={{ width: `${geo.percentage}%` }} />
                </div>
              </div>
              <span className="w-16 text-right font-mono text-xs text-[#71717a]">{geo.visitors}</span>
              <span className="w-10 text-right font-mono text-xs text-[#2dd4bf]">{geo.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
