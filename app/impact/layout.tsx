export default function ImpactLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="light bg-white text-black" style={{ colorScheme: "light" }}>
      {children}
    </div>
  )
}
