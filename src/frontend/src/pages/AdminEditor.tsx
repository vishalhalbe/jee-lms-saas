import { Badge } from "@/components/ui/GlassBadge";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { Modal } from "@/components/ui/Modal";
import { adminQuestions, pyqQuestions, topics } from "@/data/mockData";
import type { AdminQuestion, PYQQuestion } from "@/data/mockData";
import { AdminLayout } from "@/layouts/AdminLayout";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  Brain,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  Lightbulb,
  Plus,
  RefreshCw,
  Save,
  Tag,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ── Seed helpers ─────────────────────────────────────────────────────────────
const DIFFICULTY_OPTIONS = ["Easy", "Medium", "Hard"] as const;
const SUBJECT_OPTIONS = ["Physics", "Chemistry", "Mathematics"] as const;

type FormState = {
  questionText: string;
  subject: string;
  topic: string;
  year: string;
  difficulty: string;
  source: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: "A" | "B" | "C" | "D";
  trickHeading: string;
  trickConcept: string;
  trickSteps: string;
  trickKeyInsight: string;
  trickCommonMistakes: string;
  tags: string[];
};

const buildForm = (seed: PYQQuestion | AdminQuestion | null): FormState => {
  if (!seed) {
    return {
      questionText: "",
      subject: "Physics",
      topic: "",
      year: "2024",
      difficulty: "Medium",
      source: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correctAnswer: "A",
      trickHeading: "",
      trickConcept: "",
      trickSteps: "",
      trickKeyInsight: "",
      trickCommonMistakes: "",
      tags: [],
    };
  }
  // Detect which shape: PYQQuestion has trickSolution object, AdminQuestion has flat fields
  const isPYQ = "trickSolution" in seed;
  const trickHeading = isPYQ
    ? (seed as PYQQuestion).trickSolution.heading
    : (seed as AdminQuestion).trickSolutionHeading;
  const trickConcept = isPYQ
    ? (seed as PYQQuestion).trickSolution.concept
    : (seed as AdminQuestion).trickSolutionConcept;
  const trickSteps = isPYQ
    ? (seed as PYQQuestion).trickSolution.steps.join("\n")
    : (seed as AdminQuestion).trickSolutionSteps.join("\n");
  const trickKeyInsight = isPYQ
    ? (seed as PYQQuestion).trickSolution.keyInsight
    : (seed as AdminQuestion).trickSolutionKeyInsight;
  const trickCommonMistakes = isPYQ
    ? (seed as PYQQuestion).trickSolution.commonMistakes
    : (seed as AdminQuestion).trickSolutionCommonMistakes;
  return {
    questionText: seed.questionText,
    subject: seed.subject,
    topic: seed.topic,
    year: String(seed.year),
    difficulty: seed.difficulty,
    source: seed.sourceFile,
    optionA: seed.options.A,
    optionB: seed.options.B,
    optionC: seed.options.C,
    optionD: seed.options.D,
    correctAnswer: seed.correctAnswer,
    trickHeading,
    trickConcept,
    trickSteps,
    trickKeyInsight,
    trickCommonMistakes,
    tags: [
      seed.topic.toLowerCase().replace(/\s+/g, "-"),
      seed.subject.toLowerCase(),
    ],
  };
};

const labelCls =
  "block text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide mb-1.5";
const inputCls =
  "w-full h-9 px-3 glass-input rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 placeholder:text-muted-foreground";
const selectCls =
  "w-full h-9 px-3 glass-input rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 bg-transparent";

