"use client"

import { createContext, useContext, useState, type ReactNode, useCallback } from "react"
import Image from "next/image"
import { X, Star, Minus, Plus, Check, ShoppingBag, Truck, RotateCcw, Shield, CheckCircle2, Sparkles } from "lucide-react"
import { products, type Product } from "@/lib/products"
import { useCart } from "./cart-context"

interface ProductModalContextType {
  openModal: (id: number) => void
  closeModal: () => void
}

const ProductModalContext = createContext<ProductModalContextType>({ openModal: () => {}, closeModal: () => {} })
export const useProductModal = () => useContext(ProductModalContext)

function CheckoutSuccessModal({ productName, onClose }: { productName: string; onClose: () => void }) {
  return (
    <>
      <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div className="relative w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-2xl">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/5 text-black/40 transition-colors hover:bg-black/10 hover:text-black"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#ecfdf5]">
            <CheckCircle2 className="h-10 w-10 text-[#10b981]" />
          </div>
          <h3 className="font-serif text-2xl font-medium text-black">Order Confirmed</h3>
          <p className="mt-3 text-sm leading-relaxed text-black/50">
            Thank you for your purchase! Your <span className="font-medium text-black">{productName}</span> will be shipped within 2-3 business days.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <div className="flex items-center justify-center gap-2 text-sm text-black/40">
              <Sparkles className="h-4 w-4" />
              <span>Order #MW-{Math.floor(10000 + Math.random() * 90000)}</span>
            </div>
            <button
              onClick={onClose}
              className="mt-2 w-full rounded-full bg-black py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-80"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export function ProductModalProvider({ children }: { children: ReactNode }) {
  const [productId, setProductId] = useState<number | null>(null)
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState<string | null>(null)
  const openModal = useCallback((id: number) => setProductId(id), [])
  const closeModal = useCallback(() => setProductId(null), [])

  return (
    <ProductModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      {productId !== null && (
        <ProductDetailModal
          productId={productId}
          onClose={closeModal}
          onBuyNow={(name) => {
            closeModal()
            setShowCheckoutSuccess(name)
          }}
        />
      )}
      {showCheckoutSuccess && (
        <CheckoutSuccessModal
          productName={showCheckoutSuccess}
          onClose={() => setShowCheckoutSuccess(null)}
        />
      )}
    </ProductModalContext.Provider>
  )
}

// Re-export for direct use
export function ProductModal() {
  return null // The actual modal is rendered by the provider
}

function ProductDetailModal({ productId, onClose, onBuyNow }: { productId: number; onClose: () => void; onBuyNow: (name: string) => void }) {
  const product = products.find((p) => p.id === productId)
  const { addToCart } = useCart()
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {}
    product?.variants.forEach((v) => {
      if (v.options.length > 0) initial[v.type] = v.options[0].value
    })
    return initial
  })
  const [quantity, setQuantity] = useState(1)

  if (!product) return null

  const priceModifier = product.variants.reduce((total, variant) => {
    const selected = variant.options.find((o) => o.value === selectedVariants[variant.type])
    return total + (selected?.priceModifier || 0)
  }, 0)

  const finalPrice = product.price + priceModifier

  const variantString = Object.entries(selectedVariants)
    .map(([type, value]) => {
      const variant = product.variants.find((v) => v.type === type)
      const option = variant?.options.find((o) => o.value === value)
      return option?.name
    })
    .filter(Boolean)
    .join(" / ")

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: finalPrice,
      image: product.image,
      variant: variantString,
    })
    onClose()
  }

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-4 z-50 mx-auto flex max-w-5xl items-center justify-center sm:inset-8">
        <div className="relative flex max-h-[90vh] w-full flex-col overflow-y-auto rounded-3xl bg-white shadow-2xl lg:flex-row lg:overflow-hidden">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/5 text-black/60 transition-colors hover:bg-black/10 hover:text-black"
            aria-label="Close product detail"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Image */}
          <div className="relative aspect-square w-full shrink-0 bg-[#f5f5f5] lg:w-1/2">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>

          {/* Details */}
          <div className="flex flex-col gap-6 overflow-y-auto p-8 lg:w-1/2">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-black/30">{product.category}</p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-black">{product.name}</h2>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.round(product.rating) ? "fill-[#f59e0b] text-[#f59e0b]" : "fill-[#e5e5e5] text-[#e5e5e5]"}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-black/50">{product.rating} ({product.reviewCount} reviews)</span>
              </div>
              <p className="mt-3 font-serif text-3xl font-medium text-black">${finalPrice}</p>
            </div>

            <p className="text-sm leading-relaxed text-black/60">{product.description}</p>

            {/* Variants */}
            {product.variants.map((variant) => (
              <div key={variant.type}>
                <p className="mb-2 text-sm font-semibold text-black">{variant.type}</p>
                <div className="flex flex-wrap gap-2">
                  {variant.options.map((option) => {
                    const isSelected = selectedVariants[variant.type] === option.value
                    return (
                      <button
                        key={option.value}
                        onClick={() => setSelectedVariants((prev) => ({ ...prev, [variant.type]: option.value }))}
                        className={`flex items-center gap-1.5 rounded-full border-2 px-4 py-2 text-sm font-medium transition-all ${
                          isSelected
                            ? "border-black bg-black text-white"
                            : "border-[#e5e5e5] bg-white text-black hover:border-black/30"
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                        {option.name}
                        {option.priceModifier > 0 && (
                          <span className={isSelected ? "text-white/70" : "text-black/40"}>+${option.priceModifier}</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-full border border-[#e5e5e5]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-10 w-10 items-center justify-center text-black/50 transition-colors hover:text-black"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-black">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex h-10 w-10 items-center justify-center text-black/50 transition-colors hover:text-black"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-80"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart - ${(finalPrice * quantity).toFixed(2)}
                </button>
              </div>
              <button
                onClick={() => onBuyNow(product.name)}
                className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-black bg-white py-3.5 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
              >
                Buy Now
              </button>
            </div>

            {/* Shipping info */}
            <div className="flex flex-col gap-3 rounded-2xl bg-[#f9f9f9] p-4">
              <div className="flex items-center gap-3">
                <Truck className="h-4 w-4 text-black/40" />
                <span className="text-sm text-black/60">Free shipping on orders over $100</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-4 w-4 text-black/40" />
                <span className="text-sm text-black/60">30-day hassle-free returns</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-4 w-4 text-black/40" />
                <span className="text-sm text-black/60">2-year warranty included</span>
              </div>
            </div>

            {/* Details */}
            <div>
              <p className="mb-3 text-sm font-semibold text-black">Product Details</p>
              <ul className="flex flex-col gap-2">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2 text-sm text-black/60">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-black/30" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            {/* Reviews */}
            <div>
              <p className="mb-3 text-sm font-semibold text-black">Customer Reviews</p>
              <div className="flex flex-col gap-4">
                {product.reviews.map((review) => (
                  <div key={review.name} className="rounded-xl border border-[#e5e5e5] p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f5] text-xs font-bold text-black/50">
                          {review.name[0]}
                        </div>
                        <span className="text-sm font-medium text-black">{review.name}</span>
                      </div>
                      <span className="text-xs text-black/40">{review.date}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${i < review.rating ? "fill-[#f59e0b] text-[#f59e0b]" : "fill-[#e5e5e5] text-[#e5e5e5]"}`}
                        />
                      ))}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-black/60">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
