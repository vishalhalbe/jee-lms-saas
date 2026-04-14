import { Badge } from "@/components/ui/GlassBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { leaderboard, mockUser } from "@/data/mockData";
import { StudentLayout } from "@/layouts/StudentLayout";
import { cn } from "@/lib/utils";
import { Flame, TrendingUp, Trophy } from "lucide-react";
import { useState } from "react";

type TimePeriod = "All Time" | "This Month" | "This Week";

const PERIODS: TimePeriod[] = ["All Time", "This Month", "This Week"];

const PODIUM_SCORE_MULTIPLIERS: Record<TimePeriod, number> = {
  "All Time": 1,
  "This Month": 0.12,
  "This Week": 0.03,
};

const MEDAL_COLORS = [
  {
    text: "text-amber-400",
    ring: "ring-amber-400/50",
    bg: "from-amber-500/25 to-yellow-500/10",
    border: "border-amber-400/40",
    glow: "shadow-[0_0_28px_oklch(0.78_0.18_85/0.45)]",
    podiumBg: "bg-gradient-to-b from-amber-500/25 to-yellow-500/5",
    emoji: "🥇",
    label: "1st",
  },
  {
    text: "text-slate-300",
    ring: "ring-slate-300/40",
    bg: "from-slate-400/20 to-slate-500/5",
    border: "border-slate-300/25",
    glow: "shadow-[0_0_18px_oklch(0.72_0_0/0.25)]",
    podiumBg: "bg-gradient-to-b from-slate-400/20 to-slate-500/5",
    emoji: "🥈",
    label: "2nd",
  },
  {
    text: "text-orange-400",
    ring: "ring-orange-400/40",
    bg: "from-orange-500/20 to-amber-600/5",
    border: "border-orange-400/30",
    glow: "shadow-[0_0_18px_oklch(0.72_0.18_50/0.3)]",
    podiumBg: "bg-gradient-to-b from-orange-500/20 to-amber-600/5",
    emoji: "🥉",
    label: "3rd",
  },
];

const AVATAR_GRADIENTS = [
  "from-violet-600 to-purple-700",
  "from-cyan-500 to-teal-600",
  "from-indigo-500 to-blue-600",
  "from-pink-500 to-rose-600",
  "from-emerald-500 to-green-600",
  "from-amber-500 to-orange-600",
  "from-fuchsia-500 to-purple-600",
  "from-sky-500 to-blue-600",
  "from-lime-500 to-green-600",
  "from-red-500 to-orange-600",
];

function getAvatarGradient(rank: number) {
  return AVATAR_GRADIENTS[(rank - 1) % AVATAR_GRADIENTS.length];
}

function applyPeriodScore(score: number, multiplier: number) {
  return Math.round(score * multiplier);
}

function RankBadge({ rank }: { rank: number }) {
  if (rank <= 3) {
    const medal = MEDAL_COLORS[rank - 1];
    return <span className={cn("text-base", medal.text)}>{medal.emoji}</span>;
  }
  return (
    <span className="text-sm font-display font-semibold text-muted-foreground w-6 text-center inline-block">
      {rank}
    </span>
  );
}

