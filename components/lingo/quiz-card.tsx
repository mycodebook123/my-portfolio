"use client"

import { useState } from "react"
import { CheckCircle2, XCircle, Volume2 } from "lucide-react"

const questions = [
  {
    prompt: "How do you say 'Thank you' in Amharic?",
    options: ["Selam", "Ameseginalehu", "Dehna", "Igziabher"],
    correct: 1,
    explanation: {
      success: "Correct! 'Ameseginalehu' means 'Thank you' in Amharic.",
      fail: "Not quite! The correct answer is 'Ameseginalehu'.",
    },
  },
]

export function QuizCard({ onAnswer }: { onAnswer?: (correct: boolean) => void }) {
  const [selected, setSelected] = useState<number | null>(null)
  const question = questions[0]

  const handleSelect = (idx: number) => {
    setSelected(idx)
    onAnswer?.(idx === question.correct)
  }

  return (
    <div className="flex flex-col gap-5 rounded-2xl border-2 border-[#e5e5e5] bg-white p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-1.5 rounded-full bg-[#8B5CF6]" />
          <h3 className="text-base font-extrabold text-[#333]">Daily Quiz</h3>
        </div>
        <button
          onClick={() => {
            const utterance = new SpeechSynthesisUtterance(question.options[question.correct])
            utterance.rate = 0.8
            window.speechSynthesis.speak(utterance)
          }}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ede9fe] text-[#8B5CF6] transition-colors hover:bg-[#ddd6fe]"
          aria-label="Listen to pronunciation"
        >
          <Volume2 className="h-5 w-5" />
        </button>
      </div>

      {/* Progress dots */}
      <div className="flex items-center gap-2">
        <div className={`h-2.5 flex-1 rounded-full ${selected !== null ? (selected === question.correct ? "bg-[#8B5CF6]" : "bg-[#ff4b4b]") : "bg-[#e5e5e5]"}`} />
        <div className="h-2.5 flex-1 rounded-full bg-[#e5e5e5]" />
        <div className="h-2.5 flex-1 rounded-full bg-[#e5e5e5]" />
      </div>

      <p className="text-lg font-bold text-[#333]">{question.prompt}</p>

      <div className="flex flex-col gap-3">
        {question.options.map((option, idx) => {
          const isSelected = selected === idx
          const isCorrect = idx === question.correct
          let borderColor = "#e5e5e5"
          let bgColor = "white"
          let textColor = "#333"
          let shadow = ""

          if (selected !== null) {
            if (isCorrect) {
              borderColor = "#8B5CF6"
              bgColor = "#ede9fe"
              textColor = "#7c3aed"
              shadow = "0 2px 0 #8B5CF6"
            } else if (isSelected && !isCorrect) {
              borderColor = "#ff4b4b"
              bgColor = "#fff1f1"
              textColor = "#ea2b2b"
              shadow = "0 2px 0 #ff4b4b"
            }
          } else {
            shadow = "0 2px 0 #e5e5e5"
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={selected !== null}
              className="flex items-center justify-between rounded-xl border-2 px-5 py-4 text-left text-base font-bold transition-all hover:bg-[#f7f7f7] active:translate-y-0.5 active:shadow-none disabled:cursor-default disabled:hover:bg-transparent"
              style={{ borderColor, backgroundColor: bgColor, color: textColor, boxShadow: shadow }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-lg border-2 text-sm font-extrabold"
                  style={{ borderColor, color: selected !== null && (isCorrect || isSelected) ? textColor : "#afafaf" }}
                >
                  {idx + 1}
                </span>
                <span>{option}</span>
              </div>
              {selected !== null && isCorrect && <CheckCircle2 className="h-5 w-5 text-[#8B5CF6]" />}
              {selected !== null && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-[#ff4b4b]" />}
            </button>
          )
        })}
      </div>

      {selected !== null && (
        <div
          className="rounded-xl p-4 text-sm font-bold"
          style={{
            backgroundColor: selected === question.correct ? "#ede9fe" : "#fff1f1",
            color: selected === question.correct ? "#7c3aed" : "#ea2b2b",
          }}
        >
          {selected === question.correct ? question.explanation.success : question.explanation.fail}
        </div>
      )}

      {selected !== null && (
        <button
          className="rounded-2xl px-8 py-3.5 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_4px_0_#6d3fd4] transition-all hover:brightness-105 active:translate-y-1 active:shadow-none"
          style={{ backgroundColor: "#8B5CF6" }}
          onClick={() => setSelected(null)}
        >
          Continue
        </button>
      )}
    </div>
  )
}
