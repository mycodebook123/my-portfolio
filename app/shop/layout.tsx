import { ProductModalProvider } from "@/components/shop/product-modal"
import { CartProvider } from "@/components/shop/cart-context"

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="light bg-white text-black" style={{ colorScheme: "light" }}>
      <CartProvider>
        <ProductModalProvider>
          {children}
        </ProductModalProvider>
      </CartProvider>
    </div>
  )
}
