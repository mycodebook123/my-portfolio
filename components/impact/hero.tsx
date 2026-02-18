"use client"

import Image from "next/image"

export function ImpactHero({ onDonate }: { onDonate: () => void }) {
  return (
    <section className="relative h-[80vh] min-h-[500px] overflow-hidden">
      <Image
        src="/images/impact/hero.jpg"
        alt="Clean water flowing from a community well in rural Ethiopia"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-20 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#5ec4e6]">
          Clean Water for Ethiopia
        </p>
        <h1 className="text-balance text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          663 million people lack
          <br />
          access to clean water.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/80">
          Clean Water is on a mission to bring safe, clean drinking water to every community in Ethiopia.
          100% of your donation goes directly to funding water projects.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onDonate}
            className="rounded-full bg-[#0077b6] px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#005f8f] active:scale-95"
          >
            Give Clean Water
          </button>
          <button
            onClick={() => document.getElementById("mission")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-full border-2 border-white/30 bg-white/10 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 active:scale-95"
          >
            See Our Work
          </button>
        </div>
      </div>
    </section>
  )
}