export default function Leaderboard() {
  const [period, setPeriod] = useState<TimePeriod>("All Time");

  const multiplier = PODIUM_SCORE_MULTIPLIERS[period];
  const currentUser = leaderboard.find((e) => e.isCurrentUser);
  const currentUserScore = currentUser
    ? applyPeriodScore(currentUser.score, multiplier)
    : 0;

  // Podium: left=2nd, center=1st, right=3rd
  const podiumEntries = [leaderboard[1], leaderboard[0], leaderboard[2]];
  // medal index mapping: left->1(silver), center->0(gold), right->2(bronze)
  const podiumMedalIdx = [1, 0, 2];
  // Heights in px for proportional podium
  const podiumHeights = [96, 144, 72];

  return (
    <StudentLayout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center shadow-glow-lg mx-auto mb-4">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <h1 className="font-display font-bold text-3xl text-foreground mb-1">
            Leaderboard
          </h1>
          <p className="text-muted-foreground text-sm">
            Compete with top JEE aspirants nationwide
          </p>
        </div>

        {/* Your Stats Bar */}
        {currentUser && (
          <div
            className="grid grid-cols-3 gap-3 mb-6 animate-slide-up"
            style={{ animationDelay: "0.05s" } as React.CSSProperties}
          >
            {[
              {
                label: "Your Rank",
                value: `#${currentUser.rank}`,
                icon: TrendingUp,
                color: "text-primary",
              },
              {
                label: "Your Score",
                value: currentUserScore.toLocaleString(),
                icon: Trophy,
                color: "text-amber-400",
              },
              {
                label: "Streak",
                value: `${mockUser.streak} days`,
                icon: Flame,
                color: "text-orange-400",
              },
            ].map(({ label, value, icon: Icon, color }) => (
              <GlassCard
                key={label}
                className="p-3 sm:p-4 text-center"
                data-ocid={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <Icon className={cn("h-4 w-4 mx-auto mb-1.5", color)} />
                <p className={cn("font-display font-bold text-lg", color)}>
                  {value}
                </p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </GlassCard>
            ))}
          </div>
        )}

        {/* Time Period Filter — active pill */}
        <div
          className="flex justify-center mb-10 animate-slide-up"
          style={{ animationDelay: "0.1s" } as React.CSSProperties}
        >
          <div
            className="inline-flex gap-1 p-1.5 glass rounded-xl"
            role="tablist"
            aria-label="Time period filter"
            data-ocid="period-filter"
          >
            {PERIODS.map((p) => (
              <button
                key={p}
                type="button"
                role="tab"
                aria-selected={period === p}
                onClick={() => setPeriod(p)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-display font-medium transition-smooth",
                  period === p
                    ? "gradient-primary text-white shadow-glow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30",
                )}
                data-ocid={`period-${p.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 Podium — proportional heights, enhanced glow */}
        <div
          className="flex items-end justify-center gap-4 sm:gap-8 mb-10 animate-slide-up"
          style={{ animationDelay: "0.15s" } as React.CSSProperties}
          aria-label="Top 3 podium"
        >
          {podiumEntries.map((entry, i) => {
            const medalIdx = podiumMedalIdx[i];
            const medal = MEDAL_COLORS[medalIdx];
            const isCenter = i === 1;
            const podiumScore = applyPeriodScore(entry.score, multiplier);
            const podiumH = podiumHeights[i];

            return (
              <div key={entry.rank} className="flex flex-col items-center">
                {/* Rank badge */}
                <div
                  className={cn(
                    "mb-2 px-3 py-1 rounded-full text-xs font-display font-bold border",
                    medal.text,
                    medal.border,
                    "bg-muted/20",
                  )}
                >
                  {medal.emoji} {medal.label}
                </div>

                {/* Avatar */}
                <div
                  className={cn(
                    "rounded-full flex items-center justify-center font-bold text-white ring-2 transition-smooth",
                    `bg-gradient-to-br ${getAvatarGradient(entry.rank)}`,
                    medal.ring,
                    medal.glow,
                    isCenter
                      ? "h-16 w-16 text-base mb-2"
                      : "h-12 w-12 text-sm mb-2",
                  )}
                >
                  {entry.avatar}
                </div>

                {/* Name */}
                <p
                  className={cn(
                    "font-display font-semibold mb-0.5 text-center",
                    isCenter
                      ? "text-base text-foreground"
                      : "text-sm text-muted-foreground",
                  )}
                >
                  {entry.name.split(" ")[0]}
                </p>

                {/* Score */}
                <p
                  className={cn(
                    "font-display font-bold mb-2 text-xs sm:text-sm",
                    medal.text,
                  )}
                >
                  {podiumScore.toLocaleString()} pts
                </p>

                {/* Streak */}
                <div className="flex items-center gap-1 mb-2">
                  <Flame className="h-3 w-3 text-orange-400" />
                  <span className="text-xs text-orange-400 font-display">
                    {entry.streak}d
                  </span>
                </div>

                {/* Podium block — proportional height */}
                <div
                  className={cn(
                    "w-20 sm:w-24 rounded-t-xl flex items-center justify-center border",
                    medal.border,
                    medal.podiumBg,
                    "glass-lg",
                  )}
                  style={{ height: podiumH }}
                >
                  <span
                    className={cn(
                      "font-display font-bold text-2xl",
                      medal.text,
                    )}
                  >
                    {entry.rank}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Current User Highlight Banner */}
        {currentUser && (
          <GlassCard
            className="p-4 mb-6 border-primary/40 shadow-[0_0_24px_oklch(0.68_0.25_280/0.18)] animate-slide-up bg-primary/5"
            style={{ animationDelay: "0.2s" } as React.CSSProperties}
            data-ocid="current-user-banner"
          >
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "h-10 w-10 rounded-full shrink-0 flex items-center justify-center text-sm font-bold text-white ring-2 ring-primary/50 shadow-glow-sm",
                  `bg-gradient-to-br ${getAvatarGradient(currentUser.rank)}`,
                )}
              >
                {currentUser.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-display font-semibold text-foreground text-sm">
                    {currentUser.name}
                  </span>
                  <Badge variant="streak">You</Badge>
                  <Badge variant="high-yield">
                    #{currentUser.rank} nationally
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Keep pushing! Practice daily to climb the ranks.
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-display font-bold text-primary text-lg">
                  #{currentUser.rank}
                </p>
                <p className="text-xs text-muted-foreground">
                  {currentUserScore.toLocaleString()} pts
                </p>
              </div>
            </div>
          </GlassCard>
        )}

        {/* Rankings Table */}
        <GlassCard
          variant="lg"
          className="overflow-hidden animate-slide-up"
          style={{ animationDelay: "0.25s" } as React.CSSProperties}
        >
          {/* Table header */}
          <div className="px-5 py-3 border-b border-border/20 bg-muted/10">
            <div className="grid grid-cols-12 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider">
              <span className="col-span-1">#</span>
              <span className="col-span-5">Student</span>
              <span className="col-span-2 text-right">Score</span>
              <span className="col-span-2 text-right hidden sm:block">
                Streak
              </span>
              <span className="col-span-2 text-right">Active</span>
            </div>
          </div>

          {/* Table rows — alternating glass tint */}
          <div className="divide-y divide-border/10 max-h-[520px] overflow-y-auto scrollbar-thin">
            {leaderboard.map((entry, idx) => {
              const entryScore = applyPeriodScore(entry.score, multiplier);
              const isUser = entry.isCurrentUser;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={entry.rank}
                  className={cn(
                    "px-5 py-3.5 grid grid-cols-12 items-center gap-2 transition-smooth hover:bg-primary/5",
                    "animate-slide-up",
                    isUser
                      ? "bg-primary/10 border-l-2 border-primary shadow-[inset_2px_0_12px_oklch(0.68_0.25_280/0.12)]"
                      : isEven
                        ? "bg-muted/5"
                        : "bg-transparent",
                  )}
                  style={
                    {
                      animationDelay: `${0.3 + idx * 0.05}s`,
                    } as React.CSSProperties
                  }
                  data-ocid={`leaderboard-row-${entry.rank}`}
                >
                  {/* Rank */}
                  <div className="col-span-1 flex items-center">
                    <RankBadge rank={entry.rank} />
                  </div>

                  {/* Avatar + Name */}
                  <div className="col-span-5 flex items-center gap-3 min-w-0">
                    <div
                      className={cn(
                        "h-9 w-9 rounded-full shrink-0 flex items-center justify-center text-xs font-bold text-white",
                        `bg-gradient-to-br ${getAvatarGradient(entry.rank)}`,
                        isUser && "ring-2 ring-primary/50 shadow-glow-sm",
                      )}
                    >
                      {entry.avatar}
                    </div>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "font-display font-medium text-sm truncate",
                          isUser ? "text-primary" : "text-foreground",
                        )}
                      >
                        {entry.name}
                        {isUser && (
                          <span className="ml-1.5 text-xs text-muted-foreground font-normal">
                            (you)
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Score — right-aligned */}
                  <div className="col-span-2 text-right">
                    <span
                      className={cn(
                        "font-display font-semibold text-sm tabular-nums",
                        isUser ? "text-primary" : "text-foreground",
                      )}
                    >
                      {entryScore.toLocaleString()}
                    </span>
                  </div>

                  {/* Streak — right-aligned */}
                  <div className="col-span-2 text-right items-center gap-1 hidden sm:flex justify-end">
                    <Flame className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                    <span className="text-sm font-display font-medium text-orange-400 tabular-nums">
                      {entry.streak}
                    </span>
                  </div>

                  {/* Last active */}
                  <div className="col-span-2 text-right">
                    <span className="text-xs text-muted-foreground">
                      {entry.lastActive}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Empty state */}
        {leaderboard.length === 0 && (
          <GlassCard
            className="p-12 text-center mt-4"
            data-ocid="leaderboard-empty"
          >
            <Trophy className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-display font-medium text-foreground mb-1">
              No rankings yet
            </p>
            <p className="text-sm text-muted-foreground">
              Be the first to practice and claim the top spot!
            </p>
          </GlassCard>
        )}

        {/* Motivation CTA */}
        <GlassCard
          className="mt-6 p-5 gradient-border text-center animate-slide-up"
          style={{ animationDelay: "0.85s" } as React.CSSProperties}
          data-ocid="motivation-cta"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">🚀</span>
            <p className="font-display font-semibold text-foreground">
              Rise to the top!
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Practice 10 more questions today to improve your rank by 3
            positions.
            <span className="text-primary font-medium ml-1 cursor-pointer hover:underline">
              Start practising →
            </span>
          </p>
        </GlassCard>
      </div>
    </StudentLayout>
  );
}
