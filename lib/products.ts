export interface ProductVariant {
  name: string
  value: string
  priceModifier: number
}

export interface ProductReview {
  name: string
  rating: number
  date: string
  text: string
}

export interface Product {
  id: number
  name: string
  price: number
  category: string
  image: string
  description: string
  details: string[]
  variants: { type: string; options: ProductVariant[] }[]
  reviews: ProductReview[]
  rating: number
  reviewCount: number
  inStock: boolean
}

export const products: Product[] = [
  {
    id: 1,
    name: "Minimal Desk Lamp",
    price: 189,
    category: "Lighting",
    image: "/images/shop/desk-lamp.jpg",
    description: "A beautifully crafted desk lamp that blends Scandinavian minimalism with modern functionality. The adjustable arm provides focused task lighting while the warm-toned LED creates an inviting ambiance for your workspace.",
    details: [
      "Dimmable warm LED (2700K-4000K)",
      "Brushed brass & matte white finish",
      "Touch-sensitive controls",
      "USB-C charging port in base",
      "360-degree adjustable arm",
    ],
    variants: [
      { type: "Finish", options: [
        { name: "Matte White", value: "white", priceModifier: 0 },
        { name: "Matte Black", value: "black", priceModifier: 10 },
        { name: "Brushed Brass", value: "brass", priceModifier: 30 },
      ]},
      { type: "Size", options: [
        { name: "Standard", value: "standard", priceModifier: 0 },
        { name: "Large", value: "large", priceModifier: 40 },
      ]},
    ],
    reviews: [
      { name: "Sarah M.", rating: 5, date: "Jan 15, 2026", text: "The build quality is exceptional. The touch dimmer is so smooth and the light is perfectly warm." },
      { name: "James L.", rating: 4, date: "Dec 28, 2025", text: "Beautiful lamp. The USB-C port in the base is a great touch. Slightly smaller than expected." },
    ],
    rating: 4.7,
    reviewCount: 128,
    inStock: true,
  },
  {
    id: 2,
    name: "Ceramic Pour Over",
    price: 64,
    category: "Kitchen",
    image: "/images/shop/pour-over.jpg",
    description: "Hand-thrown ceramic pour over dripper with a precision-designed cone shape for optimal extraction. Each piece is unique, glazed in our signature cream finish with subtle organic texture.",
    details: [
      "Hand-thrown stoneware ceramic",
      "Precision 60-degree cone angle",
      "Built-in drip-stop feature",
      "Fits standard #2 filters",
      "Dishwasher safe",
    ],
    variants: [
      { type: "Color", options: [
        { name: "Cream", value: "cream", priceModifier: 0 },
        { name: "Charcoal", value: "charcoal", priceModifier: 0 },
        { name: "Sage", value: "sage", priceModifier: 5 },
      ]},
    ],
    reviews: [
      { name: "Emily R.", rating: 5, date: "Feb 2, 2026", text: "Makes the most beautiful coffee. The ceramic retains heat perfectly." },
      { name: "Marcus D.", rating: 5, date: "Jan 20, 2026", text: "Worth every penny. The craftsmanship is stunning and the coffee tastes incredible." },
    ],
    rating: 4.9,
    reviewCount: 89,
    inStock: true,
  },
  {
    id: 3,
    name: "Leather Notebook",
    price: 42,
    category: "Stationery",
    image: "/images/shop/notebook.jpg",
    description: "Full-grain Italian leather journal with lay-flat binding and 192 pages of premium 100gsm acid-free paper. The leather develops a beautiful patina over time, making each notebook uniquely yours.",
    details: [
      "Full-grain vegetable-tanned Italian leather",
      "192 pages of 100gsm acid-free paper",
      "Lay-flat Swiss binding",
      "Ribbon bookmark & elastic closure",
      "Available in ruled, dotted, or blank",
    ],
    variants: [
      { type: "Leather", options: [
        { name: "Cognac", value: "cognac", priceModifier: 0 },
        { name: "Black", value: "black", priceModifier: 0 },
        { name: "Forest Green", value: "green", priceModifier: 5 },
      ]},
      { type: "Pages", options: [
        { name: "Ruled", value: "ruled", priceModifier: 0 },
        { name: "Dotted", value: "dotted", priceModifier: 0 },
        { name: "Blank", value: "blank", priceModifier: 0 },
      ]},
    ],
    reviews: [
      { name: "Anna K.", rating: 5, date: "Feb 10, 2026", text: "The leather smell is divine. Perfect for journaling and the paper quality is top-notch." },
    ],
    rating: 4.8,
    reviewCount: 214,
    inStock: true,
  },
  {
    id: 4,
    name: "Wireless Charger",
    price: 79,
    category: "Tech",
    image: "/images/shop/wireless-charger.jpg",
    description: "Ultra-thin 15W fast wireless charging pad with intelligent device detection and foreign object protection. The soft-touch matte surface prevents phone slipping while the subtle LED ring indicates charging status.",
    details: [
      "15W fast Qi wireless charging",
      "Compatible with all Qi devices",
      "Foreign object detection",
      "Soft-touch anti-slip surface",
      "USB-C input with cable included",
    ],
    variants: [
      { type: "Color", options: [
        { name: "Matte Black", value: "black", priceModifier: 0 },
        { name: "Space Gray", value: "gray", priceModifier: 0 },
        { name: "White", value: "white", priceModifier: 0 },
      ]},
    ],
    reviews: [
      { name: "Daniel T.", rating: 4, date: "Jan 30, 2026", text: "Clean design, charges fast. Wish the LED was a bit dimmer at night." },
      { name: "Mia C.", rating: 5, date: "Jan 18, 2026", text: "Best charger I've owned. The matte finish is premium and it charges through my case." },
    ],
    rating: 4.5,
    reviewCount: 167,
    inStock: true,
  },
  {
    id: 5,
    name: "Oak Wall Clock",
    price: 128,
    category: "Home",
    image: "/images/shop/wall-clock.jpg",
    description: "Handcrafted Scandinavian wall clock made from sustainably sourced European oak. The minimalist face with subtle embossed hour markers and silent sweep movement creates a calming focal point for any room.",
    details: [
      "Sustainably sourced European oak",
      "Silent sweep quartz movement",
      "Embossed hour markers",
      "30cm diameter",
      "Wall-mount hardware included",
    ],
    variants: [
      { type: "Wood", options: [
        { name: "Natural Oak", value: "oak", priceModifier: 0 },
        { name: "Walnut", value: "walnut", priceModifier: 20 },
        { name: "Maple", value: "maple", priceModifier: 10 },
      ]},
    ],
    reviews: [
      { name: "Lisa H.", rating: 5, date: "Feb 5, 2026", text: "Absolutely silent and gorgeous. The oak grain is beautiful." },
    ],
    rating: 4.8,
    reviewCount: 73,
    inStock: true,
  },
  {
    id: 6,
    name: "Titanium Pen",
    price: 95,
    category: "Stationery",
    image: "/images/shop/titanium-pen.jpg",
    description: "Precision-machined Grade 5 titanium ballpoint pen with a satisfying click mechanism and buttery smooth German ink refill. Weighs just 28 grams and is designed to last a lifetime.",
    details: [
      "Grade 5 titanium body",
      "German-engineered click mechanism",
      "Schmidt P900 M refill included",
      "28g total weight",
      "Lifetime warranty",
    ],
    variants: [
      { type: "Finish", options: [
        { name: "Brushed Silver", value: "silver", priceModifier: 0 },
        { name: "Matte Black (DLC)", value: "black", priceModifier: 25 },
        { name: "Stonewash", value: "stonewash", priceModifier: 15 },
      ]},
    ],
    reviews: [
      { name: "Robert W.", rating: 5, date: "Jan 25, 2026", text: "The most satisfying pen I've ever used. The click mechanism is addictive." },
      { name: "Claire B.", rating: 4, date: "Jan 12, 2026", text: "Beautifully machined. The weight is perfect for long writing sessions." },
    ],
    rating: 4.6,
    reviewCount: 92,
    inStock: true,
  },
  {
    id: 7,
    name: "Merino Throw",
    price: 210,
    category: "Textile",
    image: "/images/shop/merino-throw.jpg",
    description: "Ultra-soft New Zealand merino wool throw blanket, woven in a classic herringbone pattern. Naturally temperature-regulating and moisture-wicking for year-round comfort.",
    details: [
      "100% New Zealand merino wool",
      "Classic herringbone weave",
      "Naturally temperature-regulating",
      "150cm x 200cm",
      "Hand-finished rolled edges",
    ],
    variants: [
      { type: "Color", options: [
        { name: "Cream", value: "cream", priceModifier: 0 },
        { name: "Oatmeal", value: "oatmeal", priceModifier: 0 },
        { name: "Charcoal", value: "charcoal", priceModifier: 10 },
      ]},
    ],
    reviews: [
      { name: "Sophia N.", rating: 5, date: "Feb 8, 2026", text: "Incredibly soft without being too warm. Perfect for the sofa." },
    ],
    rating: 4.9,
    reviewCount: 56,
    inStock: true,
  },
  {
    id: 8,
    name: "Glass Vase Set",
    price: 156,
    category: "Home",
    image: "/images/shop/glass-vase.jpg",
    description: "A set of three mouth-blown glass vases in varying heights, crafted by artisans in a Nordic glassblowing studio. The organic forms and subtle asymmetry make each set truly one-of-a-kind.",
    details: [
      "Mouth-blown borosilicate glass",
      "Set of 3 varying heights (15/22/30cm)",
      "Waterproof — suitable for fresh flowers",
      "Hand-polished smooth rim",
      "Gift box included",
    ],
    variants: [
      { type: "Glass", options: [
        { name: "Clear", value: "clear", priceModifier: 0 },
        { name: "Smoke", value: "smoke", priceModifier: 15 },
        { name: "Amber", value: "amber", priceModifier: 15 },
      ]},
    ],
    reviews: [
      { name: "Kate P.", rating: 5, date: "Jan 28, 2026", text: "Stunning set. The subtle imperfections from the mouth-blowing make them special." },
      { name: "Tom R.", rating: 5, date: "Jan 15, 2026", text: "Bought as a gift and they were a huge hit. Beautifully packaged too." },
    ],
    rating: 4.7,
    reviewCount: 41,
    inStock: true,
  },
]

export function getProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id)
}
