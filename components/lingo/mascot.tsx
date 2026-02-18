"use client"

import { useState } from "react"

const moods = {
  happy: { eyes: "^", mouth: "w", bubble: "Keep going! You're doing great!", color: "#8B5CF6" },
  excited: { eyes: "*", mouth: "D", bubble: "Amazing streak! You're on fire!", color: "#ff9600" },
  thinking: { eyes: "o", mouth: "~", bubble: "Hmm, let's try that again!", color: "#1cb0f6" },
  celebrating: { eyes: "^", mouth: "D", bubble: "PERFECT! You nailed it!", color: "#8B5CF6" },
}

export function LingoMascot({ mood }: { mood: "happy" | "excited" | "thinking" | "celebrating" }) {
  const [tapped, setTapped] = useState(false)
  const m = moods[mood]

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {/* Speech Bubble */}
      <div
        className={`rounded-2xl rounded-br-md bg-white px-4 py-3 shadow-lg transition-all duration-300 ${
          tapped ? "scale-105 opacity-100" : "scale-95 opacity-90"
        }`}
        style={{ maxWidth: 200, borderColor: m.color, borderWidth: 2 }}
      >
        <p className="text-sm font-bold" style={{ color: m.color }}>{m.bubble}</p>
      </div>

      {/* Owl Mascot */}
      <button
        onClick={() => setTapped(!tapped)}
        className="group relative flex h-20 w-20 items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-95"
        aria-label="LingoFlow mascot"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-lg">
          {/* Body */}
          <ellipse cx="50" cy="58" rx="32" ry="36" fill={m.color} />
          {/* Belly */}
          <ellipse cx="50" cy="65" rx="22" ry="24" fill="white" opacity="0.9" />
          {/* Left eye white */}
          <circle cx="38" cy="42" r="14" fill="white" />
          {/* Right eye white */}
          <circle cx="62" cy="42" r="14" fill="white" />
          {/* Left pupil */}
          <circle cx="38" cy="44" r="7" fill="#333" />
          {/* Right pupil */}
          <circle cx="62" cy="44" r="7" fill="#333" />
          {/* Left eye shine */}
          <circle cx="35" cy="41" r="3" fill="white" />
          {/* Right eye shine */}
          <circle cx="59" cy="41" r="3" fill="white" />
          {/* Beak */}
          <path d="M 45 52 L 50 60 L 55 52 Z" fill="#ff9600" />
          {/* Left eyebrow */}
          <path
            d={mood === "celebrating" ? "M 26 30 Q 32 24 44 28" : mood === "thinking" ? "M 26 32 Q 32 28 44 32" : "M 26 30 Q 32 26 44 30"}
            stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round"
          />
          {/* Right eyebrow */}
          <path
            d={mood === "celebrating" ? "M 56 28 Q 68 24 74 30" : mood === "thinking" ? "M 56 32 Q 68 28 74 32" : "M 56 30 Q 68 26 74 30"}
            stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round"
          />
          {/* Left wing */}
          <ellipse cx="20" cy="60" rx="10" ry="18" fill={m.color} opacity="0.8">
            <animateTransform
              attributeName="transform"
              type="rotate"
              values={mood === "celebrating" ? "-10 20 60; 10 20 60; -10 20 60" : "0 20 60; -5 20 60; 0 20 60"}
              dur={mood === "celebrating" ? "0.4s" : "2s"}
              repeatCount="indefinite"
            />
          </ellipse>
          {/* Right wing */}
          <ellipse cx="80" cy="60" rx="10" ry="18" fill={m.color} opacity="0.8">
            <animateTransform
              attributeName="transform"
              type="rotate"
              values={mood === "celebrating" ? "10 80 60; -10 80 60; 10 80 60" : "0 80 60; 5 80 60; 0 80 60"}
              dur={mood === "celebrating" ? "0.4s" : "2s"}
              repeatCount="indefinite"
            />
          </ellipse>
          {/* Feet */}
          <ellipse cx="40" cy="92" rx="8" ry="4" fill="#ff9600" />
          <ellipse cx="60" cy="92" rx="8" ry="4" fill="#ff9600" />
          {/* Cheeks */}
          {(mood === "happy" || mood === "celebrating") && (
            <>
              <circle cx="28" cy="54" r="5" fill="#ff9600" opacity="0.3" />
              <circle cx="72" cy="54" r="5" fill="#ff9600" opacity="0.3" />
            </>
          )}
        </svg>
      </button>
    </div>
  )
}
