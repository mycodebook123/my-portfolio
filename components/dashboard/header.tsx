"use client"

import { useState } from "react"
import { Search, Bell, Menu, X, UserPlus, CreditCard, AlertCircle, CheckCheck } from "lucide-react"
import Link from "next/link"

interface HeaderNotification {
  id: number
  title: string
  detail: string
  time: string
  read: boolean
  icon: typeof Bell
  color: string
}

const initialNotifications: HeaderNotification[] = [
  { id: 1, title: "New user registered", detail: "sarah.eth joined the platform", time: "2 min ago", read: false, icon: UserPlus, color: "text-[#2dd4bf]" },
  { id: 2, title: "Payment received", detail: "$1,250.00 from Enterprise plan", time: "15 min ago", read: false, icon: CreditCard, color: "text-[#2dd4bf]" },
  { id: 3, title: "System alert", detail: "API latency spike detected", time: "3 hrs ago", read: false, icon: AlertCircle, color: "text-[#f59e0b]" },
]

export function DashboardHeader() {
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchFocused, setSearchFocused] = useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const dismissNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <header className="relative flex items-center justify-between border-b border-[#1c1c1e] bg-[#0f0f11] px-6 py-4">
      <div className="flex items-center gap-4">
        <button className="text-[#71717a] lg:hidden" aria-label="Toggle menu">
          <Menu className="h-5 w-5" />
        </button>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717a]" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
            className="h-9 w-64 rounded-lg border border-[#1c1c1e] bg-[#09090b] pl-9 pr-4 text-sm text-[#fafafa] placeholder-[#71717a] outline-none focus:border-[#2dd4bf]/50 focus:ring-1 focus:ring-[#2dd4bf]/20"
          />
          {searchFocused && searchQuery && (
            <div className="absolute left-0 top-full z-10 mt-1 w-64 rounded-lg border border-[#1c1c1e] bg-[#0f0f11] p-3 shadow-lg">
              <p className="text-xs text-[#71717a]">
                Searching for &quot;{searchQuery}&quot;...
              </p>
              <p className="mt-1 text-xs text-[#71717a]">This is a portfolio demo.</p>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative text-[#71717a] transition-colors hover:text-[#fafafa]"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#2dd4bf] text-[9px] font-bold text-[#09090b]">
              {unreadCount}
            </span>
          )}
        </button>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2dd4bf] text-sm font-bold text-[#09090b]">
          M
        </div>
      </div>

      {/* Notifications dropdown */}
      {showNotifications && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} aria-hidden="true" />
          <div className="absolute right-6 top-full z-50 mt-1 w-80 rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="font-mono text-sm font-semibold text-[#fafafa]">
                Notifications {unreadCount > 0 && <span className="ml-1 text-xs text-[#2dd4bf]">({unreadCount})</span>}
              </h4>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-[#71717a] transition-colors hover:text-[#2dd4bf]"
                    aria-label="Mark all as read"
                    title="Mark all as read"
                  >
                    <CheckCheck className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[#71717a] hover:text-[#fafafa]"
                  aria-label="Close notifications"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-6">
                <Bell className="h-6 w-6 text-[#71717a]" />
                <p className="text-xs text-[#71717a]">No notifications</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {notifications.map((n) => (
                  <div key={n.id} className={`group relative flex items-start gap-3 rounded-lg p-3 transition-colors ${n.read ? "bg-[#1c1c1e]/50" : "bg-[#1c1c1e]"}`}>
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#09090b] ${n.color}`}>
                      <n.icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex flex-1 flex-col gap-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-sm font-medium ${n.read ? "text-[#71717a]" : "text-[#fafafa]"}`}>{n.title}</span>
                        {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-[#2dd4bf]" />}
                      </div>
                      <span className="text-xs text-[#71717a]">{n.detail}</span>
                      <span className="text-xs text-[#2dd4bf]">{n.time}</span>
                    </div>
                    <button
                      onClick={() => dismissNotification(n.id)}
                      className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded opacity-0 text-[#71717a] transition-opacity hover:text-[#fafafa] group-hover:opacity-100"
                      aria-label="Dismiss notification"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <Link
              href="/dashboard/notifications"
              onClick={() => setShowNotifications(false)}
              className="mt-3 flex w-full items-center justify-center rounded-lg bg-[#1c1c1e] py-2 text-xs font-medium text-[#71717a] transition-colors hover:text-[#fafafa]"
            >
              View all notifications
            </Link>
          </div>
        </>
      )}
    </header>
  )
}
