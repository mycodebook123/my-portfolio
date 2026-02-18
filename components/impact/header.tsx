"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { CleanWaterIcon } from "@/components/impact/clean-water-icon"

export function ImpactHeader({ onDonate }: { onDonate: () => void }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e8e8e8] bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-[#999] transition-colors hover:text-[#1a1a2e]">
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm font-medium">Portfolio</span>
        </Link>
        <div className="flex items-center gap-2">
          <CleanWaterIcon className="h-6 w-6 text-[#0077b6]" />
          <span className="text-base font-bold tracking-wide text-[#1a1a2e]">
            CLEAN<span className="text-[#0077b6]"> WATER</span>
          </span>
        </div>
        <button
          onClick={onDonate}
          className="rounded-full bg-[#0077b6] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#005f8f] active:scale-95"
        >
          Donate Now
        </button>
      </nav>
    </header>
  )
}
