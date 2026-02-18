import { ShopHeader } from "@/components/shop/header"
import { ShopHero } from "@/components/shop/hero"
import { ProductGrid } from "@/components/shop/product-grid"
import { ShopFooter } from "@/components/shop/footer"
import { CartSlideOut } from "@/components/shop/cart-slide-out"

export const metadata = {
  title: "The Merchant | Luxury Shop",
  description: "A luxury Apple-style e-commerce showcase by Meklit Workineh Daba",
}

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <ShopHeader />
      <ShopHero />
      <ProductGrid />
      <ShopFooter />
      <CartSlideOut />
    </div>
  )
}
