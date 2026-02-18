"use client"

import Image from "next/image"

export function CTASection({ onDonate }: { onDonate: () => void }) {
  return (
    <section className="relative overflow-hidden px-6 py-24">
      <Image
        src="/images/impact/children.jpg"
        alt="Children with clean water"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#0077b6]/85" />
      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-3xl font-bold text-white sm:text-4xl">
          $40 can give one person clean water for life.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-pretty text-base leading-relaxed text-white/80">
          Your donation goes directly to building water projects. We prove every dollar with photos, GPS coordinates, 
          and completion reports. Join over 1 million donors who have already made a difference.
        </p>
        <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
          <button
            onClick={onDonate}
            className="rounded-full bg-white px-8 py-3.5 text-sm font-bold text-[#0077b6] transition-all hover:bg-white/90 active:scale-95"
          >
            Donate Now
          </button>
          <button
            onClick={() => document.getElementById("volunteer")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-full border-2 border-white/30 px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10 active:scale-95"
          >
            Become a Volunteer
          </button>
        </div>
      </div>
    </section>
  )
}
