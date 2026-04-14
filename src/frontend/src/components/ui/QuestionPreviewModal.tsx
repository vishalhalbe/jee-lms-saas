import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  BookOpen,
  Brain,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Edit,
  Lightbulb,
  XCircle,
} from "lucide-react";
import { useState } from "react";

export type QStatus = "approved" | "pending" | "rejected";

export interface TableQuestion {
  id: string;
  subject: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  status: QStatus;
  aiScore: number;
  year: number;
  submittedBy: string;
  questionText: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: "A" | "B" | "C" | "D";
  sourceFile: string;
  trickSolutionHeading: string;
  trickSolutionConcept: string;
  trickSolutionSteps: string[];
  trickSolutionKeyInsight: string;
  trickSolutionCommonMistakes: string;
}

interface QuestionPreviewModalProps {
  question: TableQuestion | null;
  onClose: () => void;
  onEdit: (id: string) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

const statusConfig = {
  approved: {
    label: "Approved",
    classes: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
    icon: CheckCircle,
  },
  pending: {
    label: "Pending",
    classes: "bg-amber-500/15 text-amber-300 border-amber-500/25",
    icon: Clock,
  },
  rejected: {
    label: "Rejected",
    classes: "bg-red-500/15 text-red-300 border-red-500/25",
    icon: XCircle,
  },
};

const difficultyClasses: Record<string, string> = {
  Easy: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
  Medium: "bg-amber-500/15 text-amber-300 border-amber-500/25",
  Hard: "bg-red-500/15 text-red-300 border-red-500/25",
};

const subjectClasses: Record<string, string> = {
  Physics: "bg-violet-500/15 text-violet-300 border-violet-500/25",
  Chemistry: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
  Mathematics: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
};

export function QuestionPreviewModal({
  question,
  onClose,
  onEdit,
  onApprove,
  onReject,
}: QuestionPreviewModalProps) {
  const [solutionOpen, setSolutionOpen] = useState(false);

  if (!question) return null;

  const sc = statusConfig[question.status];
  const StatusIcon = sc.icon;

  return (
    <Modal isOpen={!!question} onClose={onClose} size="xl">
      <div className="space-y-5 max-h-[80vh] overflow-y-auto scrollbar-thin pr-1">
        {/* Header metadata */}
        <div className="flex flex-wrap items-start gap-3 justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs text-muted-foreground">
                {question.id}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border",
                  sc.classes,
                )}
              >
                <StatusIcon className="h-3 w-3" />
                {sc.label}
              </span>
            </div>
            <h2 className="font-display font-bold text-lg text-foreground">
              Question Preview
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <span
              className={cn(
                "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border",
                subjectClasses[question.subject] ??
                  "bg-primary/15 text-primary border-primary/25",
              )}
            >
              {question.subject}
            </span>
            <span
              className={cn(
                "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border",
                difficultyClasses[question.difficulty],
              )}
            >
              {question.difficulty}
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border border-border/30 bg-muted/20 text-muted-foreground">
              {question.year}
            </span>
          </div>
        </div>

        {/* Question text */}
        <GlassCard className="p-4">
          <div className="flex items-start gap-3">
            <div className="h-7 w-7 rounded-md gradient-primary flex items-center justify-center shrink-0 mt-0.5">
              <BookOpen className="h-3.5 w-3.5 text-white" />
            </div>
            <p className="text-sm text-foreground leading-relaxed">
              {question.questionText}
            </p>
          </div>
        </GlassCard>

