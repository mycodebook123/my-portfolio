"use client"

import { useState } from "react"
import { Users, CheckCircle2, MapPin, Clock, Heart } from "lucide-react"

const roles = [
  { title: "Field Volunteer", location: "On-site", time: "2-4 weeks", description: "Help build wells and water systems in communities across Ethiopia." },
  { title: "Education Trainer", location: "On-site", time: "1-2 weeks", description: "Teach hygiene and sanitation practices to schools and communities." },
  { title: "Remote Support", location: "Remote", time: "Flexible", description: "Help with fundraising, social media, design, and communications." },
]

export function VolunteerSection() {
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [selectedRole, setSelectedRole] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name && email) {
      setSubmitted(true)
    }
  }

  return (
    <section id="volunteer" className="bg-[#f8f9fa] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0077b6]">Get Involved</p>
          <h2 className="text-balance text-3xl font-bold text-[#1a1a2e] sm:text-4xl">Volunteer With Us</h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[#666]">
            Join hundreds of volunteers who have made a tangible impact on communities in need of clean water.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Roles */}
          <div className="flex flex-col gap-4">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#1a1a2e]">
              <Users className="h-5 w-5 text-[#0077b6]" />
              Open Roles
            </h3>
            {roles.map((role) => (
              <button
                key={role.title}
                onClick={() => setSelectedRole(role.title)}
                className={`flex flex-col gap-2 rounded-2xl border-2 p-5 text-left transition-all ${
                  selectedRole === role.title
                    ? "border-[#0077b6] bg-[#e6f4fb]"
                    : "border-[#e8e8e8] bg-white hover:border-[#0077b6]/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-[#1a1a2e]">{role.title}</h4>
                  {selectedRole === role.title && <CheckCircle2 className="h-5 w-5 text-[#0077b6]" />}
                </div>
                <p className="text-sm leading-relaxed text-[#666]">{role.description}</p>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#0077b6]">
                    <MapPin className="h-3 w-3" /> {role.location}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#0077b6]">
                    <Clock className="h-3 w-3" /> {role.time}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Sign-up Form */}
          <div className="rounded-2xl border border-[#e8e8e8] bg-white p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e6f4fb]">
                  <Heart className="h-8 w-8 text-[#0077b6]" />
                </div>
                <h3 className="text-xl font-bold text-[#1a1a2e]">Thank you, {name}!</h3>
                <p className="text-sm leading-relaxed text-[#666]">
                  Your volunteer application has been received. We will reach out to you at <span className="font-semibold text-[#0077b6]">{email}</span> with next steps.
                </p>
                <p className="text-xs text-[#999]">This is a portfolio demo.</p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setName("")
                    setEmail("")
                    setSelectedRole("")
                  }}
                  className="mt-2 rounded-full border border-[#e8e8e8] px-6 py-2.5 text-sm font-semibold text-[#1a1a2e] transition-colors hover:bg-[#f8f9fa]"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="text-lg font-bold text-[#1a1a2e]">Sign Up to Volunteer</h3>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="vol-name" className="text-sm font-semibold text-[#1a1a2e]">Full Name</label>
                  <input
                    id="vol-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="rounded-xl border border-[#e8e8e8] bg-white px-4 py-3 text-sm text-[#1a1a2e] outline-none transition-colors focus:border-[#0077b6] placeholder:text-[#ccc]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="vol-email" className="text-sm font-semibold text-[#1a1a2e]">Email Address</label>
                  <input
                    id="vol-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-xl border border-[#e8e8e8] bg-white px-4 py-3 text-sm text-[#1a1a2e] outline-none transition-colors focus:border-[#0077b6] placeholder:text-[#ccc]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="vol-role" className="text-sm font-semibold text-[#1a1a2e]">Preferred Role</label>
                  <select
                    id="vol-role"
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="rounded-xl border border-[#e8e8e8] bg-white px-4 py-3 text-sm text-[#1a1a2e] outline-none transition-colors focus:border-[#0077b6]"
                  >
                    <option value="">Select a role...</option>
                    {roles.map((r) => (
                      <option key={r.title} value={r.title}>{r.title}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="mt-2 rounded-full bg-[#0077b6] py-3.5 text-sm font-bold text-white transition-all hover:bg-[#005f8f] active:scale-[0.98]"
                >
                  Submit Application
                </button>
                <p className="text-center text-xs text-[#999]">Portfolio demo only.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
