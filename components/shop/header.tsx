"use client"

import Link from "next/link"
import { ShoppingBag, ArrowLeft } from "lucide-react"
import { useCart } from "./cart-context"

export function ShopHeader() {
  const { setIsOpen, count } = useCart()

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-black/60 transition-colors hover:text-black">
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">Portfolio</span>
        </Link>
        <span className="font-serif text-lg font-medium tracking-wide text-black">THE MERCHANT</span>
        <button
          onClick={() => setIsOpen(true)}
          className="relative text-black/60 transition-colors hover:text-black"
          aria-label="Open cart"
        >
          <ShoppingBag className="h-5 w-5" />
          {count > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] font-medium text-white">
              {count}
            </span>
          )}
        </button>
      </nav>
    </header>
  )
}
