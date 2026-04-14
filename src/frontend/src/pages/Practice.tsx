import { Badge } from "@/components/ui/GlassBadge";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { pyqQuestions } from "@/data/mockData";
import type { PYQQuestion, TrickSolution } from "@/data/mockData";
import { StudentLayout } from "@/layouts/StudentLayout";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  ChevronRight,
  ClipboardCopy,
  Filter,
  Lightbulb,
  Star,
  XCircle,
  Zap,
} from "lucide-react";
import { useState } from "react";

type DifficultyFilter = "All" | "Easy" | "Medium" | "Hard";
type SubjectFilter = "All" | "Physics" | "Chemistry" | "Mathematics";
type YearFilter = "All" | "2024" | "2023" | "2022" | "2021" | "2020";

// ─── Filter pill ────────────────────────────────────────────────────────────
function FilterPill({
  active,
  onClick,
  children,
  ocid,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  ocid: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      className={`px-3.5 py-1.5 rounded-lg text-xs font-display font-semibold transition-smooth whitespace-nowrap ${
        active
          ? "gradient-primary text-white shadow-[0_0_12px_oklch(0.68_0.25_280/0.45)] border border-transparent"
          : "glass text-muted-foreground hover:text-foreground hover:border-primary/30 hover:shadow-[0_0_8px_oklch(0.68_0.25_280/0.15)]"
      }`}
    >
      {children}
    </button>
  );
}

// ─── Question list card ──────────────────────────────────────────────────────
function QuestionListCard({
  q,
  index,
  onSolve,
}: {
  q: PYQQuestion;
  index: number;
  onSolve: () => void;
}) {
  const subjectKey = q.subject.toLowerCase() as
    | "physics"
    | "chemistry"
    | "mathematics";

  return (
    <GlassCard
      className="p-5 hover:border-primary/40 hover:shadow-[0_0_24px_oklch(0.68_0.25_280/0.15)] transition-smooth cursor-pointer group"
      onClick={onSolve}
      data-ocid={`question-card-${q.id}`}
    >
      <div className="flex items-start gap-4">
        {/* Index badge */}
        <div className="h-9 w-9 rounded-lg glass flex items-center justify-center shrink-0 text-sm font-display font-bold text-muted-foreground group-hover:gradient-primary group-hover:text-white transition-smooth">
          {index + 1}
        </div>

        <div className="flex-1 min-w-0">
          {/* Badges row */}
          <div className="flex items-center gap-2 flex-wrap mb-2.5">
            <Badge variant="subject" subject={subjectKey}>
              {q.subject}
            </Badge>
            <Badge variant="year">JEE {q.year}</Badge>
            <Badge variant="difficulty" difficulty={q.difficulty}>
              {q.difficulty}
            </Badge>
            <span className="text-xs text-muted-foreground ml-1">
              {q.topic}
            </span>
          </div>

          {/* Question preview */}
          <p className="text-foreground text-sm leading-relaxed line-clamp-2">
            {q.questionText.slice(0, 130)}
            {q.questionText.length > 130 ? "…" : ""}
          </p>
        </div>

        {/* Solve CTA */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSolve();
          }}
          className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-lg gradient-primary text-white text-xs font-display font-medium shadow-glow-sm hover:shadow-[0_0_18px_oklch(0.68_0.25_280/0.55)] transition-smooth shrink-0"
          data-ocid={`solve-btn-${q.id}`}
        >
          Solve
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </GlassCard>
  );
}

// ─── Option card ─────────────────────────────────────────────────────────────
function OptionCard({
  optKey,
  value,
  selected,
  correctAnswer,
  onSelect,
}: {
  optKey: string;
  value: string;
  selected: string | null;
  correctAnswer: string;
  onSelect: (k: string) => void;
}) {
  const isCorrect = optKey === correctAnswer;
  const isSelected = optKey === selected;
  const isAnswered = !!selected;

  let containerCls =
    "relative p-4 rounded-xl border text-left transition-smooth flex items-start gap-3 w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ";

  if (!isAnswered) {
    containerCls +=
      "glass cursor-pointer hover:border-primary/50 hover:bg-primary/5 hover:shadow-[0_0_14px_oklch(0.68_0.25_280/0.2)]";
  } else if (isCorrect) {
    containerCls +=
      "bg-green-500/15 border-green-500/50 shadow-[0_0_18px_oklch(0.7_0.22_145/0.25)]";
  } else if (isSelected) {
    containerCls +=
      "bg-red-500/15 border-red-500/50 shadow-[0_0_14px_oklch(0.65_0.22_25/0.2)]";
  } else {
    containerCls += "glass opacity-40";
  }

  const badgeCls =
    isCorrect && isAnswered
      ? "border-green-400 bg-green-400/20 text-green-300"
      : isSelected && !isCorrect
        ? "border-red-400 bg-red-400/20 text-red-300"
        : "border-border/40 bg-muted/10 text-muted-foreground";

  const textCls =
    isCorrect && isAnswered
      ? "text-green-200 font-medium"
      : isSelected && !isCorrect
        ? "text-red-200"
        : "text-foreground";

  return (
    <button
      type="button"
      className={containerCls}
      onClick={() => onSelect(optKey)}
      disabled={isAnswered}
      data-ocid={`option-${optKey.toLowerCase()}`}
    >
      <span
        className={`h-6 w-6 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 transition-smooth ${badgeCls}`}
      >
        {optKey}
      </span>
      <span className={`text-sm flex-1 min-w-0 leading-relaxed ${textCls}`}>
        {value}
      </span>
      {isCorrect && isAnswered && (
        <CheckCircle className="h-4 w-4 text-green-400 absolute right-3 top-3.5 shrink-0" />
      )}
      {isSelected && !isCorrect && (
        <XCircle className="h-4 w-4 text-red-400 absolute right-3 top-3.5 shrink-0" />
      )}
    </button>
  );
}

