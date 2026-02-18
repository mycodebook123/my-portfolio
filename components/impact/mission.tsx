import Image from "next/image"
import { Droplets, Shield, Users, Recycle } from "lucide-react"

const values = [
  { icon: Droplets, title: "Clean Water", description: "Building wells and water systems that provide safe drinking water to families in need." },
  { icon: Shield, title: "Transparency", description: "100% of public donations go directly to water projects. We prove every project with GPS data." },
  { icon: Users, title: "Community-Led", description: "We train local mechanics and water committees to maintain every project for the long term." },
  { icon: Recycle, title: "Sustainability", description: "Every project is designed to serve communities for 20+ years with local maintenance support." },
]

export function MissionSection() {
  return (
    <section id="mission" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0077b6]">Our Mission</p>
            <h2 className="text-balance text-3xl font-bold text-[#1a1a2e] sm:text-4xl">
              Safe water changes everything.
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-[#666]">
              When a community gets access to clean water, it sets off a chain reaction. Children stay healthy, 
              women save time, families grow food, and entire communities can lift themselves out of poverty.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {values.map((v) => (
                <div key={v.title} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e6f4fb]">
                    <v.icon className="h-5 w-5 text-[#0077b6]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1a1a2e]">{v.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#666]">{v.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="/images/impact/community.jpg"
              alt="Ethiopian community gathered around a clean water pump"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
