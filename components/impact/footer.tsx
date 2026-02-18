"use client"

import { CleanWaterIcon } from "@/components/impact/clean-water-icon"

const footerLinks = [
  { label: "About", targetId: "mission" },
  { label: "Projects", targetId: "programs" },
  { label: "Volunteer", targetId: "volunteer" },
]

export function ImpactFooter() {
  return (
    <footer className="border-t border-[#e8e8e8] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-2">
            <CleanWaterIcon className="h-6 w-6 text-[#0077b6]" />
            <span className="text-base font-bold tracking-wide text-[#1a1a2e]">
              CLEAN<span className="text-[#0077b6]"> WATER</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#666]">
            {footerLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => document.getElementById(link.targetId)?.scrollIntoView({ behavior: "smooth" })}
                className="transition-colors hover:text-[#1a1a2e]"
              >
                {link.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#999]">
            A portfolio project by Meklit Workineh Daba. Inspired by charity: water.
          </p>
        </div>
      </div>
    </footer>
  )
}
