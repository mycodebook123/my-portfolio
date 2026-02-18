import { Flame, Star, Clock, CheckCircle2, Trophy } from "lucide-react"

const stats = [
  { label: "Day Streak", value: "7", icon: Flame, color: "#ff9600", bg: "#fff8e1" },
  { label: "Total XP", value: "2,340", icon: Star, color: "#ff4b4b", bg: "#fff1f1" },
  { label: "Time Spent", value: "48h", icon: Clock, color: "#1cb0f6", bg: "#e6f7ff" },
  { label: "Completed", value: "60", icon: CheckCircle2, color: "#8B5CF6", bg: "#ede9fe" },
]

const weeklyData = [
  { day: "Mon", xp: 120, max: 200 },
  { day: "Tue", xp: 180, max: 200 },
  { day: "Wed", xp: 90, max: 200 },
  { day: "Thu", xp: 200, max: 200 },
  { day: "Fri", xp: 150, max: 200 },
  { day: "Sat", xp: 60, max: 200 },
  { day: "Sun", xp: 0, max: 200 },
]

const achievements = [
  { name: "Wildfire", desc: "Reach a 7 day streak", icon: Flame, color: "#ff9600", earned: true },
  { name: "Champion", desc: "Finish 1st in a league", icon: Trophy, color: "#ff4b4b", earned: true },
  { name: "Scholar", desc: "Complete 100 lessons", icon: Star, color: "#1cb0f6", earned: false },
]

export function ProgressSection() {
  return (
    <section id="progress" className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="h-8 w-1.5 rounded-full bg-[#ff9600]" />
        <h2 className="text-xl font-extrabold text-[#333]">Your Stats</h2>
      </div>

      {/* Stat Cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center gap-4 rounded-2xl border-2 border-[#e5e5e5] bg-white p-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: stat.bg }}
            >
              <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
            </div>
            <div>
              <span className="text-2xl font-extrabold text-[#333]">{stat.value}</span>
              <p className="text-xs font-bold text-[#afafaf]">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weekly Bar Chart */}
        <div className="rounded-2xl border-2 border-[#e5e5e5] bg-white p-6">
          <h3 className="mb-6 text-base font-extrabold text-[#333]">Weekly XP</h3>
          <div className="flex items-end justify-between gap-3">
            {weeklyData.map((d) => {
              const pct = (d.xp / d.max) * 100
              const isToday = d.day === "Sun"
              return (
                <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-bold" style={{ color: pct > 80 ? "#58cc02" : "#afafaf" }}>
                    {d.xp > 0 ? d.xp : ""}
                  </span>
                  <div className="relative h-28 w-full overflow-hidden rounded-xl bg-[#e5e5e5]">
                    <div
                      className="absolute bottom-0 w-full rounded-xl transition-all duration-700"
                      style={{
                        height: `${pct}%`,
                        backgroundColor: pct >= 100 ? "#8B5CF6" : pct >= 50 ? "#1cb0f6" : "#ffc800",
                      }}
                    />
                  </div>
                  <span className={`text-xs font-bold ${isToday ? "text-[#1cb0f6]" : "text-[#afafaf]"}`}>
                    {d.day}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Achievements */}
        <div className="rounded-2xl border-2 border-[#e5e5e5] bg-white p-6">
          <h3 className="mb-6 text-base font-extrabold text-[#333]">Achievements</h3>
          <div className="flex flex-col gap-4">
            {achievements.map((a) => (
              <div
                key={a.name}
                className={`flex items-center gap-4 rounded-xl border-2 p-4 ${
                  a.earned ? "border-[#e5e5e5] bg-white" : "border-dashed border-[#d0d0d0] bg-[#f7f7f7]"
                }`}
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: a.earned ? a.color : "#e5e5e5",
                    opacity: a.earned ? 1 : 0.5,
                  }}
                >
                  <a.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className={`font-extrabold ${a.earned ? "text-[#333]" : "text-[#afafaf]"}`}>{a.name}</p>
                  <p className="text-sm text-[#afafaf]">{a.desc}</p>
                </div>
                {a.earned && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#8B5CF6]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
