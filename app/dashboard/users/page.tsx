"use client"

import { useState } from "react"
import { Users, UserPlus, UserCheck, UserX, Search, ChevronLeft, ChevronRight } from "lucide-react"

const statsData = [
  { title: "Total Users", value: "12,842", change: "+8.3%", icon: Users },
  { title: "Active Users", value: "9,124", change: "+12.1%", icon: UserCheck },
  { title: "New This Month", value: "1,203", change: "+24.5%", icon: UserPlus },
  { title: "Churned", value: "342", change: "-5.2%", icon: UserX },
]

const allUsers = [
  { name: "Sarah Mitchell", email: "sarah@company.io", role: "Admin", status: "Active", joined: "Jan 12, 2026" },
  { name: "Daniel Thompson", email: "daniel@startup.co", role: "Editor", status: "Active", joined: "Jan 15, 2026" },
  { name: "Anika Patel", email: "anika@design.dev", role: "Viewer", status: "Active", joined: "Jan 20, 2026" },
  { name: "Marcus Lee", email: "marcus@agency.com", role: "Admin", status: "Inactive", joined: "Dec 8, 2025" },
  { name: "Elena Rodriguez", email: "elena@tech.io", role: "Editor", status: "Active", joined: "Feb 1, 2026" },
  { name: "James Wright", email: "james@corp.net", role: "Viewer", status: "Active", joined: "Feb 5, 2026" },
  { name: "Fatima Ahmed", email: "fatima@startup.io", role: "Admin", status: "Active", joined: "Jan 28, 2026" },
  { name: "Oliver Chen", email: "oliver@dev.co", role: "Editor", status: "Inactive", joined: "Nov 15, 2025" },
  { name: "Grace Kim", email: "grace@design.co", role: "Viewer", status: "Active", joined: "Feb 10, 2026" },
  { name: "Noah Williams", email: "noah@enterprise.io", role: "Admin", status: "Active", joined: "Feb 12, 2026" },
  { name: "Lily Nakamura", email: "lily@studio.jp", role: "Editor", status: "Active", joined: "Jan 5, 2026" },
  { name: "Ben Harper", email: "ben@agency.uk", role: "Viewer", status: "Inactive", joined: "Oct 20, 2025" },
]

const ITEMS_PER_PAGE = 6

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)

  const filtered = allUsers.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = roleFilter === "All" || user.role === roleFilter
    const matchesStatus = statusFilter === "All" || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paged = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-mono text-2xl font-bold">Users</h1>
        <p className="text-sm text-[#71717a]">Manage your platform users and permissions.</p>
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
              <span className="text-xs font-medium text-[#2dd4bf]">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717a]" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1) }}
            className="h-9 w-full rounded-lg border border-[#1c1c1e] bg-[#0f0f11] pl-9 pr-4 text-sm text-[#fafafa] placeholder-[#71717a] outline-none focus:border-[#2dd4bf]/50"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => { setRoleFilter(e.target.value); setCurrentPage(1) }}
          className="h-9 rounded-lg border border-[#1c1c1e] bg-[#0f0f11] px-3 text-sm text-[#fafafa] outline-none focus:border-[#2dd4bf]/50"
        >
          <option value="All">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Editor">Editor</option>
          <option value="Viewer">Viewer</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1) }}
          className="h-9 rounded-lg border border-[#1c1c1e] bg-[#0f0f11] px-3 text-sm text-[#fafafa] outline-none focus:border-[#2dd4bf]/50"
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11]">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1c1c1e]">
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-[#71717a]">Name</th>
                <th className="hidden px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-[#71717a] sm:table-cell">Email</th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-[#71717a]">Role</th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-[#71717a]">Status</th>
                <th className="hidden px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-[#71717a] md:table-cell">Joined</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((user) => (
                <tr key={user.email} className="border-b border-[#1c1c1e] last:border-0">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2dd4bf]/10 text-xs font-bold text-[#2dd4bf]">
                        {user.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="text-sm font-medium text-[#fafafa]">{user.name}</span>
                    </div>
                  </td>
                  <td className="hidden px-5 py-3 text-sm text-[#71717a] sm:table-cell">{user.email}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      user.role === "Admin" ? "bg-[#2dd4bf]/10 text-[#2dd4bf]" :
                      user.role === "Editor" ? "bg-[#f59e0b]/10 text-[#f59e0b]" :
                      "bg-[#71717a]/10 text-[#71717a]"
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${user.status === "Active" ? "text-[#2dd4bf]" : "text-[#ef4444]"}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${user.status === "Active" ? "bg-[#2dd4bf]" : "bg-[#ef4444]"}`} />
                      {user.status}
                    </span>
                  </td>
                  <td className="hidden px-5 py-3 text-sm text-[#71717a] md:table-cell">{user.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-[#1c1c1e] px-5 py-3">
          <span className="text-xs text-[#71717a]">
            Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1c1c1e] text-[#71717a] transition-colors hover:text-[#fafafa] disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                  currentPage === i + 1 ? "bg-[#2dd4bf] text-[#09090b]" : "border border-[#1c1c1e] text-[#71717a] hover:text-[#fafafa]"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1c1c1e] text-[#71717a] transition-colors hover:text-[#fafafa] disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
