import { r as reactExports, j as jsxRuntimeExports } from "./index-C6iiAZEo.js";
import { B as Badge } from "./GlassBadge-9RB1RzOl.js";
import { G as GlassButton } from "./GlassButton-DW7bq_sp.js";
import { c as createLucideIcon, G as GlassCard, Z as Zap } from "./zap-BDUlQSAU.js";
import { a as pyqQuestions } from "./mockData-k-CkYqYS.js";
import { S as StudentLayout } from "./StudentLayout-CvPxvk-J.js";
import { A as ArrowLeft } from "./arrow-left-DErncgUW.js";
import { S as Star } from "./star-CEE6aAWu.js";
import { C as CircleCheckBig } from "./circle-check-big-CceWSKnE.js";
import { C as CircleX } from "./circle-x-xmlqA7uG.js";
import { C as ChevronRight } from "./chevron-right-t3avDfQM.js";
import { F as Funnel } from "./funnel-B6MLwhab.js";
import { L as Lightbulb } from "./lightbulb-Dm2RcoAS.js";
import { T as TriangleAlert } from "./triangle-alert-DGYnGI8_.js";
import "./x-Cd_hVXcq.js";
import "./book-open-B9Jp0giu.js";
import "./trophy-DVSJ9DR2.js";
import "./chevron-down-CQYuUCqk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2", key: "4jdomd" }],
  ["path", { d: "M16 4h2a2 2 0 0 1 2 2v4", key: "3hqy98" }],
  ["path", { d: "M21 14H11", key: "1bme5i" }],
  ["path", { d: "m15 10-4 4 4 4", key: "5dvupr" }]
];
const ClipboardCopy = createLucideIcon("clipboard-copy", __iconNode);
function FilterPill({
  active,
  onClick,
  children,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": ocid,
      className: `px-3.5 py-1.5 rounded-lg text-xs font-display font-semibold transition-smooth whitespace-nowrap ${active ? "gradient-primary text-white shadow-[0_0_12px_oklch(0.68_0.25_280/0.45)] border border-transparent" : "glass text-muted-foreground hover:text-foreground hover:border-primary/30 hover:shadow-[0_0_8px_oklch(0.68_0.25_280/0.15)]"}`,
      children
    }
  );
}
function QuestionListCard({
  q,
  index,
  onSolve
}) {
  const subjectKey = q.subject.toLowerCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    GlassCard,
    {
      className: "p-5 hover:border-primary/40 hover:shadow-[0_0_24px_oklch(0.68_0.25_280/0.15)] transition-smooth cursor-pointer group",
      onClick: onSolve,
      "data-ocid": `question-card-${q.id}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-lg glass flex items-center justify-center shrink-0 text-sm font-display font-bold text-muted-foreground group-hover:gradient-primary group-hover:text-white transition-smooth", children: index + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "subject", subject: subjectKey, children: q.subject }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "year", children: [
              "JEE ",
              q.year
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "difficulty", difficulty: q.difficulty, children: q.difficulty }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: q.topic })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground text-sm leading-relaxed line-clamp-2", children: [
            q.questionText.slice(0, 130),
            q.questionText.length > 130 ? "…" : ""
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: (e) => {
              e.stopPropagation();
              onSolve();
            },
            className: "hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-lg gradient-primary text-white text-xs font-display font-medium shadow-glow-sm hover:shadow-[0_0_18px_oklch(0.68_0.25_280/0.55)] transition-smooth shrink-0",
            "data-ocid": `solve-btn-${q.id}`,
            children: [
              "Solve",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" })
            ]
          }
        )
      ] })
    }
  );
}
function OptionCard({
  optKey,
  value,
  selected,
  correctAnswer,
  onSelect
}) {
  const isCorrect = optKey === correctAnswer;
  const isSelected = optKey === selected;
  const isAnswered = !!selected;
  let containerCls = "relative p-4 rounded-xl border text-left transition-smooth flex items-start gap-3 w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ";
  if (!isAnswered) {
    containerCls += "glass cursor-pointer hover:border-primary/50 hover:bg-primary/5 hover:shadow-[0_0_14px_oklch(0.68_0.25_280/0.2)]";
  } else if (isCorrect) {
    containerCls += "bg-green-500/15 border-green-500/50 shadow-[0_0_18px_oklch(0.7_0.22_145/0.25)]";
  } else if (isSelected) {
    containerCls += "bg-red-500/15 border-red-500/50 shadow-[0_0_14px_oklch(0.65_0.22_25/0.2)]";
  } else {
    containerCls += "glass opacity-40";
  }
  const badgeCls = isCorrect && isAnswered ? "border-green-400 bg-green-400/20 text-green-300" : isSelected && !isCorrect ? "border-red-400 bg-red-400/20 text-red-300" : "border-border/40 bg-muted/10 text-muted-foreground";
  const textCls = isCorrect && isAnswered ? "text-green-200 font-medium" : isSelected && !isCorrect ? "text-red-200" : "text-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: containerCls,
      onClick: () => onSelect(optKey),
      disabled: isAnswered,
      "data-ocid": `option-${optKey.toLowerCase()}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `h-6 w-6 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 transition-smooth ${badgeCls}`,
            children: optKey
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm flex-1 min-w-0 leading-relaxed ${textCls}`, children: value }),
        isCorrect && isAnswered && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 text-green-400 absolute right-3 top-3.5 shrink-0" }),
        isSelected && !isCorrect && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4 text-red-400 absolute right-3 top-3.5 shrink-0" })
      ]
    }
  );
}
function TrickSolutionCard({
  solution,
  isOpen,
  onToggle
}) {
  const [copied, setCopied] = reactExports.useState(false);
  const handleCopy = (e) => {
    e.stopPropagation();
    const text = [
      `AI TRICK SOLUTION — ${solution.heading}`,
      `
CONCEPT
${solution.concept}`,
      `
STEP-BY-STEP
${solution.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
      `
KEY INSIGHT
${solution.keyInsight}`,
      `
COMMON MISTAKE
${solution.commonMistakes}`
    ].join("\n");
    void navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "overflow-hidden animate-slide-up border-primary/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: onToggle,
        className: "w-full flex items-center gap-3 p-5 hover:bg-primary/5 transition-smooth",
        "data-ocid": "trick-solution-toggle",
        "aria-expanded": isOpen,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shrink-0 shadow-[0_0_16px_oklch(0.68_0.25_280/0.4)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbulb, { className: "h-5 w-5 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: "AI Trick Solution" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: solution.heading })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChevronRight,
            {
              className: `h-4 w-4 text-muted-foreground ml-auto transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`
            }
          )
        ]
      }
    ),
    isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "animate-slide-down border-t border-border/20",
        "data-ocid": "trick-solution-content",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg gradient-text leading-snug", children: solution.heading }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold text-muted-foreground uppercase tracking-[0.12em] mb-1.5", children: "Concept" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/90 leading-relaxed", children: solution.concept })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border/20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold text-muted-foreground uppercase tracking-[0.12em] mb-3", children: "Step-by-Step" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-3", children: solution.steps.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "h-6 w-6 rounded-full gradient-primary flex items-center justify-center text-[11px] font-display font-bold text-white shrink-0 mt-0.5 shadow-[0_0_8px_oklch(0.68_0.25_280/0.35)]",
                  "aria-hidden": "true",
                  children: i + 1
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/90 leading-relaxed flex-1", children: step })
            ] }, step)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-amber-400/35 bg-amber-400/8 p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-6 rounded-lg bg-amber-400/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5 text-amber-400" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold text-amber-400 uppercase tracking-[0.12em]", children: "Key Insight" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-amber-100 leading-relaxed", children: solution.keyInsight })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-orange-500/30 bg-orange-500/8 p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-6 rounded-lg bg-orange-500/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3.5 w-3.5 text-orange-400" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold text-orange-400 uppercase tracking-[0.12em]", children: "Common Mistake" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-orange-200/90 leading-relaxed", children: solution.commonMistakes })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleCopy,
              "data-ocid": "copy-solution-btn",
              className: `flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-display font-medium transition-smooth ${copied ? "bg-green-500/20 text-green-300 border border-green-500/30" : "glass text-muted-foreground hover:text-foreground hover:border-primary/30"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCopy, { className: "h-3.5 w-3.5" }),
                copied ? "Copied!" : "Copy Solution"
              ]
            }
          ) })
        ] })
      }
    )
  ] });
}
function Practice() {
  const [subjectFilter, setSubjectFilter] = reactExports.useState("All");
  const [yearFilter, setYearFilter] = reactExports.useState("All");
  const [difficultyFilter, setDifficultyFilter] = reactExports.useState("All");
  const [activeQuestion, setActiveQuestion] = reactExports.useState(
    null
  );
  const [selected, setSelected] = reactExports.useState(null);
  const [showSolution, setShowSolution] = reactExports.useState(false);
  const [answered, setAnswered] = reactExports.useState(0);
  const [correct, setCorrect] = reactExports.useState(0);
  const filtered = pyqQuestions.filter((q) => {
    const subOk = subjectFilter === "All" || q.subject === subjectFilter;
    const yearOk = yearFilter === "All" || q.year === Number.parseInt(yearFilter);
    const diffOk = difficultyFilter === "All" || q.difficulty === difficultyFilter;
    return subOk && yearOk && diffOk;
  });
  const openQuestion = (q) => {
    setActiveQuestion(q);
    setSelected(null);
    setShowSolution(false);
  };
  const closeQuestion = () => {
    setActiveQuestion(null);
    setSelected(null);
    setShowSolution(false);
  };
  const handleSelect = (key) => {
    if (selected || !activeQuestion) return;
    setSelected(key);
    setAnswered((p) => p + 1);
    if (key === activeQuestion.correctAnswer) setCorrect((p) => p + 1);
  };
  const resetFilters = () => {
    setSubjectFilter("All");
    setYearFilter("All");
    setDifficultyFilter("All");
  };
  if (activeQuestion) {
    const q = activeQuestion;
    const subjectKey = q.subject.toLowerCase();
    const isCorrectAnswer = selected === q.correctAnswer;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(StudentLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: closeQuestion,
            className: "flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth group",
            "data-ocid": "back-to-list",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 group-hover:-translate-x-0.5 transition-transform" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display", children: "Back to questions" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 glass px-3 py-1.5 rounded-lg", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3.5 w-3.5 text-amber-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-foreground", children: correct }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display text-muted-foreground", children: answered }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hidden sm:inline", children: "correct" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 animate-fade-in", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { variant: "lg", className: "p-6 shadow-glass-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 flex-wrap mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "subject", subject: subjectKey, children: q.subject }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "year", children: [
              "JEE ",
              q.year
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "difficulty", difficulty: q.difficulty, children: q.difficulty }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs text-muted-foreground font-display", children: q.topic })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-base leading-relaxed mb-6", children: q.questionText }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: Object.entries(q.options).map(
            ([key, value]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              OptionCard,
              {
                optKey: key,
                value,
                selected,
                correctAnswer: q.correctAnswer,
                onSelect: handleSelect
              },
              key
            )
          ) }),
          selected && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `mt-5 p-4 rounded-xl text-sm font-display font-semibold flex items-start gap-3 animate-slide-up ${isCorrectAnswer ? "bg-green-500/12 text-green-200 border border-green-500/30 shadow-[0_0_20px_oklch(0.7_0.22_145/0.15)]" : "bg-red-500/12 text-red-200 border border-red-500/30 shadow-[0_0_16px_oklch(0.65_0.22_25/0.15)]"}`,
              "data-ocid": "answer-feedback",
              children: [
                isCorrectAnswer ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-5 w-5 text-green-400 shrink-0 mt-0.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-5 w-5 text-red-400 shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: isCorrectAnswer ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Correct! Well done. 🎉" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Incorrect." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-xs text-red-300/80 mt-0.5 font-normal", children: [
                    "The correct answer was (",
                    q.correctAnswer,
                    ")",
                    " ",
                    q.options[q.correctAnswer]
                  ] })
                ] }) })
              ]
            }
          )
        ] }),
        selected && /* @__PURE__ */ jsxRuntimeExports.jsx(
          TrickSolutionCard,
          {
            solution: q.trickSolution,
            isOpen: showSolution,
            onToggle: () => setShowSolution(!showSolution)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GlassButton,
            {
              variant: "secondary",
              onClick: closeQuestion,
              "data-ocid": "back-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                "Back to List"
              ]
            }
          ),
          selected && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GlassButton,
            {
              variant: "primary",
              onClick: () => {
                const idx = filtered.findIndex((x) => x.id === q.id);
                const next = filtered[idx + 1];
                if (next) openQuestion(next);
                else closeQuestion();
              },
              "data-ocid": "next-question-btn",
              children: [
                "Next Question",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
              ]
            }
          )
        ] })
      ] })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StudentLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-6 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Previous Year Questions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Practice JEE Main 2024 PYQs with AI trick solutions" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 glass px-3 py-2 rounded-lg shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 text-amber-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-display", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: correct }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            "/",
            answered
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hidden sm:inline", children: "correct" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-4 mb-6", "data-ocid": "filter-bar", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-3.5 w-3.5 text-muted-foreground shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display text-muted-foreground uppercase tracking-wider", children: "Filters" }),
        (subjectFilter !== "All" || yearFilter !== "All" || difficultyFilter !== "All") && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: resetFilters,
            className: "ml-auto text-xs text-primary hover:text-primary/80 transition-colors font-display",
            "data-ocid": "reset-filters",
            children: "Reset all"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground w-16 shrink-0 font-display", children: "Subject" }),
          [
            "All",
            "Physics",
            "Chemistry",
            "Mathematics"
          ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            FilterPill,
            {
              active: subjectFilter === s,
              onClick: () => setSubjectFilter(s),
              ocid: `filter-subject-${s.toLowerCase()}`,
              children: s
            },
            s
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground w-16 shrink-0 font-display", children: "Year" }),
          ["All", "2024", "2023", "2022", "2021", "2020"].map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            FilterPill,
            {
              active: yearFilter === y,
              onClick: () => setYearFilter(y),
              ocid: `filter-year-${y.toLowerCase()}`,
              children: y
            },
            y
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground w-16 shrink-0 font-display", children: "Difficulty" }),
          ["All", "Easy", "Medium", "Hard"].map(
            (d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              FilterPill,
              {
                active: difficultyFilter === d,
                onClick: () => setDifficultyFilter(d),
                ocid: `filter-diff-${d.toLowerCase()}`,
                children: d
              },
              d
            )
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-display", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: filtered.length }),
      " ",
      "question",
      filtered.length !== 1 ? "s" : "",
      " found"
    ] }) }),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-12 text-center", "data-ocid": "empty-state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: "🔍" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: "No questions found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-5", children: "Try a different filter combination to find questions." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(GlassButton, { variant: "secondary", onClick: resetFilters, children: "Reset Filters" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 animate-fade-in", "data-ocid": "question-list", children: filtered.map((q, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      QuestionListCard,
      {
        q,
        index: i,
        onSolve: () => openQuestion(q)
      },
      q.id
    )) })
  ] }) });
}
export {
  Practice as default
};
