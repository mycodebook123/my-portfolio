"use client"

import { useState } from "react"
import { X, Heart, CheckCircle2, CreditCard } from "lucide-react"

const presetAmounts = [10, 50, 100]

export function DonateModal({ onClose }: { onClose: () => void }) {
  const [selectedAmount, setSelectedAmount] = useState<number>(50)
  const [customAmount, setCustomAmount] = useState("")
  const [isCustom, setIsCustom] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const donationAmount = isCustom ? Number(customAmount) || 0 : selectedAmount
  const waterPeople = Math.floor(donationAmount / 40)

  if (submitted) {
    return (
      <>
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-2xl">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/5 text-black/40 hover:bg-black/10"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#e6f4fb]">
              <CheckCircle2 className="h-10 w-10 text-[#0077b6]" />
            </div>
            <h3 className="text-2xl font-bold text-[#1a1a2e]">Thank You!</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#666]">
              Your generous donation of <span className="font-bold text-[#0077b6]">${donationAmount}</span> will help provide clean water to communities in need.
              {waterPeople > 0 && (
                <span> That could give <span className="font-bold text-[#0077b6]">{waterPeople} {waterPeople === 1 ? "person" : "people"}</span> clean water for life.</span>
              )}
            </p>
            <p className="mt-2 text-xs text-[#999]">This is a portfolio demo. No real payment was processed.</p>
            <button
              onClick={onClose}
              className="mt-6 w-full rounded-full bg-[#0077b6] py-3.5 text-sm font-bold text-white transition-all hover:bg-[#005f8f]"
            >
              Close
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/5 text-black/40 hover:bg-black/10"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <Heart className="h-5 w-5 text-[#0077b6]" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#0077b6]">Make a Difference</span>
          </div>
          <h3 className="text-2xl font-bold text-[#1a1a2e]">Donate Clean Water</h3>
          <p className="mt-2 text-sm text-[#666]">
            $40 can give one person clean water for life. 100% goes to water projects.
          </p>

          {/* Amount Selection */}
          <div className="mt-6 flex flex-col gap-4">
            <p className="text-sm font-bold text-[#1a1a2e]">Select an amount</p>
            <div className="grid grid-cols-3 gap-3">
              {presetAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount)
                    setIsCustom(false)
                    setCustomAmount("")
                  }}
                  className={`rounded-xl border-2 py-4 text-center text-lg font-bold transition-all ${
                    !isCustom && selectedAmount === amount
                      ? "border-[#0077b6] bg-[#e6f4fb] text-[#0077b6]"
                      : "border-[#e8e8e8] text-[#1a1a2e] hover:border-[#0077b6]/50"
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-[#999]">$</span>
              <input
                type="number"
                placeholder="Custom amount"
                value={customAmount}
                onFocus={() => setIsCustom(true)}
                onChange={(e) => {
                  setCustomAmount(e.target.value)
                  setIsCustom(true)
                }}
                className="w-full rounded-xl border-2 border-[#e8e8e8] bg-white py-4 pl-10 pr-4 text-lg font-bold text-[#1a1a2e] outline-none transition-colors focus:border-[#0077b6] placeholder:font-normal placeholder:text-[#ccc]"
              />
            </div>

            {donationAmount > 0 && (
              <p className="rounded-xl bg-[#e6f4fb] p-3 text-center text-sm text-[#0077b6]">
                {waterPeople > 0
                  ? `Your donation could provide clean water for ${waterPeople} ${waterPeople === 1 ? "person" : "people"}`
                  : "Every dollar makes a difference"
                }
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            onClick={() => donationAmount > 0 && setSubmitted(true)}
            disabled={donationAmount <= 0}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0077b6] py-3.5 text-sm font-bold text-white transition-all hover:bg-[#005f8f] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <CreditCard className="h-4 w-4" />
            Donate ${donationAmount > 0 ? donationAmount : ""}
          </button>
          <p className="mt-3 text-center text-xs text-[#999]">
            Secure donation. Portfolio demo only.
          </p>
        </div>
      </div>
    </>
  )
}
