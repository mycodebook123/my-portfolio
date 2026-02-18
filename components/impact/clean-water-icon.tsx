export function CleanWaterIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Water drop with wave inside */}
      <path
        d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z"
        fill="currentColor"
        opacity={0.15}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Wave line 1 */}
      <path
        d="M7.5 14c1-1.2 2.5-1.2 3.5 0s2.5 1.2 3.5 0"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      {/* Wave line 2 */}
      <path
        d="M8.5 17c.8-.9 1.8-.9 2.5 0s1.8.9 2.5 0"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      {/* Sparkle / clean indicator */}
      <circle cx="10" cy="9.5" r="0.8" fill="currentColor" opacity={0.6} />
      <circle cx="13" cy="8" r="0.5" fill="currentColor" opacity={0.4} />
    </svg>
  )
}
