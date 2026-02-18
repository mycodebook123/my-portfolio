"use client"

import { useState } from "react"
import { LingoHeader } from "@/components/lingo/header"
import { LingoHero } from "@/components/lingo/hero"
import { LanguageCards } from "@/components/lingo/language-cards"
import { ProgressSection } from "@/components/lingo/progress-section"
import { QuizCard } from "@/components/lingo/quiz-card"
import { LeaderboardSection } from "@/components/lingo/leaderboard"
import { LingoMascot } from "@/components/lingo/mascot"

export default function LingoFlowPage() {
  const [mascotMood, setMascotMood] = useState<"happy" | "excited" | "thinking" | "celebrating">("happy")

  return (
    <div className="min-h-screen bg-[#f7f7f7]" style={{ colorScheme: "light" }}>
      <LingoHeader />
      <LingoHero />
      <LanguageCards />
      <ProgressSection />
      <div className="mx-auto grid max-w-6xl gap-6 px-6 pb-12 lg:grid-cols-2">
        <QuizCard onAnswer={(correct) => setMascotMood(correct ? "celebrating" : "thinking")} />
        <LeaderboardSection />
      </div>
      <LingoMascot mood={mascotMood} />
      <footer className="border-t border-[#e5e5e5] bg-white py-8 text-center">
        <p className="text-sm text-[#777]">A portfolio project by Meklit Workineh Daba</p>
      </footer>
    </div>
  )
}
