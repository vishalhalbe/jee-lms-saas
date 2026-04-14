import { j as jsxRuntimeExports, L as Link } from "./index-C6iiAZEo.js";
import { B as Badge } from "./GlassBadge-9RB1RzOl.js";
import { G as GlassButton } from "./GlassButton-DW7bq_sp.js";
import { c as createLucideIcon, Z as Zap, G as GlassCard } from "./zap-BDUlQSAU.js";
import { P as ProgressBar } from "./ProgressBar-2qR6GusF.js";
import { s as subjects, p as pricingPlans } from "./mockData-k-CkYqYS.js";
import { C as ChevronRight } from "./chevron-right-t3avDfQM.js";
import { S as Star } from "./star-CEE6aAWu.js";
import { A as ArrowRight } from "./arrow-right-BbFK0Mfp.js";
import { B as BookOpen } from "./book-open-B9Jp0giu.js";
import { T as Trophy } from "./trophy-DVSJ9DR2.js";
import { F as Flame } from "./flame-DX8rizOA.js";
import { B as Brain } from "./brain-CAucqhY_.js";
import { T as TrendingUp } from "./trending-up-_NORAKBU.js";
import { S as Shield } from "./shield-DdjGsxD3.js";
import { C as CircleCheckBig } from "./circle-check-big-CceWSKnE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
const features = [
  {
    icon: Brain,
    title: "AI Trick Solutions",
    description: "Instant shortcut methods and mnemonics for every JEE question — powered by analysis of top ranker strategies across 20 years.",
    color: "text-primary",
    bg: "bg-primary/10",
    glow: "shadow-[0_0_20px_oklch(0.68_0.25_280/0.2)] group-hover:shadow-[0_0_30px_oklch(0.68_0.25_280/0.35)]"
  },
  {
    icon: Sparkles,
    title: "80/20 High-Yield Topics",
    description: "Our AI identifies the 20% of topics that appear in 80% of JEE papers. Stop studying everything — focus on what counts.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    glow: "shadow-[0_0_20px_oklch(0.75_0.2_80/0.2)] group-hover:shadow-[0_0_28px_oklch(0.75_0.2_80/0.3)]"
  },
  {
    icon: BookOpen,
    title: "20-Year PYQ Archive",
    description: "2,000+ previous year questions from 2004–2024. Filter by subject, topic, year, and difficulty for hyper-targeted practice.",
    color: "text-accent",
    bg: "bg-accent/10",
    glow: "shadow-[0_0_20px_oklch(0.72_0.2_180/0.2)] group-hover:shadow-[0_0_28px_oklch(0.72_0.2_180/0.3)]"
  },
  {
    icon: TrendingUp,
    title: "Smart Progress Tracking",
    description: "Visual subject-wise progress with detailed analytics showing your mastery level, weak zones, and study velocity.",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    glow: "group-hover:shadow-[0_0_24px_oklch(0.65_0.22_290/0.25)]"
  },
  {
    icon: Trophy,
    title: "Live Leaderboard",
    description: "Compete with thousands of JEE aspirants nationwide. Real-time rank tracking that drives consistent motivation.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    glow: "group-hover:shadow-[0_0_24px_oklch(0.75_0.2_80/0.25)]"
  },
  {
    icon: Shield,
    title: "Mock Test Engine",
    description: "Full-length JEE mock tests with auto-analysis, time tracking, and personalized weak area diagnosis.",
    color: "text-green-400",
    bg: "bg-green-400/10",
    glow: "group-hover:shadow-[0_0_24px_oklch(0.7_0.22_145/0.25)]"
  }
];
const stats = [
  { value: "2,000+", label: "PYQ Questions", icon: BookOpen },
  { value: "50,000+", label: "Active Students", icon: Trophy },
  { value: "20 Years", label: "Question Archive", icon: Flame },
  { value: "98%", label: "Accuracy Rate", icon: Star }
];
const testimonials = [
  {
    name: "Priya Patel",
    rank: "AIR 47",
    avatar: "PP",
    color: "from-violet-500 to-purple-600",
    text: "The AI trick solutions saved me hours every week. I cracked mechanics in just 3 days with the 80/20 focus."
  },
  {
    name: "Rahul Singh",
    rank: "AIR 132",
    avatar: "RS",
    color: "from-cyan-500 to-teal-600",
    text: "PYQ archive is insane — 20 years of questions with trick solutions. My mock test scores jumped 40 marks in a month."
  },
  {
    name: "Kavya Reddy",
    rank: "AIR 89",
    avatar: "KR",
    color: "from-indigo-500 to-blue-600",
    text: "The leaderboard kept me hooked. Competing with top students daily pushed me to study 3 extra hours every day."
  }
];
function Landing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "header",
      {
        className: "fixed top-0 left-0 right-0 z-40 glass-nav",
        "data-ocid": "nav",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg gradient-primary flex items-center justify-center shadow-[0_0_12px_oklch(0.68_0.25_280/0.4)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg gradient-text", children: "JEE Prep" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden md:flex items-center gap-6", children: ["Features", "Pricing"].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                var _a;
                return (_a = document.getElementById(item.toLowerCase())) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
              },
              className: "text-sm font-display text-muted-foreground hover:text-foreground transition-colors hover:text-glow",
              children: item
            },
            item
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/login",
                className: "text-sm font-display text-muted-foreground hover:text-foreground transition-colors hidden sm:block",
                "data-ocid": "nav-login",
                children: "Sign In"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/signup", "data-ocid": "nav-signup", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassButton, { variant: "primary", size: "sm", children: [
              "Start Free",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
            ] }) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-16 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-[100px] animate-pulse-glow pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-20 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px] animate-float pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-violet-600/5 blur-3xl pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-5xl mx-auto text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-sm text-muted-foreground mb-8 animate-fade-in", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "India's #1 AI-powered JEE preparation platform" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3.5 w-3.5 text-amber-400 ml-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight mb-6 animate-slide-up", children: [
          "Crack JEE with",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text text-glow", children: "AI-Powered" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Precision" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in leading-relaxed", children: "Master 80/20 high-yield topics with AI trick solutions, 20-year PYQ archive, and smart progress tracking built for top rankers." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/signup", "data-ocid": "hero-cta-signup", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GlassButton,
            {
              variant: "primary",
              size: "lg",
              className: "w-full sm:w-auto min-w-[180px] shadow-[0_0_28px_oklch(0.68_0.25_280/0.4)] hover:shadow-[0_0_40px_oklch(0.68_0.25_280/0.6)]",
              children: [
                "Start for Free",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-5 w-5" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", "data-ocid": "hero-cta-login", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            GlassButton,
            {
              variant: "secondary",
              size: "lg",
              className: "w-full sm:w-auto min-w-[180px]",
              children: "Sign In"
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          GlassCard,
          {
            variant: "elevated",
            className: "max-w-sm mx-auto p-6 animate-slide-up text-left shadow-[0_8px_60px_oklch(0.68_0.25_280/0.18)] gradient-border",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: "Your JEE Journey" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "streak", children: "🔥 14 Day Streak" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3.5", children: subjects.map((sub) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm mb-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: sub.icon }),
                    " ",
                    sub.name
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs font-display font-semibold", children: [
                    sub.completion,
                    "%"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { value: sub.completion })
              ] }, sub.id)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-border/20", children: [
                { label: "Modules Done", value: "125/200" },
                { label: "Mock Tests", value: "15" },
                { label: "Streak 🔥", value: "14 Days" }
              ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-display font-bold gradient-text-cyan", children: stat.value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground leading-tight mt-0.5", children: stat.label })
              ] }, stat.label)) })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-14 px-4 border-y border-border/10 bg-card/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8", children: stats.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl md:text-4xl font-display font-bold gradient-text mb-1 group-hover:text-glow transition-smooth", children: stat.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: stat.label })
    ] }, stat.label)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "features", className: "py-24 px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "high-yield", className: "mb-4", children: "✦ Platform Features" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-3xl md:text-5xl mb-4", children: [
          "Everything you need to",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "crack JEE" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto text-lg", children: "A complete ecosystem built by toppers, for future toppers." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5", children: features.map((feature, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        GlassCard,
        {
          hover: true,
          className: `p-6 group transition-smooth hover:-translate-y-1 ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `h-11 w-11 rounded-xl ${feature.bg} flex items-center justify-center mb-4 ${feature.color} ${feature.glow} transition-smooth`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(feature.icon, { className: "h-5 w-5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2 text-base", children: feature.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: feature.description })
          ]
        },
        feature.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 sm:px-6 border-t border-border/10 bg-card/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-2xl md:text-3xl mb-3", children: [
          "Trusted by ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "top rankers" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "What JEE toppers say about their preparation journey." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: testimonials.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        GlassCard,
        {
          className: "p-6 hover:border-primary/25 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `h-10 w-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-sm font-display font-bold text-white shadow-[0_0_12px_oklch(0.65_0.25_280/0.3)] shrink-0`,
                  children: t.avatar
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: t.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "pro", className: "mt-0.5", children: t.rank })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto flex gap-0.5", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Star,
                {
                  className: "h-3.5 w-3.5 text-amber-400 fill-amber-400"
                },
                n
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed italic", children: [
              '"',
              t.text,
              '"'
            ] })
          ]
        },
        t.name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "pricing",
        className: "py-24 px-4 sm:px-6 border-t border-border/10",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "pro", className: "mb-4", children: "💎 Pricing Plans" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-3xl md:text-5xl mb-4", children: [
              "Simple, transparent ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "pricing" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg", children: "Start free. Upgrade when you're ready to go all-in." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 items-start", children: pricingPlans.map((plan) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GlassCard,
            {
              variant: plan.highlighted ? "elevated" : "default",
              className: `p-8 relative transition-smooth ${plan.highlighted ? "gradient-border shadow-[0_0_60px_oklch(0.68_0.25_280/0.25),0_0_120px_oklch(0.68_0.25_280/0.1)] border-primary/40 hover:shadow-[0_0_80px_oklch(0.68_0.25_280/0.35)]" : "hover:border-border/40"}`,
              children: [
                plan.highlighted && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-4 left-0 right-0 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-primary text-white text-xs font-display font-bold px-5 py-1.5 rounded-full shadow-[0_0_18px_oklch(0.68_0.25_280/0.55)]", children: "✦ Most Popular" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-7", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-muted-foreground text-sm mb-2 uppercase tracking-wide", children: plan.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1.5 mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `font-display font-bold text-5xl ${plan.highlighted ? "gradient-text" : "text-foreground"}`,
                        children: plan.price
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-sm", children: [
                      "/",
                      plan.period
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: plan.description })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 mb-8", children: [
                  plan.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex items-start gap-2.5 text-sm text-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          CircleCheckBig,
                          {
                            className: `h-4 w-4 shrink-0 mt-0.5 ${plan.highlighted ? "text-primary" : "text-accent"}`
                          }
                        ),
                        f
                      ]
                    },
                    f
                  )),
                  plan.limitations.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex items-start gap-2.5 text-sm text-muted-foreground/40 line-through",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 shrink-0 mt-0.5 inline-block text-center text-xs", children: "✕" }),
                        l
                      ]
                    },
                    l
                  ))
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: plan.highlighted ? "/subscription" : "/signup",
                    "data-ocid": `pricing-cta-${plan.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      GlassButton,
                      {
                        variant: plan.highlighted ? "primary" : "secondary",
                        size: "lg",
                        className: `w-full ${plan.highlighted ? "shadow-[0_0_20px_oklch(0.68_0.25_280/0.35)] hover:shadow-[0_0_30px_oklch(0.68_0.25_280/0.5)]" : ""}`,
                        children: [
                          plan.cta,
                          plan.highlighted && /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                        ]
                      }
                    )
                  }
                )
              ]
            },
            plan.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 px-4 border-t border-border/10 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 gradient-hero opacity-60 pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-primary/10 blur-3xl pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-2xl mx-auto text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-3xl md:text-5xl mb-4", children: [
          "Ready to start your",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "JEE journey?" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 text-lg", children: "Join 50,000+ students already preparing smarter with JEE Prep. No credit card required." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/signup", "data-ocid": "final-cta-signup", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GlassButton,
            {
              variant: "primary",
              size: "lg",
              className: "min-w-[200px] shadow-[0_0_24px_oklch(0.68_0.25_280/0.35)] hover:shadow-[0_0_36px_oklch(0.68_0.25_280/0.5)]",
              children: [
                "Create Free Account",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-5 w-5" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", "data-ocid": "final-cta-demo", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GlassButton, { variant: "ghost", size: "lg", children: "Explore Demo →" }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "glass-nav border-t border-border/10 py-8 px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-lg gradient-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold gradient-text", children: "JEE Prep" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "hover:text-foreground transition-colors",
            children: "Privacy"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "hover:text-foreground transition-colors",
            children: "Terms"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/admin",
            className: "hover:text-foreground transition-colors",
            children: "Admin"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        ". Built with love using",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "text-primary hover:text-primary/80 transition-colors",
            children: "caffeine.ai"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  Landing as default
};
