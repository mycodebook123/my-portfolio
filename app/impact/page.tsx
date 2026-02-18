"use client"

import { useState } from "react"
import { ImpactHeader } from "@/components/impact/header"
import { ImpactHero } from "@/components/impact/hero"
import { MissionSection } from "@/components/impact/mission"
import { ImpactStats } from "@/components/impact/stats"
import { ProgramsSection } from "@/components/impact/programs"
import { ImpactGallery } from "@/components/impact/gallery"
import { CTASection } from "@/components/impact/cta"
import { ImpactFooter } from "@/components/impact/footer"
import { DonateModal } from "@/components/impact/donate-modal"
import { VolunteerSection } from "@/components/impact/volunteer-section"

export default function ImpactPage() {
  const [showDonate, setShowDonate] = useState(false)

  return (
    <div className="min-h-screen bg-white text-[#1a1a2e]">
      <ImpactHeader onDonate={() => setShowDonate(true)} />
      <ImpactHero onDonate={() => setShowDonate(true)} />
      <ImpactStats />
      <MissionSection />
      <ImpactGallery />
      <ProgramsSection />
      <VolunteerSection />
      <CTASection onDonate={() => setShowDonate(true)} />
      <ImpactFooter />
      {showDonate && <DonateModal onClose={() => setShowDonate(false)} />}
    </div>
  )
}
