"use client"

import Image from "next/image"
import { ArrowRight, X } from "lucide-react"
import { useState } from "react"

const programs = [
  {
    title: "Well Construction",
    description: "We partner with local engineers to drill deep-water wells that provide safe, reliable water to entire villages. Each well serves an average of 300 people.",
    tag: "Infrastructure",
    image: "/images/impact/well.jpg",
    imageAlt: "Clean water well construction in progress",
    detail: "Our well construction program has been running since 2018. We use a combination of drilled boreholes and hand-dug wells depending on geological conditions. Each well is equipped with a hand pump that is easy to maintain using locally available parts. We train a community water committee of 5-7 members and a local mechanic for each project.",
  },
  {
    title: "Sanitation & Hygiene",
    description: "Building sanitation facilities and training communities on proper hygiene practices to prevent waterborne diseases and protect public health.",
    tag: "Health",
    image: "/images/impact/program-sanitation.jpg",
    imageAlt: "Water sanitation facility being built",
    detail: "Our WASH (Water, Sanitation, and Hygiene) program includes building latrines, handwashing stations, and conducting community-wide hygiene training. We focus on schools and health centers as entry points, then extend to households. Post-implementation monitoring ensures sustained behavior change.",
  },
  {
    title: "Water Education",
    description: "Teaching children and families about water conservation, hygiene habits, and the science behind clean water to create lasting behavioral change.",
    tag: "Education",
    image: "/images/impact/program-education.jpg",
    imageAlt: "Water hygiene education session in a classroom",
    detail: "Our education program reaches over 3,000 students annually. We provide teacher training, culturally-adapted curriculum materials, and interactive workshops. Students become water ambassadors in their communities, spreading knowledge about safe water practices to their families and neighbors.",
  },
]

export function ProgramsSection() {
  const [activeProgram, setActiveProgram] = useState<string | null>(null)
  const program = programs.find((p) => p.title === activeProgram)

  return (
    <section id="programs" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0077b6]">What We Do</p>
          <h2 className="text-balance text-3xl font-bold text-[#1a1a2e] sm:text-4xl">Current Projects</h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[#666]">
            From drilling wells to educating communities, we take a holistic approach to solving the water crisis.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {programs.map((prog) => (
            <div key={prog.title} className="group flex flex-col overflow-hidden rounded-2xl border border-[#e8e8e8] bg-white transition-shadow hover:shadow-lg">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={prog.image}
                  alt={prog.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <span className="w-fit rounded-full bg-[#e6f4fb] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0077b6]">
                  {prog.tag}
                </span>
                <h3 className="text-lg font-bold text-[#1a1a2e]">{prog.title}</h3>
                <p className="text-sm leading-relaxed text-[#666]">{prog.description}</p>
                <button
                  onClick={() => setActiveProgram(prog.title)}
                  className="mt-auto flex items-center gap-1 pt-2 text-sm font-semibold text-[#0077b6] transition-colors hover:text-[#005f8f]"
                >
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Program Detail Modal */}
      {program && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={() => setActiveProgram(null)} aria-hidden="true" />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
              <div className="relative aspect-[16/9]">
                <Image src={program.image} alt={program.imageAlt} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-6">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    {program.tag}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setActiveProgram(null)}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-sm transition-colors hover:bg-black/40"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="p-8">
                <h3 className="text-xl font-bold text-[#1a1a2e]">{program.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#666]">{program.detail}</p>
                <button
                  onClick={() => setActiveProgram(null)}
                  className="mt-6 rounded-full bg-[#0077b6] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#005f8f]"
                >
                  Got It
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
