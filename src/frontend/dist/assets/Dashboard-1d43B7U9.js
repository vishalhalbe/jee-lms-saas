import { j as jsxRuntimeExports, L as Link } from "./index-C6iiAZEo.js";
import { B as Badge } from "./GlassBadge-9RB1RzOl.js";
import { G as GlassButton } from "./GlassButton-DW7bq_sp.js";
import { c as createLucideIcon, G as GlassCard, Z as Zap } from "./zap-BDUlQSAU.js";
import { P as ProgressBar } from "./ProgressBar-2qR6GusF.js";
import { m as mockUser, s as subjects, t as topics, a as pyqQuestions } from "./mockData-k-CkYqYS.js";
import { S as StudentLayout } from "./StudentLayout-CvPxvk-J.js";
import { F as Flame } from "./flame-DX8rizOA.js";
import { B as BookOpen } from "./book-open-B9Jp0giu.js";
import { T as TrendingUp } from "./trending-up-_NORAKBU.js";
import { T as Trophy } from "./trophy-DVSJ9DR2.js";
import { A as ArrowRight } from "./arrow-right-BbFK0Mfp.js";
import { C as Clock } from "./clock-COGTmOGG.js";
import { S as Star } from "./star-CEE6aAWu.js";
import "./x-Cd_hVXcq.js";
import "./chevron-down-CQYuUCqk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode);
const highYieldTopics = topics.filter((t) => t.isHighYield).slice(0, 6);
const recentPYQs = pyqQuestions.slice(0, 4);
const today = /* @__PURE__ */ new Date();
const dateString = today.toLocaleDateString("en-IN", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
});
const WEEK_DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const completedDayIndices = [0, 1, 2, 3, 4];
function StatCard({
  icon: Icon,
  label,
  value,
  unit,
  color,
  bg,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    GlassCard,
    {
      className: "p-5 animate-slide-up",
      hover: true,
      style: { animationDelay: `${delay}s` },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-10 w-10 rounded-xl ${bg} flex items-center justify-center`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `h-5 w-5 ${color}` })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-xs font-display font-semibold ${color} uppercase tracking-wide`,
              children: label
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1.5 mt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `font-display font-bold text-3xl leading-none ${color}`,
              children: value
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground pb-0.5", children: unit })
        ] })
      ]
    }
  );
}
function SubjectCard({
  subject,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    GlassCard,
    {
      hover: true,
      className: "p-5 animate-slide-up flex flex-col gap-3",
      style: { animationDelay: `${0.1 + index * 0.1}s` },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: subject.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: subject.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-xl gradient-text", children: [
            subject.completion,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { value: subject.completion, variant: "gradient" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            subject.completedTopics,
            "/",
            subject.topicCount,
            " topics"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-medium text-muted-foreground", children: subject.completion < 50 ? "In progress" : subject.completion < 80 ? "On track" : "Almost done" })
        ] })
      ]
    }
  );
}
function HighYieldTopicCard({
  topic,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    GlassCard,
    {
      hover: true,
      className: "p-4 animate-slide-up flex flex-col gap-2",
      style: { animationDelay: `${0.15 + index * 0.08}s` },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "high-yield", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3" }),
              "⚡ High Yield"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground leading-snug truncate", children: topic.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "subject",
              subject: topic.subject,
              className: "shrink-0",
              children: topic.subject === "physics" ? "⚡" : topic.subject === "chemistry" ? "🧪" : "∑"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2", children: topic.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto pt-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { value: topic.completion, variant: "thin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-display font-semibold text-muted-foreground", children: [
              topic.completion,
              "% done"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              topic.questionCount,
              " Qs"
            ] })
          ] })
        ] })
      ]
    }
  );
}
function PYQCard({ q }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/practice", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    GlassCard,
    {
      hover: true,
      className: "p-4 h-full flex flex-col gap-3 cursor-pointer group",
      "data-ocid": "pyq-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "subject",
              subject: q.subject.toLowerCase(),
              children: [
                q.subject === "Physics" ? "⚡" : q.subject === "Chemistry" ? "🧪" : "∑",
                " ",
                q.subject
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "difficulty", difficulty: q.difficulty, children: q.difficulty }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "year", children: [
            "JEE ",
            q.year
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground line-clamp-3 flex-1", children: q.questionText }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-2 border-t border-border/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground truncate", children: q.topic }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-primary group-hover:text-primary/80 flex items-center gap-1 transition-smooth shrink-0", children: [
            "Solve ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
          ] })
        ] })
      ]
    }
  ) });
}
function Dashboard() {
  const stats = [
    {
      icon: Flame,
      label: "Streak",
      value: String(mockUser.streak),
      unit: "days 🔥",
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      delay: 0.1
    },
    {
      icon: BookOpen,
      label: "Modules",
      value: String(mockUser.modulesCompleted),
      unit: `/ ${mockUser.totalModules}`,
      color: "text-accent",
      bg: "bg-accent/10",
      delay: 0.15
    },
    {
      icon: TrendingUp,
      label: "Mock Tests",
      value: String(mockUser.mockTestsTaken),
      unit: "taken",
      color: "text-primary",
      bg: "bg-primary/10",
      delay: 0.2
    },
    {
      icon: Trophy,
      label: "Rank",
      value: "#4",
      unit: "nationwide",
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      delay: 0.25
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StudentLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-fade-in", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-3xl md:text-4xl text-foreground", children: [
          "Hey",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: mockUser.name.split(" ")[0] }),
          "! 👋"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1 text-sm", children: "Keep up the great work — you're making solid progress!" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground glass px-3 py-2 rounded-lg self-start sm:self-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: dateString })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: stats.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { ...stat }, stat.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up",
        style: { animationDelay: "0.2s" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { variant: "lg", className: "p-6 lg:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Your JEE Journey" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/topics",
                  className: "text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-smooth",
                  children: [
                    "View all ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: subjects.map((subject) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: subject.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-medium text-foreground", children: subject.name })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground hidden sm:block", children: [
                    subject.completedTopics,
                    "/",
                    subject.topicCount,
                    " topics"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-display font-bold gradient-text", children: [
                    subject.completion,
                    "%"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { value: subject.completion, variant: "gradient" })
            ] }, subject.id)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-border/20", children: [
              {
                label: "Modules Done",
                value: `${mockUser.modulesCompleted}/${mockUser.totalModules}`
              },
              {
                label: "Mock Tests",
                value: String(mockUser.mockTestsTaken)
              },
              { label: "Streak 🔥", value: `${mockUser.streak}d` }
            ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl gradient-text", children: value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: label })
            ] }, label)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/practice", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                GlassButton,
                {
                  variant: "primary",
                  size: "sm",
                  className: "w-full",
                  "data-ocid": "practice-cta",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4" }),
                    "Practice PYQs"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/topics", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                GlassButton,
                {
                  variant: "secondary",
                  size: "sm",
                  className: "w-full",
                  "data-ocid": "topics-cta",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4" }),
                    "Explore Topics"
                  ]
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-5 relative overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-28 h-28 bg-orange-500/10 rounded-bl-3xl blur-2xl pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-2xl bg-orange-500/15 border border-orange-500/25 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-7 w-7 text-orange-400 animate-pulse-glow" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-display", children: "Daily Streak" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-3xl text-orange-400 leading-tight", children: [
                      mockUser.streak,
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base ml-1 text-orange-300/80", children: "days 🔥" })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "Don't break it! Study for at least 30 minutes today to keep your streak alive." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-display", children: "Last 7 days" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: WEEK_DAYS.map((day, i) => {
                    const completed = completedDayIndices.includes(i);
                    const isToday = i === 5;
                    const dayKey = `day-${i}-${day}`;
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex-1 flex flex-col items-center gap-1",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: `w-full aspect-square rounded-lg flex items-center justify-center transition-smooth ${completed ? "bg-orange-400/30 border border-orange-400/50" : isToday ? "bg-orange-400/10 border border-orange-400/30 border-dashed" : "bg-muted/20 border border-border/20"}`,
                              children: completed && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-2 rounded-full bg-orange-400" })
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-display", children: day })
                        ]
                      },
                      dayKey
                    );
                  }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-400/80 mt-3 font-display font-medium", children: "🏆 5/7 days this week — Great work!" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Upcoming" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
                {
                  label: "Live Doubt Class",
                  sub: "Teacher · 10 min",
                  icon: "🎓",
                  accent: "border-l-primary/50"
                },
                {
                  label: "Next Mock Test",
                  sub: "In 2h 33m 40s",
                  icon: "📝",
                  accent: "border-l-accent/50"
                }
              ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-center gap-3 p-2.5 glass-sm rounded-lg border-l-2 ${item.accent}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: item.icon }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: item.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.sub })
                    ] })
                  ]
                },
                item.label
              )) })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "animate-slide-up",
        style: { animationDelay: "0.25s" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Subject Overview" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/topics",
                className: "text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-smooth",
                children: [
                  "All topics ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: subjects.map((subject, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(SubjectCard, { subject, index: i }, subject.id)) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "animate-slide-up",
        style: { animationDelay: "0.3s" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "⚡ High-Yield Topics (80/20)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Focus on these for maximum score impact" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/topics",
                className: "text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-smooth",
                children: [
                  "All topics ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: highYieldTopics.map((topic, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(HighYieldTopicCard, { topic, index: i }, topic.id)) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "animate-slide-up",
        style: { animationDelay: "0.35s" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Recent PYQs" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/practice",
                className: "text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-smooth",
                "data-ocid": "practice-more-link",
                children: [
                  "Practice more ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", children: recentPYQs.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsx(PYQCard, { q }, q.id)) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      GlassCard,
      {
        className: "p-6 gradient-hero animate-fade-in border border-primary/20 shadow-[0_0_40px_oklch(0.68_0.25_280/0.12)]",
        style: { animationDelay: "0.4s" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground", children: "Ready to practice? 🎯" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Attempt full PYQ sessions with AI trick solutions to boost your score." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/practice", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassButton, { variant: "primary", "data-ocid": "start-practice-cta", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4" }),
              "Start Practice"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/topics", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassButton, { variant: "secondary", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4" }),
              "Browse Topics"
            ] }) })
          ] })
        ] })
      }
    )
  ] }) });
}
export {
  Dashboard as default
};
