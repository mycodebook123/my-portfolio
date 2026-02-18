"use client"

import { Star, Trophy, BookOpen } from "lucide-react"

export function LingoHero() {
  return (
    <section className="relative overflow-hidden px-6 py-16">
      {/* Fun background shapes */}
      <div className="absolute left-10 top-10 h-20 w-20 rounded-full bg-[#8B5CF6]/10" />
      <div className="absolute right-20 top-20 h-14 w-14 rounded-full bg-[#ff9600]/10" />
      <div className="absolute bottom-10 left-1/4 h-16 w-16 rounded-full bg-[#1cb0f6]/10" />
      <div className="absolute bottom-20 right-10 h-12 w-12 rounded-full bg-[#ff4b4b]/10" />

      <div className="relative mx-auto max-w-4xl text-center">
        {/* Mini mascot */}
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center">
          <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-md">
            <ellipse cx="50" cy="58" rx="32" ry="36" fill="#8B5CF6" />
            <ellipse cx="50" cy="65" rx="22" ry="24" fill="white" opacity="0.9" />
            <circle cx="38" cy="42" r="14" fill="white" />
            <circle cx="62" cy="42" r="14" fill="white" />
            <circle cx="38" cy="44" r="7" fill="#333" />
            <circle cx="62" cy="44" r="7" fill="#333" />
            <circle cx="35" cy="41" r="3" fill="white" />
            <circle cx="59" cy="41" r="3" fill="white" />
            <path d="M 45 52 L 50 60 L 55 52 Z" fill="#ff9600" />
            <circle cx="28" cy="54" r="5" fill="#ff9600" opacity="0.3" />
            <circle cx="72" cy="54" r="5" fill="#ff9600" opacity="0.3" />
            <ellipse cx="40" cy="92" rx="8" ry="4" fill="#ff9600" />
            <ellipse cx="60" cy="92" rx="8" ry="4" fill="#ff9600" />
          </svg>
        </div>
        <h1 className="text-balance text-4xl font-extrabold text-[#333] sm:text-5xl lg:text-6xl">
          The free, fun, and
          <br />
          <span className="text-[#8B5CF6]">effective</span> way to learn!
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-pretty text-base leading-relaxed text-[#777]">
          Master new languages through bite-sized lessons, daily streaks, and friendly competition.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => document.getElementById("languages")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-2xl bg-[#8B5CF6] px-8 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_4px_0_#6d3fd4] transition-all hover:brightness-105 active:translate-y-1 active:shadow-none"
          >
            Get Started
          </button>
          <button
            onClick={() => document.getElementById("progress")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-2xl border-2 border-[#e5e5e5] bg-white px-8 py-4 text-base font-extrabold uppercase tracking-wide text-[#8B5CF6] transition-all hover:bg-[#f7f7f7] active:translate-y-0.5"
          >
            I Already Have an Account
          </button>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          {[
            { icon: Star, value: "150+", label: "Lessons", color: "#ff9600", bg: "#fff8e1" },
            { icon: Trophy, value: "12", label: "Achievements", color: "#ff4b4b", bg: "#fff1f1" },
            { icon: BookOpen, value: "5", label: "Languages", color: "#8B5CF6", bg: "#ede9fe" },
          ].map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-2 rounded-2xl border-2 border-[#e5e5e5] bg-white px-8 py-5 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: s.bg }}>
                <s.icon className="h-5 w-5" style={{ color: s.color }} />
              </div>
              <span className="text-2xl font-extrabold text-[#333]">{s.value}</span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#afafaf]">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