        {/* MCQ Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {(["A", "B", "C", "D"] as const).map((key) => {
            const isCorrect = question.correctAnswer === key;
            return (
              <div
                key={key}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-xl border transition-smooth",
                  isCorrect
                    ? "bg-emerald-500/10 border-emerald-500/30"
                    : "glass border-border/20",
                )}
              >
                <span
                  className={cn(
                    "h-6 w-6 rounded-md flex items-center justify-center text-xs font-display font-bold shrink-0",
                    isCorrect
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-muted/30 text-muted-foreground",
                  )}
                >
                  {key}
                </span>
                <span
                  className={cn(
                    "text-sm leading-snug",
                    isCorrect ? "text-emerald-200" : "text-foreground/80",
                  )}
                >
                  {question.options[key]}
                </span>
                {isCorrect && (
                  <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5 ml-auto" />
                )}
              </div>
            );
          })}
        </div>

        {/* Metadata grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          {[
            { label: "Topic", value: question.topic },
            { label: "Submitted By", value: question.submittedBy },
            { label: "Source File", value: question.sourceFile },
            {
              label: "AI Confidence",
              value: `${question.aiScore}%`,
              color:
                question.aiScore >= 85
                  ? "text-emerald-400"
                  : question.aiScore >= 70
                    ? "text-amber-400"
                    : "text-red-400",
            },
          ].map(({ label, value, color }) => (
            <div key={label} className="glass-sm rounded-lg p-3">
              <p className="text-muted-foreground mb-0.5">{label}</p>
              <p className={cn("font-medium text-foreground truncate", color)}>
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* AI Trick Solution — collapsible */}
        <GlassCard
          variant="lg"
          className="overflow-hidden border border-primary/20"
        >
          <button
            type="button"
            onClick={() => setSolutionOpen((o) => !o)}
            className="w-full flex items-center justify-between p-4 text-left hover:bg-primary/5 transition-smooth"
            aria-expanded={solutionOpen}
          >
            <span className="flex items-center gap-2 font-display font-semibold text-sm text-foreground">
              <div className="h-6 w-6 rounded-md gradient-primary flex items-center justify-center">
                <Lightbulb className="h-3 w-3 text-white" />
              </div>
              AI Trick Solution
            </span>
            {solutionOpen ? (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            )}
          </button>

          {solutionOpen && (
            <div className="px-4 pb-4 space-y-3 animate-slide-down">
              {/* Heading */}
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                <p className="font-display font-bold text-sm text-primary">
                  {question.trickSolutionHeading}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {question.trickSolutionConcept}
                </p>
              </div>

              {/* Steps */}
              <div className="space-y-1.5">
                {question.trickSolutionSteps.map((step, i) => (
                  <div
                    key={`step-${i + 1}`}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg glass-sm"
                  >
                    <span className="h-5 w-5 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-sm text-foreground/90 leading-snug">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              {/* Key Insight */}
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-2">
                <Brain className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-display font-semibold text-amber-300 mb-0.5">
                    Key Insight
                  </p>
                  <p className="text-xs text-amber-200/80">
                    {question.trickSolutionKeyInsight}
                  </p>
                </div>
              </div>

              {/* Common Mistakes */}
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-display font-semibold text-red-300 mb-0.5">
                    Common Mistakes
                  </p>
                  <p className="text-xs text-red-200/80">
                    {question.trickSolutionCommonMistakes}
                  </p>
                </div>
              </div>
            </div>
          )}
        </GlassCard>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 justify-between pt-1">
          <GlassButton
            variant="ghost"
            size="sm"
            onClick={onClose}
            data-ocid="preview-close-btn"
          >
            Close
          </GlassButton>
          <div className="flex flex-wrap gap-2">
            <GlassButton
              variant="secondary"
              size="sm"
              onClick={() => onEdit(question.id)}
              data-ocid="preview-edit-btn"
            >
              <Edit className="h-3.5 w-3.5" />
              Edit Question
            </GlassButton>
            <GlassButton
              variant="danger"
              size="sm"
              disabled={question.status === "rejected"}
              onClick={() => onReject(question.id)}
              data-ocid="preview-reject-btn"
            >
              <XCircle className="h-3.5 w-3.5" />
              Reject
            </GlassButton>
            <GlassButton
              variant="cyan"
              size="sm"
              disabled={question.status === "approved"}
              onClick={() => onApprove(question.id)}
              data-ocid="preview-approve-btn"
            >
              <CheckCircle className="h-3.5 w-3.5" />
              Approve
            </GlassButton>
          </div>
        </div>
      </div>
    </Modal>
  );
}
