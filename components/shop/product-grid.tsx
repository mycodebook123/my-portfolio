"use client"

import Image from "next/image"
import { Star, Eye } from "lucide-react"
import { products } from "@/lib/products"
import { useProductModal } from "./product-modal"
import { useState } from "react"

const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))]

export function ProductGrid() {
  const { openModal } = useProductModal()
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered = activeCategory === "All" ? products : products.filter((p) => p.category === activeCategory)

  return (
    <section id="product-grid" className="mx-auto max-w-6xl px-6 pb-24">
      {/* Category filters */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-black text-white"
                : "bg-[#f5f5f5] text-black/60 hover:bg-[#eee] hover:text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-light text-black">All Products</h2>
        <span className="text-xs text-black/40">{filtered.length} items</span>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => (
          <button
            key={product.id}
            onClick={() => openModal(product.id)}
            className="group flex flex-col text-left"
          >
            <div className="relative mb-4 aspect-square overflow-hidden rounded-2xl bg-[#f5f5f5] transition-shadow duration-300 group-hover:shadow-lg">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/10 group-hover:opacity-100">
                <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black shadow-lg">
                  <Eye className="h-4 w-4" />
                  Quick View
                </span>
              </div>
            </div>
            <p className="text-[11px] uppercase tracking-widest text-black/30">{product.category}</p>
            <h3 className="mt-1 text-sm font-medium text-black">{product.name}</h3>
            <div className="mt-1 flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${i < Math.round(product.rating) ? "fill-[#f59e0b] text-[#f59e0b]" : "fill-[#e5e5e5] text-[#e5e5e5]"}`}
                  />
                ))}
              </div>
              <span className="text-xs text-black/40">({product.reviewCount})</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-black">${product.price}</p>
          </button>
        ))}
      </div>
    </section>
  )
}
