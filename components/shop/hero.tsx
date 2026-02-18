"use client"

import Image from "next/image"
import { useState } from "react"
import { X, Heart } from "lucide-react"

export function ShopHero() {
  const [showStory, setShowStory] = useState(false)

  return (
    <section className="relative overflow-hidden px-6 py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row">
        <div className="flex flex-1 flex-col text-center lg:text-left">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-black/40">Curated Collection</p>
          <h1 className="text-balance font-serif text-4xl font-light tracking-tight text-black sm:text-5xl lg:text-6xl">
            Designed for those
            <br />
            <span className="italic">who appreciate craft</span>
          </h1>
          <p className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-black/50 lg:max-w-sm">
            A carefully curated selection of premium products that blend exceptional design with uncompromising quality.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button
              onClick={() => document.getElementById("product-grid")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full bg-black px-8 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-80"
            >
              Shop Collection
            </button>
            <button
              onClick={() => setShowStory(true)}
              className="rounded-full border border-black/10 px-8 py-3.5 text-sm font-medium text-black transition-colors hover:bg-black/5"
            >
              Our Story
            </button>
          </div>
        </div>
        <div className="grid w-full max-w-md grid-cols-2 gap-4 lg:max-w-lg">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#f5f5f5]">
            <Image src="/images/shop/desk-lamp.jpg" alt="Minimal desk lamp" fill className="object-cover" />
          </div>
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#f5f5f5]">
              <Image src="/images/shop/pour-over.jpg" alt="Ceramic pour over" fill className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#f5f5f5]">
              <Image src="/images/shop/notebook.jpg" alt="Leather notebook" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Our Story Modal */}
      {showStory && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={() => setShowStory(false)} aria-hidden="true" />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-lg rounded-3xl bg-white p-10 shadow-2xl">
              <button
                onClick={() => setShowStory(false)}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/5 text-black/40 hover:bg-black/10 hover:text-black"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-5 w-5 text-black/30" />
                <p className="text-xs uppercase tracking-[0.2em] text-black/40">Our Story</p>
              </div>
              <h3 className="font-serif text-2xl font-medium text-black">Crafted with intention.</h3>
              <p className="mt-4 text-sm leading-relaxed text-black/60">
                The Merchant was born from a simple belief: everyday objects should be extraordinary. We partner with independent artisans and small studios around the world to bring you products that are designed to last, made with care, and a joy to use.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-black/60">
                Every item in our collection has been hand-selected for its craftsmanship, materials, and the story behind its creation. This is a portfolio project by Meklit Workineh Daba, showcasing e-commerce design.
              </p>
              <button
                onClick={() => setShowStory(false)}
                className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-80"
              >
                Explore the Collection
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