// ─── AI Trick Solution Card ──────────────────────────────────────────────────
function TrickSolutionCard({
  solution,
  isOpen,
  onToggle,
}: {
  solution: TrickSolution;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = [
      `AI TRICK SOLUTION — ${solution.heading}`,
      `\nCONCEPT\n${solution.concept}`,
      `\nSTEP-BY-STEP\n${solution.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
      `\nKEY INSIGHT\n${solution.keyInsight}`,
      `\nCOMMON MISTAKE\n${solution.commonMistakes}`,
    ].join("\n");
    void navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <GlassCard className="overflow-hidden animate-slide-up border-primary/20">
      {/* Toggle header */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-5 hover:bg-primary/5 transition-smooth"
        data-ocid="trick-solution-toggle"
        aria-expanded={isOpen}
      >
        <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shrink-0 shadow-[0_0_16px_oklch(0.68_0.25_280/0.4)]">
          <Lightbulb className="h-5 w-5 text-white" />
        </div>
        <div className="text-left flex-1 min-w-0">
          <p className="font-display font-bold text-sm text-foreground">
            AI Trick Solution
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {solution.heading}
          </p>
        </div>
        <ChevronRight
          className={`h-4 w-4 text-muted-foreground ml-auto transition-transform duration-300 ${
            isOpen ? "rotate-90" : ""
          }`}
        />
      </button>

      {/* Expanded content */}
      {isOpen && (
        <div
          className="animate-slide-down border-t border-border/20"
          data-ocid="trick-solution-content"
        >
          <div className="p-5 space-y-5">
            {/* Heading */}
            <h3 className="font-display font-bold text-lg gradient-text leading-snug">
              {solution.heading}
            </h3>

            {/* Concept */}
            <div>
              <p className="text-[10px] font-display font-bold text-muted-foreground uppercase tracking-[0.12em] mb-1.5">
                Concept
              </p>
              <p className="text-sm text-foreground/90 leading-relaxed">
                {solution.concept}
              </p>
            </div>

            {/* Divider */}
            <div className="border-t border-border/20" />

            {/* Steps */}
            <div>
              <p className="text-[10px] font-display font-bold text-muted-foreground uppercase tracking-[0.12em] mb-3">
                Step-by-Step
              </p>
              <ol className="space-y-3">
                {solution.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span
                      className="h-6 w-6 rounded-full gradient-primary flex items-center justify-center text-[11px] font-display font-bold text-white shrink-0 mt-0.5 shadow-[0_0_8px_oklch(0.68_0.25_280/0.35)]"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <span className="text-sm text-foreground/90 leading-relaxed flex-1">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Key Insight */}
            <div className="rounded-xl border border-amber-400/35 bg-amber-400/8 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-6 w-6 rounded-lg bg-amber-400/20 flex items-center justify-center shrink-0">
                  <Zap className="h-3.5 w-3.5 text-amber-400" />
                </div>
                <p className="text-[10px] font-display font-bold text-amber-400 uppercase tracking-[0.12em]">
                  Key Insight
                </p>
              </div>
              <p className="text-sm font-semibold text-amber-100 leading-relaxed">
                {solution.keyInsight}
              </p>
            </div>

            {/* Common Mistakes */}
            <div className="rounded-xl border border-orange-500/30 bg-orange-500/8 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-6 w-6 rounded-lg bg-orange-500/20 flex items-center justify-center shrink-0">
                  <AlertTriangle className="h-3.5 w-3.5 text-orange-400" />
                </div>
                <p className="text-[10px] font-display font-bold text-orange-400 uppercase tracking-[0.12em]">
                  Common Mistake
                </p>
              </div>
              <p className="text-sm text-orange-200/90 leading-relaxed">
                {solution.commonMistakes}
              </p>
            </div>

            {/* Copy button */}
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleCopy}
                data-ocid="copy-solution-btn"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-display font-medium transition-smooth ${
                  copied
                    ? "bg-green-500/20 text-green-300 border border-green-500/30"
                    : "glass text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}
              >
                <ClipboardCopy className="h-3.5 w-3.5" />
                {copied ? "Copied!" : "Copy Solution"}
              </button>
            </div>
          </div>
        </div>
      )}
    </GlassCard>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function Practice() {
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>("All");
  const [yearFilter, setYearFilter] = useState<YearFilter>("All");
  const [difficultyFilter, setDifficultyFilter] =
    useState<DifficultyFilter>("All");

  const [activeQuestion, setActiveQuestion] = useState<PYQQuestion | null>(
    null,
  );
  const [selected, setSelected] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState(false);

  const [answered, setAnswered] = useState(0);
  const [correct, setCorrect] = useState(0);

  const filtered = pyqQuestions.filter((q) => {
    const subOk = subjectFilter === "All" || q.subject === subjectFilter;
    const yearOk =
      yearFilter === "All" || q.year === Number.parseInt(yearFilter);
    const diffOk =
      difficultyFilter === "All" || q.difficulty === difficultyFilter;
    return subOk && yearOk && diffOk;
  });

  const openQuestion = (q: PYQQuestion) => {
    setActiveQuestion(q);
    setSelected(null);
    setShowSolution(false);
  };

  const closeQuestion = () => {
    setActiveQuestion(null);
    setSelected(null);
    setShowSolution(false);
  };

  const handleSelect = (key: string) => {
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

  // ── DETAIL VIEW ─────────────────────────────────────────────────────────────
  if (activeQuestion) {
    const q = activeQuestion;
    const subjectKey = q.subject.toLowerCase() as
      | "physics"
      | "chemistry"
      | "mathematics";
    const isCorrectAnswer = selected === q.correctAnswer;

    return (
      <StudentLayout>
        <div className="max-w-3xl mx-auto px-4 py-8">
          {/* Detail header */}
          <div className="flex items-center justify-between mb-6">
            <button
              type="button"
              onClick={closeQuestion}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth group"
              data-ocid="back-to-list"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
              <span className="text-sm font-display">Back to questions</span>
            </button>

            {/* Score counter */}
            <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-lg">
              <Star className="h-3.5 w-3.5 text-amber-400" />
              <span className="text-sm font-display font-semibold text-foreground">
                {correct}
              </span>
              <span className="text-muted-foreground text-xs">/</span>
              <span className="text-sm font-display text-muted-foreground">
                {answered}
              </span>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                correct
              </span>
            </div>
          </div>

          <div className="space-y-5 animate-fade-in">
            {/* Question card */}
            <GlassCard variant="lg" className="p-6 shadow-glass-elevated">
              {/* Badges */}
              <div className="flex items-center gap-2.5 flex-wrap mb-5">
                <Badge variant="subject" subject={subjectKey}>
                  {q.subject}
                </Badge>
                <Badge variant="year">JEE {q.year}</Badge>
                <Badge variant="difficulty" difficulty={q.difficulty}>
                  {q.difficulty}
                </Badge>
                <span className="ml-auto text-xs text-muted-foreground font-display">
                  {q.topic}
                </span>
              </div>

              {/* Question text */}
              <p className="text-foreground text-base leading-relaxed mb-6">
                {q.questionText}
              </p>

              {/* Options grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(Object.entries(q.options) as [string, string][]).map(
                  ([key, value]) => (
                    <OptionCard
                      key={key}
                      optKey={key}
                      value={value}
                      selected={selected}
                      correctAnswer={q.correctAnswer}
                      onSelect={handleSelect}
                    />
                  ),
                )}
              </div>

              {/* Feedback banner */}
              {selected && (
                <div
                  className={`mt-5 p-4 rounded-xl text-sm font-display font-semibold flex items-start gap-3 animate-slide-up ${
                    isCorrectAnswer
                      ? "bg-green-500/12 text-green-200 border border-green-500/30 shadow-[0_0_20px_oklch(0.7_0.22_145/0.15)]"
                      : "bg-red-500/12 text-red-200 border border-red-500/30 shadow-[0_0_16px_oklch(0.65_0.22_25/0.15)]"
                  }`}
                  data-ocid="answer-feedback"
                >
                  {isCorrectAnswer ? (
                    <CheckCircle className="h-5 w-5 text-green-400 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    {isCorrectAnswer ? (
                      <span>Correct! Well done. 🎉</span>
                    ) : (
                      <>
                        <span>Incorrect.</span>
                        <span className="block text-xs text-red-300/80 mt-0.5 font-normal">
                          The correct answer was ({q.correctAnswer}){" "}
                          {q.options[q.correctAnswer as keyof typeof q.options]}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}
            </GlassCard>

            {/* AI Trick Solution */}
            {selected && (
              <TrickSolutionCard
                solution={q.trickSolution}
                isOpen={showSolution}
                onToggle={() => setShowSolution(!showSolution)}
              />
            )}

            {/* Action row */}
            <div className="flex justify-between items-center pt-1">
              <GlassButton
                variant="secondary"
                onClick={closeQuestion}
                data-ocid="back-btn"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to List
              </GlassButton>

              {selected && (
                <GlassButton
                  variant="primary"
                  onClick={() => {
                    const idx = filtered.findIndex((x) => x.id === q.id);
                    const next = filtered[idx + 1];
                    if (next) openQuestion(next);
                    else closeQuestion();
                  }}
                  data-ocid="next-question-btn"
                >
                  Next Question
                  <ChevronRight className="h-4 w-4" />
                </GlassButton>
              )}
            </div>
          </div>
        </div>
      </StudentLayout>
    );
  }

  // ── LIST VIEW ────────────────────────────────────────────────────────────────
  return (
    <StudentLayout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Page header */}
        <div className="flex items-start justify-between mb-6 gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Previous Year Questions
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Practice JEE Main 2024 PYQs with AI trick solutions
            </p>
          </div>

          {/* Score counter */}
          <div className="flex items-center gap-2 glass px-3 py-2 rounded-lg shrink-0">
            <Star className="h-4 w-4 text-amber-400" />
            <div className="text-sm font-display">
              <span className="font-semibold text-foreground">{correct}</span>
              <span className="text-muted-foreground">/{answered}</span>
            </div>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              correct
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <GlassCard className="p-4 mb-6" data-ocid="filter-bar">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span className="text-xs font-display text-muted-foreground uppercase tracking-wider">
              Filters
            </span>
            {(subjectFilter !== "All" ||
              yearFilter !== "All" ||
              difficultyFilter !== "All") && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto text-xs text-primary hover:text-primary/80 transition-colors font-display"
                data-ocid="reset-filters"
              >
                Reset all
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {/* Subject */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-muted-foreground w-16 shrink-0 font-display">
                Subject
              </span>
              {(
                [
                  "All",
                  "Physics",
                  "Chemistry",
                  "Mathematics",
                ] as SubjectFilter[]
              ).map((s) => (
                <FilterPill
                  key={s}
                  active={subjectFilter === s}
                  onClick={() => setSubjectFilter(s)}
                  ocid={`filter-subject-${s.toLowerCase()}`}
                >
                  {s}
                </FilterPill>
              ))}
            </div>

            {/* Year */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-muted-foreground w-16 shrink-0 font-display">
                Year
              </span>
              {(
                ["All", "2024", "2023", "2022", "2021", "2020"] as YearFilter[]
              ).map((y) => (
                <FilterPill
                  key={y}
                  active={yearFilter === y}
                  onClick={() => setYearFilter(y)}
                  ocid={`filter-year-${y.toLowerCase()}`}
                >
                  {y}
                </FilterPill>
              ))}
            </div>

            {/* Difficulty */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-muted-foreground w-16 shrink-0 font-display">
                Difficulty
              </span>
              {(["All", "Easy", "Medium", "Hard"] as DifficultyFilter[]).map(
                (d) => (
                  <FilterPill
                    key={d}
                    active={difficultyFilter === d}
                    onClick={() => setDifficultyFilter(d)}
                    ocid={`filter-diff-${d.toLowerCase()}`}
                  >
                    {d}
                  </FilterPill>
                ),
              )}
            </div>
          </div>
        </GlassCard>

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground font-display">
            <span className="text-foreground font-semibold">
              {filtered.length}
            </span>{" "}
            question{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Question list */}
        {filtered.length === 0 ? (
          <GlassCard className="p-12 text-center" data-ocid="empty-state">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="font-display font-semibold text-foreground mb-2">
              No questions found
            </h3>
            <p className="text-muted-foreground text-sm mb-5">
              Try a different filter combination to find questions.
            </p>
            <GlassButton variant="secondary" onClick={resetFilters}>
              Reset Filters
            </GlassButton>
          </GlassCard>
        ) : (
          <div className="space-y-3 animate-fade-in" data-ocid="question-list">
            {filtered.map((q, i) => (
              <QuestionListCard
                key={q.id}
                q={q}
                index={i}
                onSolve={() => openQuestion(q)}
              />
            ))}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
