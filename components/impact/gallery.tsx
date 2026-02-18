import Image from "next/image"

const images = [
  { src: "/images/impact/well.jpg", alt: "Clean water pouring from a hand pump well", span: "lg:col-span-2 lg:row-span-2" },
  { src: "/images/impact/children.jpg", alt: "Children drinking clean water", span: "" },
  { src: "/images/impact/community.jpg", alt: "Community gathering at water station", span: "" },
]

export function ImpactGallery() {
  return (
    <section className="bg-[#f8f9fa] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0077b6]">Our Impact</p>
          <h2 className="text-balance text-3xl font-bold text-[#1a1a2e] sm:text-4xl">Stories from the field</h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[#666]">
            Every image tells a story of transformation. See the communities whose lives have been changed by clean water.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
          {images.map((img) => (
            <div key={img.src} className={`group relative overflow-hidden rounded-2xl ${img.span}`}>
              <div className="relative aspect-[4/3] h-full w-full">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