export default function AdminEditor() {
  const navigate = useNavigate();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const params = useParams({ strict: false }) as any;
  const questionId = params?.questionId as string | undefined;

  const seed = questionId
    ? (pyqQuestions.find((q) => q.id === questionId) ??
      adminQuestions.find((q) => q.id === questionId) ??
      null)
    : null;

  const isEditMode = !!questionId;

  const [form, setForm] = useState<FormState>(() => buildForm(seed));
  const [initialForm] = useState<FormState>(() => buildForm(seed));
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [aiRegenerating, setAiRegenerating] = useState(false);
  const [solutionEditMode, setSolutionEditMode] = useState(false);
  const [previewSolutionOpen, setPreviewSolutionOpen] = useState(false);
  const [unsavedModalOpen, setUnsavedModalOpen] = useState(false);

  const isDirty = JSON.stringify(form) !== JSON.stringify(initialForm);

  const filteredTopics = topics.filter(
    (t) => t.subject === form.subject.toLowerCase(),
  );

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !form.tags.includes(tag)) {
      setField("tags", [...form.tags, tag]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setField(
      "tags",
      form.tags.filter((t) => t !== tag),
    );
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

  const handleApprove = () => {
    toast.success("✅ Question approved and published!");
    setTimeout(() => navigate({ to: "/admin" }), 1200);
  };

  const handleSaveDraft = () => {
    toast.info("💾 Draft saved successfully.");
  };

  const handleSubmitForReview = () => {
    toast.success("📤 Submitted for review!");
    setTimeout(() => navigate({ to: "/admin" }), 1200);
  };

  const handleConfirmReject = () => {
    if (!rejectReason.trim()) {
      toast.warning("Please provide a rejection reason.");
      return;
    }
    setRejectModalOpen(false);
    toast.error("❌ Question rejected.");
    setTimeout(() => navigate({ to: "/admin" }), 1200);
  };

  const handleBack = () => {
    if (isDirty) {
      setUnsavedModalOpen(true);
    } else {
      navigate({ to: "/admin" });
    }
  };

  const handleRegenerateAI = () => {
    setAiRegenerating(true);
    setTimeout(() => {
      setField(
        "trickKeyInsight",
        `${form.trickKeyInsight} [Updated: Alternative approach verified — consistent result.]`,
      );
      setAiRegenerating(false);
      toast.success("AI solution regenerated.");
    }, 1400);
  };

  const trickStepsArray = form.trickSteps.split("\n").filter(Boolean);

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-muted-foreground">
          <button
            type="button"
            onClick={() => navigate({ to: "/admin" })}
            className="hover:text-foreground transition-colors"
          >
            Admin
          </button>
          <ChevronRight className="h-3 w-3" />
          <button
            type="button"
            onClick={() => navigate({ to: "/admin" })}
            className="hover:text-foreground transition-colors"
          >
            Dashboard
          </button>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">
            {isEditMode ? `Edit Question #${questionId}` : "Create Question"}
          </span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-4 flex-wrap">
          <GlassButton
            variant="ghost"
            size="sm"
            onClick={handleBack}
            data-ocid="editor-back-btn"
            aria-label="Back to admin dashboard"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </GlassButton>
          <div className="flex-1 min-w-0">
            <h1 className="font-display font-bold text-2xl text-foreground">
              {isEditMode
                ? `Edit Question ${questionId}`
                : "Create New Question"}
            </h1>
            {isEditMode && seed && (
              <p className="text-sm text-muted-foreground mt-0.5">
                Submitted by Admin · {seed.year} · Editing existing question
              </p>
            )}
            {!isEditMode && (
              <p className="text-sm text-muted-foreground mt-0.5">
                Fill in all fields to create a new question for review
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant="subject"
              subject={
                form.subject.toLowerCase() as
                  | "physics"
                  | "chemistry"
                  | "mathematics"
              }
            >
              {form.subject}
            </Badge>
            <Badge
              variant="difficulty"
              difficulty={form.difficulty as "Easy" | "Medium" | "Hard"}
            >
              {form.difficulty}
            </Badge>
            <Badge variant="year">{form.year}</Badge>
          </div>
        </div>

        {/* Two-column form layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ── LEFT: Question Details ── */}
          <div className="space-y-4">
            <GlassCard variant="lg" className="p-6 space-y-5">
              <h2 className="font-display font-semibold text-foreground flex items-center gap-2">
                <span className="h-6 w-6 rounded-md gradient-primary flex items-center justify-center text-white text-xs font-bold">
                  Q
                </span>
                Question Details
              </h2>

              <div>
                <label htmlFor="q-text" className={labelCls}>
                  Question Text
                </label>
                <textarea
                  id="q-text"
                  rows={5}
                  value={form.questionText}
                  onChange={(e) => setField("questionText", e.target.value)}
                  className="w-full p-3 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none leading-relaxed"
                  data-ocid="editor-question-text"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="q-subject" className={labelCls}>
                    Subject
                  </label>
                  <select
                    id="q-subject"
                    value={form.subject}
                    onChange={(e) => {
                      setField("subject", e.target.value);
                      setField("topic", "");
                    }}
                    className={selectCls}
                    data-ocid="editor-subject"
                  >
                    {SUBJECT_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="q-topic" className={labelCls}>
                    Topic
                  </label>
                  <select
                    id="q-topic"
                    value={form.topic}
                    onChange={(e) => setField("topic", e.target.value)}
                    className={selectCls}
                    data-ocid="editor-topic"
                  >
                    <option value="">Select topic…</option>
                    {filteredTopics.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="q-year" className={labelCls}>
                    Year
                  </label>
                  <input
                    id="q-year"
                    type="number"
                    min={2000}
                    max={2025}
                    value={form.year}
                    onChange={(e) => setField("year", e.target.value)}
                    className={inputCls}
                    data-ocid="editor-year"
                  />
                </div>
                <div>
                  <label htmlFor="q-difficulty" className={labelCls}>
                    Difficulty
                  </label>
                  <select
                    id="q-difficulty"
                    value={form.difficulty}
                    onChange={(e) => setField("difficulty", e.target.value)}
                    className={selectCls}
                    data-ocid="editor-difficulty"
                  >
                    {DIFFICULTY_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="q-source" className={labelCls}>
                  Source PDF
                </label>
                <div className="flex gap-2">
                  <input
                    id="q-source"
                    type="text"
                    value={form.source}
                    onChange={(e) => setField("source", e.target.value)}
                    placeholder="e.g. JEE Mains 2023 Paper 1.pdf"
                    className={inputCls}
                    data-ocid="editor-source"
                  />
                  <GlassButton
                    variant="secondary"
                    size="sm"
                    aria-label="Upload PDF"
                    data-ocid="editor-upload-pdf-btn"
                  >
                    <Plus className="h-4 w-4" />
                  </GlassButton>
                </div>
              </div>
            </GlassCard>

            {/* Tags */}
            <GlassCard className="p-5 space-y-3">
              <h3 className="font-display font-semibold text-sm text-foreground flex items-center gap-2">
                <Tag className="h-4 w-4 text-primary" />
                Tags
              </h3>
              <div className="flex flex-wrap gap-2 min-h-[2rem]">
                {form.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass text-xs font-display text-muted-foreground border-primary/20"
                    data-ocid={`editor-tag-${tag}`}
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      aria-label={`Remove tag ${tag}`}
                      className="text-muted-foreground/60 hover:text-foreground transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  placeholder="Type a tag and press Enter…"
                  className={`${inputCls} flex-1`}
                  data-ocid="editor-tag-input"
                />
                <GlassButton
                  variant="secondary"
                  size="sm"
                  onClick={addTag}
                  data-ocid="editor-add-tag-btn"
                >
                  <Plus className="h-4 w-4" />
                  Add
                </GlassButton>
              </div>
            </GlassCard>
          </div>

          {/* ── RIGHT: MCQ Options + AI Solution ── */}
          <div className="space-y-4">
            <GlassCard variant="lg" className="p-6 space-y-5">
              <h2 className="font-display font-semibold text-foreground flex items-center gap-2">
                <span className="h-6 w-6 rounded-md gradient-primary flex items-center justify-center text-white text-xs font-bold">
                  4
                </span>
                MCQ Options
              </h2>
              {(["A", "B", "C", "D"] as const).map((key) => {
                const fieldKey =
                  `option${key}` as `option${"A" | "B" | "C" | "D"}`;
                const isCorrect = form.correctAnswer === key;
                return (
                  <div
                    key={key}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border transition-smooth ${
                      isCorrect
                        ? "bg-green-500/10 border-green-500/30"
                        : "glass border-border/20"
                    }`}
                    data-ocid={`editor-option-row-${key.toLowerCase()}`}
                  >
                    <label className="flex items-center gap-2 shrink-0 cursor-pointer mt-1">
                      <input
                        type="radio"
                        name="correct-answer"
                        value={key}
                        checked={isCorrect}
                        onChange={() => setField("correctAnswer", key)}
                        className="accent-primary h-4 w-4"
                        aria-label={`Option ${key} is correct`}
                        data-ocid={`editor-correct-radio-${key.toLowerCase()}`}
                      />
                      <span
                        className={`font-display font-bold text-sm w-5 text-center ${isCorrect ? "text-green-300" : "text-muted-foreground"}`}
                      >
                        {key}
                      </span>
                    </label>
                    <input
                      type="text"
                      value={form[fieldKey]}
                      onChange={(e) => setField(fieldKey, e.target.value)}
                      placeholder={`Option ${key}…`}
                      className="flex-1 h-8 px-2 bg-transparent text-sm text-foreground focus:outline-none placeholder:text-muted-foreground/50 border-b border-border/20 focus:border-primary/40 transition-colors"
                      data-ocid={`editor-option-input-${key.toLowerCase()}`}
                    />
                  </div>
                );
              })}
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                Select the radio button next to the correct answer
              </p>
            </GlassCard>

            {/* AI Trick Solution */}
            <GlassCard className="p-5 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg gradient-primary flex items-center justify-center">
                    <Lightbulb className="h-3.5 w-3.5 text-white" />
                  </div>
                  AI Trick Solution
                </h3>
                <div className="flex gap-2">
                  <GlassButton
                    variant="ghost"
                    size="sm"
                    onClick={() => setPreviewSolutionOpen(true)}
                    data-ocid="editor-preview-solution-btn"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </GlassButton>
                  <GlassButton
                    variant="secondary"
                    size="sm"
                    onClick={() => setSolutionEditMode((e) => !e)}
                    data-ocid="editor-toggle-solution-edit-btn"
                  >
                    {solutionEditMode ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                    {solutionEditMode ? "Collapse" : "Edit Solution"}
                  </GlassButton>
                  <GlassButton
                    variant="cyan"
                    size="sm"
                    onClick={handleRegenerateAI}
                    loading={aiRegenerating}
                    data-ocid="editor-regenerate-ai-btn"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Regenerate
                  </GlassButton>
                </div>
              </div>

              {/* Read-only preview (always visible) */}
              {!solutionEditMode && (
                <div className="space-y-3 animate-slide-down">
                  <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                    <p className="font-display font-bold text-sm text-primary">
                      {form.trickHeading || "No heading yet"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {form.trickConcept || "No concept summary yet"}
                    </p>
                  </div>
                  {trickStepsArray.length > 0 && (
                    <div className="space-y-1.5">
                      {trickStepsArray.map((step, i) => (
                        <div
                          key={`preview-step-${i + 1}`}
                          className="flex items-start gap-2.5 p-2.5 rounded-lg glass-sm"
                        >
                          <span className="h-5 w-5 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <p className="text-xs text-foreground/90 leading-snug">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {form.trickKeyInsight && (
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-2">
                      <Brain className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-200/80">
                        {form.trickKeyInsight}
                      </p>
                    </div>
                  )}
                  {form.trickCommonMistakes && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-red-200/80">
                        {form.trickCommonMistakes}
                      </p>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground italic">
                    Click "Edit Solution" to modify fields
                  </p>
                </div>
              )}

              {/* Editable fields */}
              {solutionEditMode && (
                <div className="space-y-3 animate-slide-down">
                  <div>
                    <label htmlFor="trick-heading" className={labelCls}>
                      Heading
                    </label>
                    <input
                      id="trick-heading"
                      type="text"
                      value={form.trickHeading}
                      onChange={(e) => setField("trickHeading", e.target.value)}
                      className={inputCls}
                      data-ocid="editor-trick-heading"
                    />
                  </div>
                  <div>
                    <label htmlFor="trick-concept" className={labelCls}>
                      Concept Summary
                    </label>
                    <input
                      id="trick-concept"
                      type="text"
                      value={form.trickConcept}
                      onChange={(e) => setField("trickConcept", e.target.value)}
                      className={inputCls}
                      data-ocid="editor-trick-concept"
                    />
                  </div>
                  <div>
                    <label htmlFor="trick-steps" className={labelCls}>
                      Steps (one per line)
                    </label>
                    <textarea
                      id="trick-steps"
                      rows={4}
                      value={form.trickSteps}
                      onChange={(e) => setField("trickSteps", e.target.value)}
                      className="w-full p-3 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none font-mono"
                      placeholder="Step 1 → Formula identification&#10;Step 2 → Apply values"
                      data-ocid="editor-trick-steps"
                    />
                  </div>
                  <div>
                    <label htmlFor="trick-key-insight" className={labelCls}>
                      Key Insight
                    </label>
                    <textarea
                      id="trick-key-insight"
                      rows={2}
                      value={form.trickKeyInsight}
                      onChange={(e) =>
                        setField("trickKeyInsight", e.target.value)
                      }
                      className="w-full p-3 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                      data-ocid="editor-trick-key-insight"
                    />
                  </div>
                  <div>
                    <label htmlFor="trick-mistakes" className={labelCls}>
                      Common Mistakes
                    </label>
                    <textarea
                      id="trick-mistakes"
                      rows={2}
                      value={form.trickCommonMistakes}
                      onChange={(e) =>
                        setField("trickCommonMistakes", e.target.value)
                      }
                      className="w-full p-3 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                      data-ocid="editor-trick-mistakes"
                    />
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </div>

        {/* ── Action Bar ── */}
        <GlassCard variant="lg" className="p-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-between">
            <p className="text-xs text-muted-foreground hidden sm:block">
              Review all fields before approving. Approved questions are
              immediately visible to students.
            </p>
            <div className="flex flex-wrap gap-3 sm:shrink-0">
              <GlassButton
                variant="secondary"
                size="md"
                onClick={handleSaveDraft}
                data-ocid="editor-save-draft-btn"
              >
                <Save className="h-4 w-4" />
                Save Draft
              </GlassButton>

              {!isEditMode && (
                <GlassButton
                  variant="secondary"
                  size="md"
                  onClick={handleSubmitForReview}
                  data-ocid="editor-submit-review-btn"
                >
                  📤 Submit for Review
                </GlassButton>
              )}

              <GlassButton
                variant="danger"
                size="md"
                onClick={() => setRejectModalOpen(true)}
                data-ocid="editor-reject-btn"
              >
                <X className="h-4 w-4" />
                Reject
              </GlassButton>

              <GlassButton
                variant="cyan"
                size="md"
                onClick={handleApprove}
                data-ocid="editor-approve-btn"
                className="glow-cyan"
              >
                <span className="h-4 w-4 flex items-center justify-center text-base">
                  ✓
                </span>
                Approve
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Reject Modal */}
      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Reject Question"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Please provide a reason for rejecting this question. This helps
            content creators improve future submissions.
          </p>
          <div>
            <label htmlFor="reject-reason" className={labelCls}>
              Rejection Reason
            </label>
            <select
              id="reject-reason"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className={selectCls}
              data-ocid="editor-reject-reason"
            >
              <option value="">Select a reason…</option>
              <option value="duplicate">Duplicate Question</option>
              <option value="poor-quality">Poor Quality</option>
              <option value="incorrect-answer">Incorrect Answer</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="flex gap-3 justify-end">
            <GlassButton
              variant="ghost"
              onClick={() => setRejectModalOpen(false)}
              data-ocid="editor-reject-cancel-btn"
            >
              Cancel
            </GlassButton>
            <GlassButton
              variant="danger"
              onClick={handleConfirmReject}
              data-ocid="editor-confirm-reject-btn"
            >
              <X className="h-4 w-4" />
              Confirm Reject
            </GlassButton>
          </div>
        </div>
      </Modal>

      {/* Unsaved Changes Modal */}
      <Modal
        isOpen={unsavedModalOpen}
        onClose={() => setUnsavedModalOpen(false)}
        title="Unsaved Changes"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            You have unsaved changes. Are you sure you want to leave without
            saving?
          </p>
          <div className="flex gap-3 justify-end">
            <GlassButton
              variant="ghost"
              onClick={() => setUnsavedModalOpen(false)}
              data-ocid="unsaved-stay-btn"
            >
              Stay
            </GlassButton>
            <GlassButton
              variant="danger"
              onClick={() => navigate({ to: "/admin" })}
              data-ocid="unsaved-leave-btn"
            >
              Leave Without Saving
            </GlassButton>
          </div>
        </div>
      </Modal>

      {/* Preview Solution Modal */}
      <Modal
        isOpen={previewSolutionOpen}
        onClose={() => setPreviewSolutionOpen(false)}
        title="Preview — AI Trick Solution (Student View)"
        size="lg"
      >
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-6 w-6 rounded-md gradient-primary flex items-center justify-center">
                <Lightbulb className="h-3 w-3 text-white" />
              </div>
              <p className="font-display font-bold text-sm text-primary">
                {form.trickHeading || "Trick Heading"}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">{form.trickConcept}</p>
          </div>

          <div className="space-y-2">
            {trickStepsArray.map((step, i) => (
              <div
                key={`modal-step-${i + 1}`}
                className="flex items-start gap-3 p-3 rounded-xl glass"
              >
                <span className="h-6 w-6 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {i + 1}
                </span>
                <p className="text-sm text-foreground leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>

          {form.trickKeyInsight && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <div className="flex items-center gap-2 mb-1">
                <Brain className="h-4 w-4 text-amber-400" />
                <p className="font-display font-semibold text-sm text-amber-300">
                  Key Insight
                </p>
              </div>
              <p className="text-sm text-amber-200/80">
                {form.trickKeyInsight}
              </p>
            </div>
          )}

          {form.trickCommonMistakes && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="h-4 w-4 text-red-400" />
                <p className="font-display font-semibold text-sm text-red-300">
                  Common Mistakes
                </p>
              </div>
              <p className="text-sm text-red-200/80">
                {form.trickCommonMistakes}
              </p>
            </div>
          )}
        </div>
      </Modal>
    </AdminLayout>
  );
}
