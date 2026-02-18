import Link from "next/link"
import { ArrowLeft, Flame, Zap, Heart } from "lucide-react"

export function LingoHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e5e5] bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2 text-[#afafaf] transition-colors hover:text-[#333]">
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm font-bold">Portfolio</span>
        </Link>
        <div className="flex items-center gap-1">
          <svg viewBox="0 0 40 40" className="h-8 w-8">
            <circle cx="20" cy="20" r="18" fill="#8B5CF6" />
            <text x="20" y="26" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">L</text>
          </svg>
          <span className="text-lg font-extrabold tracking-tight text-[#333]">
            <span className="text-[#8B5CF6]">Lingo</span>Flow
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-xl bg-[#fff1f1] px-3 py-1.5">
            <Heart className="h-4 w-4 fill-[#ff4b4b] text-[#ff4b4b]" />
            <span className="text-sm font-extrabold text-[#ff4b4b]">5</span>
          </div>
          <div className="flex items-center gap-1 rounded-xl bg-[#fff8e1] px-3 py-1.5">
            <Flame className="h-4 w-4 fill-[#ff9600] text-[#ff9600]" />
            <span className="text-sm font-extrabold text-[#ff9600]">7</span>
          </div>
          <div className="flex items-center gap-1 rounded-xl bg-[#ede9fe] px-3 py-1.5">
            <Zap className="h-4 w-4 fill-[#8B5CF6] text-[#8B5CF6]" />
            <span className="text-sm font-extrabold text-[#8B5CF6]">340</span>
          </div>
        </div>
      </nav>
    </header>
  )
}
