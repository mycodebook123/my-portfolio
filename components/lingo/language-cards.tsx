"use client"

import { useState } from "react"
import { X, CheckCircle2, XCircle } from "lucide-react"

const languages = [
  { name: "Amharic", flag: "ET", progress: 72, color: "#8B5CF6", bgColor: "#ede9fe", lessons: 24, level: "Advanced" },
  { name: "Spanish", flag: "ES", progress: 45, color: "#1cb0f6", bgColor: "#e6f7ff", lessons: 18, level: "Intermediate" },
  { name: "French", flag: "FR", progress: 30, color: "#ce82ff", bgColor: "#f3e6ff", lessons: 12, level: "Beginner II" },
  { name: "Japanese", flag: "JP", progress: 15, color: "#ff9600", bgColor: "#fff8e1", lessons: 6, level: "Beginner I" },
]

const flagEmojis: Record<string, string> = {
  ET: "\u{1F1EA}\u{1F1F9}",
  ES: "\u{1F1EA}\u{1F1F8}",
  FR: "\u{1F1EB}\u{1F1F7}",
  JP: "\u{1F1EF}\u{1F1F5}",
}

interface QuizQuestion {
  language: string
  prompt: string
  options: string[]
  correct: number
  explanation: string
}

const quizzes: Record<string, QuizQuestion> = {
  ET: {
    language: "Amharic",
    prompt: "How do you say 'Hello' in Amharic?",
    options: ["Selam", "Dehna", "Ameseginalehu", "Betam"],
    correct: 0,
    explanation: "'Selam' means 'Hello' or 'Peace' in Amharic.",
  },
  ES: {
    language: "Spanish",
    prompt: "What does 'Mariposa' mean in English?",
    options: ["Butterfly", "Flower", "Mountain", "River"],
    correct: 0,
    explanation: "'Mariposa' means 'Butterfly' in Spanish.",
  },
  FR: {
    language: "French",
    prompt: "How do you say 'Thank you' in French?",
    options: ["Bonjour", "Merci", "Au revoir", "S'il vous plait"],
    correct: 1,
    explanation: "'Merci' means 'Thank you' in French.",
  },
  JP: {
    language: "Japanese",
    prompt: "What does 'Sakura' mean in English?",
    options: ["Sun", "Moon", "Cherry Blossom", "Mountain"],
    correct: 2,
    explanation: "'Sakura' means 'Cherry Blossom' in Japanese.",
  },
}

export function LanguageCards() {
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null)
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null)

  const quiz = activeQuiz ? quizzes[activeQuiz] : null

  const closeQuiz = () => {
    setActiveQuiz(null)
    setQuizAnswer(null)
  }

  return (
    <section id="languages" className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="h-8 w-1.5 rounded-full bg-[#8B5CF6]" />
        <h2 className="text-xl font-extrabold text-[#333]">Continue Learning</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {languages.map((lang) => (
          <button
            key={lang.flag}
            onClick={() => setActiveQuiz(lang.flag)}
            className="group flex flex-col gap-4 rounded-2xl border-2 border-[#e5e5e5] bg-white p-5 text-left transition-all hover:border-[#8B5CF6]/40 hover:shadow-md active:translate-y-0.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-4xl">{flagEmojis[lang.flag]}</span>
              <span
                className="rounded-lg px-2.5 py-1 text-xs font-extrabold uppercase"
                style={{ backgroundColor: lang.bgColor, color: lang.color }}
              >
                {lang.level}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#333]">{lang.name}</h3>
              <p className="text-sm text-[#afafaf]">{lang.lessons} lessons completed</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#afafaf]">Progress</span>
                <span className="text-xs font-extrabold" style={{ color: lang.color }}>{lang.progress}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-[#e5e5e5]">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${lang.progress}%`, backgroundColor: lang.color }}
                />
              </div>
            </div>
            <span className="text-xs font-bold text-[#8B5CF6] opacity-0 transition-opacity group-hover:opacity-100">
              Click for a mini quiz
            </span>
          </button>
        ))}
      </div>

      {/* Mini Quiz Modal */}
      {quiz && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={closeQuiz} aria-hidden="true" />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
              <button
                onClick={closeQuiz}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#f7f7f7] text-[#afafaf] transition-colors hover:bg-[#eee] hover:text-[#333]"
                aria-label="Close quiz"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-1 flex items-center gap-2">
                <span className="text-2xl">{flagEmojis[activeQuiz!]}</span>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#8B5CF6]">{quiz.language} Quiz</span>
              </div>

              <h3 className="mt-3 text-lg font-bold text-[#333]">{quiz.prompt}</h3>

              <div className="mt-5 flex flex-col gap-3">
                {quiz.options.map((option, idx) => {
                  const isSelected = quizAnswer === idx
                  const isCorrect = idx === quiz.correct
                  let borderColor = "#e5e5e5"
                  let bgColor = "white"
                  let textColor = "#333"
                  let shadow = "0 2px 0 #e5e5e5"

                  if (quizAnswer !== null) {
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
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => setQuizAnswer(idx)}
                      disabled={quizAnswer !== null}
                      className="flex items-center justify-between rounded-xl border-2 px-5 py-4 text-left text-base font-bold transition-all hover:bg-[#f7f7f7] active:translate-y-0.5 active:shadow-none disabled:cursor-default disabled:hover:bg-transparent"
                      style={{ borderColor, backgroundColor: bgColor, color: textColor, boxShadow: shadow }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-lg border-2 text-sm font-extrabold"
                          style={{ borderColor, color: quizAnswer !== null && (isCorrect || isSelected) ? textColor : "#afafaf" }}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </div>
                      {quizAnswer !== null && isCorrect && <CheckCircle2 className="h-5 w-5 text-[#8B5CF6]" />}
                      {quizAnswer !== null && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-[#ff4b4b]" />}
                    </button>
                  )
                })}
              </div>

              {quizAnswer !== null && (
                <div
                  className="mt-4 rounded-xl p-4 text-sm font-bold"
                  style={{
                    backgroundColor: quizAnswer === quiz.correct ? "#ede9fe" : "#fff1f1",
                    color: quizAnswer === quiz.correct ? "#7c3aed" : "#ea2b2b",
                  }}
                >
                  {quizAnswer === quiz.correct ? "Correct! " : "Not quite. "}
                  {quiz.explanation}
                </div>
              )}

              {quizAnswer !== null && (
                <button
                  onClick={closeQuiz}
                  className="mt-5 w-full rounded-2xl bg-[#8B5CF6] py-3.5 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_4px_0_#6d3fd4] transition-all hover:brightness-105 active:translate-y-1 active:shadow-none"
                >
                  Continue
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
