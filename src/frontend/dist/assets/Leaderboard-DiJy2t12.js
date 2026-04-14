import { r as reactExports, j as jsxRuntimeExports } from "./index-C6iiAZEo.js";
import { B as Badge } from "./GlassBadge-9RB1RzOl.js";
import { G as GlassCard, a as cn } from "./zap-BDUlQSAU.js";
import { l as leaderboard, m as mockUser } from "./mockData-k-CkYqYS.js";
import { S as StudentLayout } from "./StudentLayout-CvPxvk-J.js";
import { T as Trophy } from "./trophy-DVSJ9DR2.js";
import { T as TrendingUp } from "./trending-up-_NORAKBU.js";
import { F as Flame } from "./flame-DX8rizOA.js";
import "./x-Cd_hVXcq.js";
import "./book-open-B9Jp0giu.js";
import "./chevron-down-CQYuUCqk.js";
const PERIODS = ["All Time", "This Month", "This Week"];
const PODIUM_SCORE_MULTIPLIERS = {
  "All Time": 1,
  "This Month": 0.12,
  "This Week": 0.03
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
    label: "1st"
  },
  {
    text: "text-slate-300",
    ring: "ring-slate-300/40",
    bg: "from-slate-400/20 to-slate-500/5",
    border: "border-slate-300/25",
    glow: "shadow-[0_0_18px_oklch(0.72_0_0/0.25)]",
    podiumBg: "bg-gradient-to-b from-slate-400/20 to-slate-500/5",
    emoji: "🥈",
    label: "2nd"
  },
  {
    text: "text-orange-400",
    ring: "ring-orange-400/40",
    bg: "from-orange-500/20 to-amber-600/5",
    border: "border-orange-400/30",
    glow: "shadow-[0_0_18px_oklch(0.72_0.18_50/0.3)]",
    podiumBg: "bg-gradient-to-b from-orange-500/20 to-amber-600/5",
    emoji: "🥉",
    label: "3rd"
  }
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
  "from-red-500 to-orange-600"
];
function getAvatarGradient(rank) {
  return AVATAR_GRADIENTS[(rank - 1) % AVATAR_GRADIENTS.length];
}
function applyPeriodScore(score, multiplier) {
  return Math.round(score * multiplier);
}
function RankBadge({ rank }) {
  if (rank <= 3) {
    const medal = MEDAL_COLORS[rank - 1];
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("text-base", medal.text), children: medal.emoji });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-muted-foreground w-6 text-center inline-block", children: rank });
}
function Leaderboard() {
  const [period, setPeriod] = reactExports.useState("All Time");
  const multiplier = PODIUM_SCORE_MULTIPLIERS[period];
  const currentUser = leaderboard.find((e) => e.isCurrentUser);
  const currentUserScore = currentUser ? applyPeriodScore(currentUser.score, multiplier) : 0;
  const podiumEntries = [leaderboard[1], leaderboard[0], leaderboard[2]];
  const podiumMedalIdx = [1, 0, 2];
  const podiumHeights = [96, 144, 72];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StudentLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8 animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center shadow-glow-lg mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-8 w-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl text-foreground mb-1", children: "Leaderboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Compete with top JEE aspirants nationwide" })
    ] }),
    currentUser && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-3 gap-3 mb-6 animate-slide-up",
        style: { animationDelay: "0.05s" },
        children: [
          {
            label: "Your Rank",
            value: `#${currentUser.rank}`,
            icon: TrendingUp,
            color: "text-primary"
          },
          {
            label: "Your Score",
            value: currentUserScore.toLocaleString(),
            icon: Trophy,
            color: "text-amber-400"
          },
          {
            label: "Streak",
            value: `${mockUser.streak} days`,
            icon: Flame,
            color: "text-orange-400"
          }
        ].map(({ label, value, icon: Icon, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          GlassCard,
          {
            className: "p-3 sm:p-4 text-center",
            "data-ocid": `stat-${label.toLowerCase().replace(/\s+/g, "-")}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: cn("h-4 w-4 mx-auto mb-1.5", color) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: cn("font-display font-bold text-lg", color), children: value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
            ]
          },
          label
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex justify-center mb-10 animate-slide-up",
        style: { animationDelay: "0.1s" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "inline-flex gap-1 p-1.5 glass rounded-xl",
            role: "tablist",
            "aria-label": "Time period filter",
            "data-ocid": "period-filter",
            children: PERIODS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": period === p,
                onClick: () => setPeriod(p),
                className: cn(
                  "px-4 py-2 rounded-lg text-sm font-display font-medium transition-smooth",
                  period === p ? "gradient-primary text-white shadow-glow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                ),
                "data-ocid": `period-${p.toLowerCase().replace(/\s+/g, "-")}`,
                children: p
              },
              p
            ))
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-end justify-center gap-4 sm:gap-8 mb-10 animate-slide-up",
        style: { animationDelay: "0.15s" },
        "aria-label": "Top 3 podium",
        children: podiumEntries.map((entry, i) => {
          const medalIdx = podiumMedalIdx[i];
          const medal = MEDAL_COLORS[medalIdx];
          const isCenter = i === 1;
          const podiumScore = applyPeriodScore(entry.score, multiplier);
          const podiumH = podiumHeights[i];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: cn(
                  "mb-2 px-3 py-1 rounded-full text-xs font-display font-bold border",
                  medal.text,
                  medal.border,
                  "bg-muted/20"
                ),
                children: [
                  medal.emoji,
                  " ",
                  medal.label
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "rounded-full flex items-center justify-center font-bold text-white ring-2 transition-smooth",
                  `bg-gradient-to-br ${getAvatarGradient(entry.rank)}`,
                  medal.ring,
                  medal.glow,
                  isCenter ? "h-16 w-16 text-base mb-2" : "h-12 w-12 text-sm mb-2"
                ),
                children: entry.avatar
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "font-display font-semibold mb-0.5 text-center",
                  isCenter ? "text-base text-foreground" : "text-sm text-muted-foreground"
                ),
                children: entry.name.split(" ")[0]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: cn(
                  "font-display font-bold mb-2 text-xs sm:text-sm",
                  medal.text
                ),
                children: [
                  podiumScore.toLocaleString(),
                  " pts"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-3 w-3 text-orange-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-orange-400 font-display", children: [
                entry.streak,
                "d"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "w-20 sm:w-24 rounded-t-xl flex items-center justify-center border",
                  medal.border,
                  medal.podiumBg,
                  "glass-lg"
                ),
                style: { height: podiumH },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: cn(
                      "font-display font-bold text-2xl",
                      medal.text
                    ),
                    children: entry.rank
                  }
                )
              }
            )
          ] }, entry.rank);
        })
      }
    ),
    currentUser && /* @__PURE__ */ jsxRuntimeExports.jsx(
      GlassCard,
      {
        className: "p-4 mb-6 border-primary/40 shadow-[0_0_24px_oklch(0.68_0.25_280/0.18)] animate-slide-up bg-primary/5",
        style: { animationDelay: "0.2s" },
        "data-ocid": "current-user-banner",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "h-10 w-10 rounded-full shrink-0 flex items-center justify-center text-sm font-bold text-white ring-2 ring-primary/50 shadow-glow-sm",
                `bg-gradient-to-br ${getAvatarGradient(currentUser.rank)}`
              ),
              children: currentUser.avatar
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-sm", children: currentUser.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "streak", children: "You" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "high-yield", children: [
                "#",
                currentUser.rank,
                " nationally"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Keep pushing! Practice daily to climb the ranks." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-primary text-lg", children: [
              "#",
              currentUser.rank
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              currentUserScore.toLocaleString(),
              " pts"
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GlassCard,
      {
        variant: "lg",
        className: "overflow-hidden animate-slide-up",
        style: { animationDelay: "0.25s" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-3 border-b border-border/20 bg-muted/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-12 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-span-1", children: "#" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-span-5", children: "Student" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-span-2 text-right", children: "Score" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-span-2 text-right hidden sm:block", children: "Streak" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-span-2 text-right", children: "Active" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/10 max-h-[520px] overflow-y-auto scrollbar-thin", children: leaderboard.map((entry, idx) => {
            const entryScore = applyPeriodScore(entry.score, multiplier);
            const isUser = entry.isCurrentUser;
            const isEven = idx % 2 === 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: cn(
                  "px-5 py-3.5 grid grid-cols-12 items-center gap-2 transition-smooth hover:bg-primary/5",
                  "animate-slide-up",
                  isUser ? "bg-primary/10 border-l-2 border-primary shadow-[inset_2px_0_12px_oklch(0.68_0.25_280/0.12)]" : isEven ? "bg-muted/5" : "bg-transparent"
                ),
                style: {
                  animationDelay: `${0.3 + idx * 0.05}s`
                },
                "data-ocid": `leaderboard-row-${entry.rank}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-1 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RankBadge, { rank: entry.rank }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-5 flex items-center gap-3 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: cn(
                          "h-9 w-9 rounded-full shrink-0 flex items-center justify-center text-xs font-bold text-white",
                          `bg-gradient-to-br ${getAvatarGradient(entry.rank)}`,
                          isUser && "ring-2 ring-primary/50 shadow-glow-sm"
                        ),
                        children: entry.avatar
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: cn(
                          "font-display font-medium text-sm truncate",
                          isUser ? "text-primary" : "text-foreground"
                        ),
                        children: [
                          entry.name,
                          isUser && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-xs text-muted-foreground font-normal", children: "(you)" })
                        ]
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "font-display font-semibold text-sm tabular-nums",
                        isUser ? "text-primary" : "text-foreground"
                      ),
                      children: entryScore.toLocaleString()
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 text-right items-center gap-1 hidden sm:flex justify-end", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-3.5 w-3.5 text-orange-400 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-medium text-orange-400 tabular-nums", children: entry.streak })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: entry.lastActive }) })
                ]
              },
              entry.rank
            );
          }) })
        ]
      }
    ),
    leaderboard.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GlassCard,
      {
        className: "p-12 text-center mt-4",
        "data-ocid": "leaderboard-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-10 w-10 text-muted-foreground mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-medium text-foreground mb-1", children: "No rankings yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Be the first to practice and claim the top spot!" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GlassCard,
      {
        className: "mt-6 p-5 gradient-border text-center animate-slide-up",
        style: { animationDelay: "0.85s" },
        "data-ocid": "motivation-cta",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "🚀" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "Rise to the top!" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Practice 10 more questions today to improve your rank by 3 positions.",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium ml-1 cursor-pointer hover:underline", children: "Start practising →" })
          ] })
        ]
      }
    )
  ] }) });
}
export {
  Leaderboard as default
};
