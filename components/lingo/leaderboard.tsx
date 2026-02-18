import { Trophy, Shield, Crown } from "lucide-react"

const leaders = [
  { rank: 1, name: "Meklit W.", xp: 2340, avatar: "MW" },
  { rank: 2, name: "Amanuel T.", xp: 2180, avatar: "AT" },
  { rank: 3, name: "Sara K.", xp: 1950, avatar: "SK" },
  { rank: 4, name: "Daniel H.", xp: 1820, avatar: "DH" },
  { rank: 5, name: "Hiwot B.", xp: 1650, avatar: "HB" },
]

const rankColors = ["#ff9600", "#afafaf", "#cd7f32"]
const rankBgs = ["#fff8e1", "#f7f7f7", "#fef3e2"]

export function LeaderboardSection() {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border-2 border-[#e5e5e5] bg-white p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-1.5 rounded-full bg-[#ff9600]" />
          <h3 className="text-base font-extrabold text-[#333]">Leaderboard</h3>
        </div>
        <div className="flex items-center gap-1.5 rounded-xl bg-[#fff8e1] px-3 py-1.5">
          <Shield className="h-4 w-4 text-[#ff9600]" />
          <span className="text-xs font-extrabold text-[#ff9600]">Gold League</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {leaders.map((leader, i) => {
          const isTop3 = leader.rank <= 3
          return (
            <div
              key={leader.rank}
              className={`flex items-center gap-4 rounded-xl p-3 transition-colors ${
                leader.rank === 1 ? "bg-[#fff8e1]" : "hover:bg-[#f7f7f7]"
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center">
                {leader.rank === 1 ? (
                  <Crown className="h-6 w-6 text-[#ff9600]" />
                ) : (
                  <span className={`text-base font-extrabold ${isTop3 ? "" : "text-[#afafaf]"}`} style={isTop3 ? { color: rankColors[i] } : {}}>
                    {leader.rank}
                  </span>
                )}
              </div>
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white"
                style={{
                  backgroundColor: isTop3 ? rankColors[i] : "#e5e5e5",
                  color: isTop3 ? "white" : "#777",
                }}
              >
                {leader.avatar}
              </div>
              <div className="flex-1">
                <p className="text-sm font-extrabold text-[#333]">{leader.name}</p>
              </div>
              <span
                className="rounded-lg px-3 py-1 text-sm font-extrabold"
                style={{
                  backgroundColor: isTop3 ? rankBgs[i] : "#f7f7f7",
                  color: isTop3 ? rankColors[i] : "#afafaf",
                }}
              >
                {leader.xp.toLocaleString()} XP
              </span>
            </div>
          )
        })}
      </div>

      <button
        onClick={() => {
          const el = document.createElement("div")
          el.className = "fixed bottom-6 left-6 z-50 rounded-2xl border-2 border-[#8B5CF6] bg-white px-5 py-3 shadow-lg"
          el.innerHTML = '<p class="text-sm font-bold text-[#8B5CF6]">Full leaderboard coming soon!</p>'
          document.body.appendChild(el)
          setTimeout(() => el.remove(), 2500)
        }}
        className="rounded-2xl border-2 border-[#e5e5e5] bg-white py-3 text-sm font-extrabold uppercase tracking-wide text-[#8B5CF6] transition-colors hover:bg-[#f7f7f7] active:translate-y-0.5"
      >
        View Full Leaderboard
      </button>
    </div>
  )
}
