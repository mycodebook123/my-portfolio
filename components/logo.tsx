export function Logo({ size = 48 }: { size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-full border-2 border-accent font-mono font-bold text-accent"
      style={{ width: size, height: size, fontSize: size * 0.45 }}
      aria-label="Meklit Workineh Daba"
    >
      M
    </div>
  )
}
