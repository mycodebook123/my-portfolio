"use client"

import { useState } from "react"
import { Bell, UserPlus, CreditCard, AlertCircle, Settings, CheckCheck, Trash2, Info } from "lucide-react"

type NotificationCategory = "All" | "Alerts" | "Payments" | "Users" | "System"

interface Notification {
  id: number
  title: string
  detail: string
  time: string
  category: NotificationCategory
  read: boolean
  icon: typeof Bell
  color: string
}

const initialNotifications: Notification[] = [
  { id: 1, title: "New user registered", detail: "sarah.eth joined the platform and completed onboarding.", time: "2 min ago", category: "Users", read: false, icon: UserPlus, color: "text-[#2dd4bf]" },
  { id: 2, title: "Payment received", detail: "$1,250.00 from Enterprise plan - Invoice #INV-2026-0142.", time: "15 min ago", category: "Payments", read: false, icon: CreditCard, color: "text-[#2dd4bf]" },
  { id: 3, title: "API latency spike detected", detail: "Average response time exceeded 500ms threshold for 5 minutes.", time: "3 hrs ago", category: "Alerts", read: false, icon: AlertCircle, color: "text-[#f59e0b]" },
  { id: 4, title: "Team member added", detail: "daniel@company.io accepted the invite and joined the workspace.", time: "5 hrs ago", category: "Users", read: true, icon: UserPlus, color: "text-[#2dd4bf]" },
  { id: 5, title: "Subscription upgraded", detail: "Account #4521 upgraded from Starter to Pro plan.", time: "8 hrs ago", category: "Payments", read: true, icon: CreditCard, color: "text-[#22c55e]" },
  { id: 6, title: "System maintenance scheduled", detail: "Planned downtime on Feb 20, 2026 from 2:00 AM - 4:00 AM UTC.", time: "1 day ago", category: "System", read: false, icon: Settings, color: "text-[#71717a]" },
  { id: 7, title: "Security alert", detail: "Unusual login attempt detected from new IP address 192.168.1.45.", time: "1 day ago", category: "Alerts", read: true, icon: AlertCircle, color: "text-[#ef4444]" },
  { id: 8, title: "New feature released", detail: "Dark mode v2 is now available. Check settings to enable.", time: "2 days ago", category: "System", read: true, icon: Info, color: "text-[#71717a]" },
  { id: 9, title: "Payment failed", detail: "Recurring payment for account #3892 failed. Card expired.", time: "2 days ago", category: "Payments", read: false, icon: CreditCard, color: "text-[#ef4444]" },
  { id: 10, title: "User deactivated", detail: "oliver@dev.co account was deactivated after 90 days of inactivity.", time: "3 days ago", category: "Users", read: true, icon: UserPlus, color: "text-[#71717a]" },
]

const categories: NotificationCategory[] = ["All", "Alerts", "Payments", "Users", "System"]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications)
  const [activeCategory, setActiveCategory] = useState<NotificationCategory>("All")

  const filtered = activeCategory === "All" ? notifications : notifications.filter((n) => n.category === activeCategory)
  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const dismissNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-mono text-2xl font-bold">Notifications</h1>
          <p className="text-sm text-[#71717a]">
            {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}.` : "All caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="flex items-center gap-2 rounded-lg border border-[#1c1c1e] bg-[#0f0f11] px-4 py-2 text-sm font-medium text-[#71717a] transition-colors hover:text-[#fafafa]"
          >
            <CheckCheck className="h-4 w-4" />
            Mark all as read
          </button>
        )}
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto">
        {categories.map((cat) => {
          const count = cat === "All" ? notifications.length : notifications.filter((n) => n.category === cat).length
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[#2dd4bf] text-[#09090b]"
                  : "bg-[#1c1c1e] text-[#71717a] hover:text-[#fafafa]"
              }`}
            >
              {cat}
              <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                activeCategory === cat ? "bg-[#09090b]/20 text-[#09090b]" : "bg-[#09090b] text-[#71717a]"
              }`}>
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Notifications List */}
      <div className="flex flex-col gap-2">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-[#1c1c1e] bg-[#0f0f11] py-16 text-center">
            <Bell className="h-8 w-8 text-[#71717a]" />
            <p className="text-sm text-[#71717a]">No notifications in this category.</p>
          </div>
        ) : (
          filtered.map((notification) => (
            <div
              key={notification.id}
              className={`group flex items-start gap-4 rounded-xl border p-4 transition-colors ${
                notification.read
                  ? "border-[#1c1c1e] bg-[#0f0f11]"
                  : "border-[#2dd4bf]/20 bg-[#2dd4bf]/5"
              }`}
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1c1c1e] ${notification.color}`}>
                <notification.icon className="h-5 w-5" />
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#fafafa]">{notification.title}</span>
                  {!notification.read && (
                    <span className="h-2 w-2 rounded-full bg-[#2dd4bf]" />
                  )}
                </div>
                <p className="text-xs leading-relaxed text-[#71717a]">{notification.detail}</p>
                <span className="text-xs text-[#2dd4bf]">{notification.time}</span>
              </div>
              <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                {!notification.read && (
                  <button
                    onClick={() => markAsRead(notification.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-[#71717a] transition-colors hover:bg-[#1c1c1e] hover:text-[#2dd4bf]"
                    aria-label="Mark as read"
                    title="Mark as read"
                  >
                    <CheckCheck className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={() => dismissNotification(notification.id)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[#71717a] transition-colors hover:bg-[#1c1c1e] hover:text-[#ef4444]"
                  aria-label="Dismiss"
                  title="Dismiss"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
