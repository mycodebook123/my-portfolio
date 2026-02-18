"use client"

import { useState } from "react"
import { User, Palette, Bell, Shield, Key, Copy, Check, Eye, EyeOff } from "lucide-react"

const sections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "api", label: "API Keys", icon: Key },
]

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile")
  const [profileName, setProfileName] = useState("Meklit Workineh Daba")
  const [profileEmail, setProfileEmail] = useState("meklitworkneh780@gmail.com")
  const [theme, setTheme] = useState("dark")
  const [notifEmail, setNotifEmail] = useState(true)
  const [notifPush, setNotifPush] = useState(true)
  const [notifAlerts, setNotifAlerts] = useState(true)
  const [notifMarketing, setNotifMarketing] = useState(false)
  const [copiedKey, setCopiedKey] = useState(false)
  const [showKey, setShowKey] = useState(false)
  const [savedProfile, setSavedProfile] = useState(false)

  const apiKey = "sk_live_mw_2026_a8b3c4d5e6f7g8h9i0j1"

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey)
    setCopiedKey(true)
    setTimeout(() => setCopiedKey(false), 2000)
  }

  const handleSaveProfile = () => {
    setSavedProfile(true)
    setTimeout(() => setSavedProfile(false), 2000)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-mono text-2xl font-bold">Settings</h1>
        <p className="text-sm text-[#71717a]">Manage your account and preferences.</p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Section Nav */}
        <nav className="flex flex-row gap-1 overflow-x-auto lg:w-56 lg:shrink-0 lg:flex-col">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm transition-colors ${
                activeSection === section.id
                  ? "bg-[#2dd4bf]/10 text-[#2dd4bf]"
                  : "text-[#71717a] hover:bg-[#1c1c1e] hover:text-[#fafafa]"
              }`}
            >
              <section.icon className="h-4 w-4" />
              {section.label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="flex-1">
          {/* Profile */}
          {activeSection === "profile" && (
            <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-6">
              <h2 className="font-mono text-lg font-semibold text-[#fafafa]">Profile</h2>
              <p className="mt-1 text-xs text-[#71717a]">Manage your public profile information.</p>
              <div className="mt-6 flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2dd4bf] text-xl font-bold text-[#09090b]">
                    M
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#fafafa]">{profileName}</p>
                    <p className="text-xs text-[#71717a]">Admin</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="settings-name" className="text-sm font-medium text-[#fafafa]">Full Name</label>
                  <input
                    id="settings-name"
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="rounded-lg border border-[#1c1c1e] bg-[#09090b] px-4 py-2.5 text-sm text-[#fafafa] outline-none focus:border-[#2dd4bf]/50"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="settings-email" className="text-sm font-medium text-[#fafafa]">Email</label>
                  <input
                    id="settings-email"
                    type="email"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="rounded-lg border border-[#1c1c1e] bg-[#09090b] px-4 py-2.5 text-sm text-[#fafafa] outline-none focus:border-[#2dd4bf]/50"
                  />
                </div>
                <button
                  onClick={handleSaveProfile}
                  className="flex w-fit items-center gap-2 rounded-lg bg-[#2dd4bf] px-5 py-2.5 text-sm font-semibold text-[#09090b] transition-opacity hover:opacity-80"
                >
                  {savedProfile ? <><Check className="h-4 w-4" /> Saved</> : "Save Changes"}
                </button>
              </div>
            </div>
          )}

          {/* Appearance */}
          {activeSection === "appearance" && (
            <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-6">
              <h2 className="font-mono text-lg font-semibold text-[#fafafa]">Appearance</h2>
              <p className="mt-1 text-xs text-[#71717a]">Customize the look and feel of your dashboard.</p>
              <div className="mt-6 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-[#fafafa]">Theme</span>
                  <div className="flex gap-3">
                    {[
                      { value: "dark", label: "Dark", bg: "bg-[#09090b]", border: "border-[#fafafa]" },
                      { value: "light", label: "Light", bg: "bg-[#fafafa]", border: "border-[#09090b]" },
                      { value: "system", label: "System", bg: "bg-gradient-to-r from-[#09090b] to-[#fafafa]", border: "border-[#71717a]" },
                    ].map((t) => (
                      <button
                        key={t.value}
                        onClick={() => setTheme(t.value)}
                        className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                          theme === t.value ? `${t.border} border-2` : "border-[#1c1c1e]"
                        }`}
                      >
                        <div className={`h-12 w-20 rounded-lg ${t.bg}`} />
                        <span className={`text-xs font-medium ${theme === t.value ? "text-[#fafafa]" : "text-[#71717a]"}`}>{t.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-[#fafafa]">Accent Color</span>
                  <div className="flex gap-3">
                    {["#2dd4bf", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"].map((color) => (
                      <button
                        key={color}
                        className="h-8 w-8 rounded-full border-2 border-transparent transition-all hover:scale-110"
                        style={{ backgroundColor: color }}
                        aria-label={`Accent color ${color}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#71717a]">Theme preferences are for demo purposes only.</p>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeSection === "notifications" && (
            <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-6">
              <h2 className="font-mono text-lg font-semibold text-[#fafafa]">Notification Preferences</h2>
              <p className="mt-1 text-xs text-[#71717a]">Choose how and when you want to be notified.</p>
              <div className="mt-6 flex flex-col gap-4">
                {[
                  { label: "Email Notifications", description: "Receive email updates about activity.", value: notifEmail, setter: setNotifEmail },
                  { label: "Push Notifications", description: "Get push notifications on your devices.", value: notifPush, setter: setNotifPush },
                  { label: "Security Alerts", description: "Important alerts about your account security.", value: notifAlerts, setter: setNotifAlerts },
                  { label: "Marketing Emails", description: "News, product updates, and promotions.", value: notifMarketing, setter: setNotifMarketing },
                ].map((pref) => (
                  <div key={pref.label} className="flex items-center justify-between rounded-lg border border-[#1c1c1e] p-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-[#fafafa]">{pref.label}</span>
                      <span className="text-xs text-[#71717a]">{pref.description}</span>
                    </div>
                    <button
                      onClick={() => pref.setter(!pref.value)}
                      className={`relative h-6 w-11 rounded-full transition-colors ${pref.value ? "bg-[#2dd4bf]" : "bg-[#1c1c1e]"}`}
                      role="switch"
                      aria-checked={pref.value}
                    >
                      <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-[#fafafa] transition-transform ${pref.value ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security */}
          {activeSection === "security" && (
            <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-6">
              <h2 className="font-mono text-lg font-semibold text-[#fafafa]">Security</h2>
              <p className="mt-1 text-xs text-[#71717a]">Manage your password and security settings.</p>
              <div className="mt-6 flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="current-pw" className="text-sm font-medium text-[#fafafa]">Current Password</label>
                  <input
                    id="current-pw"
                    type="password"
                    placeholder="Enter current password"
                    className="rounded-lg border border-[#1c1c1e] bg-[#09090b] px-4 py-2.5 text-sm text-[#fafafa] outline-none focus:border-[#2dd4bf]/50 placeholder:text-[#71717a]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="new-pw" className="text-sm font-medium text-[#fafafa]">New Password</label>
                  <input
                    id="new-pw"
                    type="password"
                    placeholder="Enter new password"
                    className="rounded-lg border border-[#1c1c1e] bg-[#09090b] px-4 py-2.5 text-sm text-[#fafafa] outline-none focus:border-[#2dd4bf]/50 placeholder:text-[#71717a]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="confirm-pw" className="text-sm font-medium text-[#fafafa]">Confirm New Password</label>
                  <input
                    id="confirm-pw"
                    type="password"
                    placeholder="Confirm new password"
                    className="rounded-lg border border-[#1c1c1e] bg-[#09090b] px-4 py-2.5 text-sm text-[#fafafa] outline-none focus:border-[#2dd4bf]/50 placeholder:text-[#71717a]"
                  />
                </div>
                <button className="flex w-fit items-center gap-2 rounded-lg bg-[#2dd4bf] px-5 py-2.5 text-sm font-semibold text-[#09090b] transition-opacity hover:opacity-80">
                  Update Password
                </button>
                <div className="flex items-center justify-between rounded-lg border border-[#1c1c1e] p-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-[#fafafa]">Two-Factor Authentication</span>
                    <span className="text-xs text-[#71717a]">Add an extra layer of security to your account.</span>
                  </div>
                  <button className="rounded-lg border border-[#1c1c1e] px-4 py-2 text-xs font-medium text-[#71717a] transition-colors hover:text-[#fafafa]">
                    Enable
                  </button>
                </div>
                <p className="text-xs text-[#71717a]">Security settings are for demo purposes only.</p>
              </div>
            </div>
          )}

          {/* API Keys */}
          {activeSection === "api" && (
            <div className="rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-6">
              <h2 className="font-mono text-lg font-semibold text-[#fafafa]">API Keys</h2>
              <p className="mt-1 text-xs text-[#71717a]">Manage your API keys for external integrations.</p>
              <div className="mt-6 flex flex-col gap-5">
                <div className="rounded-lg border border-[#1c1c1e] p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-[#fafafa]">Live API Key</span>
                      <span className="text-xs text-[#71717a]">Created Jan 1, 2026</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowKey(!showKey)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1c1c1e] text-[#71717a] transition-colors hover:text-[#fafafa]"
                        aria-label={showKey ? "Hide key" : "Show key"}
                      >
                        {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                      <button
                        onClick={handleCopyKey}
                        className="flex h-8 items-center gap-1.5 rounded-lg border border-[#1c1c1e] px-3 text-xs font-medium text-[#71717a] transition-colors hover:text-[#fafafa]"
                      >
                        {copiedKey ? <><Check className="h-3 w-3 text-[#2dd4bf]" /> Copied</> : <><Copy className="h-3 w-3" /> Copy</>}
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 rounded-lg bg-[#09090b] px-4 py-2.5">
                    <code className="font-mono text-xs text-[#71717a]">
                      {showKey ? apiKey : "sk_live_mw_2026_••••••••••••••"}
                    </code>
                  </div>
                </div>
                <button className="flex w-fit items-center gap-2 rounded-lg border border-[#1c1c1e] px-4 py-2.5 text-sm font-medium text-[#71717a] transition-colors hover:text-[#fafafa]">
                  <Key className="h-4 w-4" />
                  Generate New Key
                </button>
                <p className="text-xs text-[#71717a]">API keys are for demo purposes only.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
