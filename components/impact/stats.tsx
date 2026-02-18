const stats = [
  { value: "12,847", label: "People Served", suffix: "" },
  { value: "47", label: "Water Projects", suffix: "" },
  { value: "100", label: "Donations to Projects", suffix: "%" },
  { value: "8", label: "Communities Reached", suffix: "" },
]

export function ImpactStats() {
  return (
    <section className="border-b border-[#e8e8e8] bg-white px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
              <span className="text-4xl font-bold text-[#0077b6]">
                {stat.value}{stat.suffix}
              </span>
              <span className="text-sm font-medium text-[#666]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
