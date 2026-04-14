import { Badge } from "@/components/ui/GlassBadge";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { type Subject, type Topic, subjects, topics } from "@/data/mockData";
import { StudentLayout } from "@/layouts/StudentLayout";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Layers,
  Target,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// Mock article resources per topic
const topicResources: Record<string, { title: string; url: string }[]> = {
  p1: [
    { title: "Newton's Laws — Deep Dive", url: "#" },
    { title: "Rotational Dynamics Masterclass", url: "#" },
    { title: "JEE 2023 Mechanics Solutions", url: "#" },
  ],
  p2: [
    { title: "Electric Field & Potential", url: "#" },
    { title: "Gauss's Law Illustrated", url: "#" },
    { title: "Electrostatics PYQ Analysis", url: "#" },
  ],
  p3: [
    { title: "Faraday's Law Simplified", url: "#" },
    { title: "Electromagnetic Induction Tips", url: "#" },
    { title: "Magnetism Formula Sheet", url: "#" },
  ],
  p4: [
    { title: "Ray Optics Crash Course", url: "#" },
    { title: "Wave Optics Interference Guide", url: "#" },
    { title: "Optics Trick Questions", url: "#" },
  ],
  p5: [
    { title: "Photoelectric Effect Explained", url: "#" },
    { title: "Nuclear Physics for JEE", url: "#" },
    { title: "Modern Physics Formula Bank", url: "#" },
  ],
  p6: [
    { title: "Thermodynamics Laws Summary", url: "#" },
    { title: "Heat Engine Problems", url: "#" },
    { title: "Entropy & Gibbs Free Energy", url: "#" },
  ],
  c1: [
    { title: "Named Reactions Cheat Sheet", url: "#" },
    { title: "Stereochemistry Made Easy", url: "#" },
    { title: "Organic Mechanisms Guide", url: "#" },
  ],
  c2: [
    { title: "VSEPR Theory Visual Guide", url: "#" },
    { title: "MO Theory for JEE", url: "#" },
    { title: "Hybridization Quick Reference", url: "#" },
  ],
  c3: [
    { title: "Electrochemical Cells Notes", url: "#" },
    { title: "Nernst Equation Problems", url: "#" },
    { title: "Electrolysis Practice Set", url: "#" },
  ],
  c4: [
    { title: "Crystal Field Theory Basics", url: "#" },
    { title: "Ligand Types Reference", url: "#" },
    { title: "Isomerism in Coordination Compounds", url: "#" },
  ],
  c5: [
    { title: "p-Block Elements Overview", url: "#" },
    { title: "Group 15-17 Reactions", url: "#" },
    { title: "Noble Gas Compounds Guide", url: "#" },
  ],
  m1: [
    { title: "Differentiation Rules Masterclass", url: "#" },
    { title: "Integration by Parts & Substitution", url: "#" },
    { title: "Differential Equations for JEE", url: "#" },
  ],
  m2: [
    { title: "Conic Sections Complete Guide", url: "#" },
    { title: "Parabola & Ellipse Properties", url: "#" },
    { title: "Coordinate Geometry PYQ Set", url: "#" },
  ],
  m3: [
    { title: "Trig Identities Reference Sheet", url: "#" },
    { title: "Inverse Trigonometric Functions", url: "#" },
    { title: "Trigonometric Equations Solved", url: "#" },
  ],
  m4: [
    { title: "Complex Numbers Visual Guide", url: "#" },
    { title: "Matrices & Determinants", url: "#" },
    { title: "P&C Tricks for JEE", url: "#" },
  ],
  m5: [
    { title: "Vector Algebra From Scratch", url: "#" },
    { title: "3D Geometry — Planes & Lines", url: "#" },
    { title: "Vectors PYQ Collection", url: "#" },
  ],
};

const subjectMeta: Record<
  string,
  { color: string; glow: string; iconBg: string; ring: string }
> = {
  physics: {
    color: "from-violet-500/20 to-purple-600/10",
    glow: "border-violet-500/30",
    iconBg: "from-violet-500 to-purple-600",
    ring: "oklch(0.65 0.25 280)",
  },
  chemistry: {
    color: "from-cyan-500/20 to-teal-600/10",
    glow: "border-cyan-500/30",
    iconBg: "from-cyan-500 to-teal-600",
    ring: "oklch(0.72 0.2 195)",
  },
  mathematics: {
    color: "from-indigo-500/20 to-blue-600/10",
    glow: "border-indigo-500/30",
    iconBg: "from-indigo-500 to-blue-600",
    ring: "oklch(0.6 0.22 265)",
  },
};

// CSS-only circular progress ring
function CircularProgress({
  value,
  size = 68,
}: { value: number; size?: number }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const dash = ((100 - value) / 100) * circ;

  return (
    <svg
      width={size}
      height={size}
      className="rotate-[-90deg]"
      aria-hidden="true"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="oklch(0.28 0.03 265)"
        strokeWidth="5"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="url(#prog-grad)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={dash}
        style={{ transition: "stroke-dashoffset 0.6s ease" }}
      />
      <defs>
        <linearGradient id="prog-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="oklch(0.68 0.25 280)" />
          <stop offset="100%" stopColor="oklch(0.72 0.2 195)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SubjectOverviewCard({ subject }: { subject: Subject }) {
  const meta = subjectMeta[subject.id];
  const subjectTopics = topics.filter((t) => t.subject === subject.id);
  const highYieldCount = subjectTopics.filter((t) => t.isHighYield).length;
  const totalQuestions = subjectTopics.reduce(
    (sum, t) => sum + t.questionCount,
    0,
  );

  return (
    <GlassCard
      variant="lg"
      glow
      className={`p-6 bg-gradient-to-br ${meta.color} ${meta.glow} mb-6`}
      data-ocid="subject-overview-card"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        {/* Icon + circular progress + name */}
        <div className="flex items-center gap-4">
          {/* Circular progress ring with icon inside */}
          <div className="relative flex-shrink-0">
            <CircularProgress value={subject.completion} size={68} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className={`h-10 w-10 rounded-xl bg-gradient-to-br ${meta.iconBg} flex items-center justify-center text-lg shadow-md`}
              >
                {subject.icon}
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-foreground">
              {subject.name}
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Subject Overview
            </p>
            {/* Completion % label below ring on mobile */}
            <p className="text-2xl font-display font-bold gradient-text mt-0.5 sm:hidden">
              {subject.completion}%
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap gap-5 sm:ml-auto">
          <div className="text-center hidden sm:block">
            <p className="text-2xl font-display font-bold gradient-text">
              {subject.completion}%
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">Complete</p>
          </div>
          <div className="w-px bg-border/30 hidden sm:block" />
          <div className="text-center">
            <p className="text-2xl font-display font-bold text-foreground">
              {subject.completedTopics}
              <span className="text-muted-foreground text-base font-medium">
                /{subject.topicCount}
              </span>
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">Topics Done</p>
          </div>
          <div className="w-px bg-border/30 hidden sm:block" />
          <div className="text-center">
            <p className="text-2xl font-display font-bold text-amber-300">
              {highYieldCount}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">High Yield</p>
          </div>
          <div className="w-px bg-border/30 hidden sm:block" />
          <div className="text-center">
            <p className="text-2xl font-display font-bold text-foreground">
              {totalQuestions}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">Questions</p>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <ProgressBar value={subject.completion} showLabel variant="gradient" />
      </div>
    </GlassCard>
  );
}

function TopicCard({ topic, index }: { topic: Topic; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const resources = topicResources[topic.id] ?? [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.07,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <GlassCard
        hover
        className="p-5 cursor-pointer transition-smooth h-full flex flex-col"
        onClick={() => setExpanded((v) => !v)}
        data-ocid={`topic-card-${topic.id}`}
      >
        {/* Header row */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap gap-1.5">
            {topic.isHighYield && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-display font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-[0_0_8px_oklch(0.78_0.18_85/0.2)]">
                <Zap className="h-3 w-3 fill-amber-400 text-amber-400" />
                HIGH YIELD
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-muted-foreground">
              {topic.questionCount} Qs
            </span>
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </motion.div>
          </div>
        </div>

        {/* Topic name + completion % with mini ring */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display font-bold text-foreground text-base leading-snug">
            {topic.name}
          </h3>
          <div
            className="relative shrink-0 flex items-center justify-center"
            style={{ width: 44, height: 44 }}
          >
            <CircularProgress value={topic.completion} size={44} />
            <span className="absolute text-[10px] font-display font-bold gradient-text leading-none">
              {topic.completion}%
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
          {topic.description}
        </p>

        {/* Progress bar */}
        <ProgressBar
          value={topic.completion}
          showLabel={false}
          variant="thin"
          className="mb-3"
        />

        {/* Expanded detail */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="border-t border-border/20 pt-4 mt-0 space-y-4">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {topic.description}. Master this topic to significantly boost
                  your JEE score with conceptual clarity and formula mastery.
                </p>

                <div>
                  <p className="text-xs font-display font-semibold text-foreground mb-2 flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-primary" />
                    Study Resources
                  </p>
                  <ul className="space-y-1.5">
                    {resources.map((res) => (
                      <li key={res.title}>
                        <a
                          href={res.url}
                          className="flex items-center gap-2 text-xs text-primary/80 hover:text-primary transition-colors group"
                          data-ocid={`resource-link-${topic.id}-${res.title.slice(0, 10).replace(/\s/g, "-")}`}
                        >
                          <ExternalLink className="h-3 w-3 shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="truncate">{res.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* View Questions CTA */}
                <Link
                  to="/practice"
                  search={{ topic: topic.id }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <GlassButton
                    variant="primary"
                    size="sm"
                    className="w-full text-xs"
                    data-ocid={`practice-btn-${topic.id}`}
                  >
                    <Zap className="h-3.5 w-3.5" />
                    View Questions
                    <ChevronRight className="h-3.5 w-3.5 ml-auto" />
                  </GlassButton>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapsed CTA */}
        {!expanded && (
          <div className="mt-auto pt-2 flex items-center justify-between">
            <p className="text-xs text-muted-foreground/60">
              Tap to explore resources
            </p>
            <Link
              to="/practice"
              search={{ topic: topic.id }}
              onClick={(e) => e.stopPropagation()}
              className="text-xs text-primary/70 hover:text-primary transition-colors font-display font-medium flex items-center gap-1"
              data-ocid={`quick-practice-link-${topic.id}`}
            >
              View Questions
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}

type SubjectId = "physics" | "chemistry" | "mathematics";

const subjectTabs: { id: SubjectId; label: string; icon: string }[] = [
  { id: "physics", label: "Physics", icon: "⚡" },
  { id: "chemistry", label: "Chemistry", icon: "🧪" },
  { id: "mathematics", label: "Mathematics", icon: "∑" },
];

export default function Topics() {
  const [activeSubject, setActiveSubject] = useState<SubjectId>("physics");

  const filteredTopics = topics.filter((t) => t.subject === activeSubject);
  const activeSubjectData = subjects.find((s) => s.id === activeSubject)!;
  const highYieldTopics = filteredTopics.filter((t) => t.isHighYield);

  return (
    <StudentLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-1">
            <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center shadow-glow-sm">
              <Layers className="h-4 w-4 text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl text-foreground">
                Topic Explorer
              </h1>
              <p className="text-xs text-muted-foreground">
                {topics.length} topics ·{" "}
                {topics.filter((t) => t.isHighYield).length} high-yield
              </p>
            </div>
          </div>
        </motion.div>

        {/* Subject tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="flex gap-2 mb-6 overflow-x-auto pb-1 scrollbar-thin"
          role="tablist"
          aria-label="Subject selector"
        >
          {subjectTabs.map((tab) => {
            const isActive = activeSubject === tab.id;
            const subj = subjects.find((s) => s.id === tab.id)!;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSubject(tab.id)}
                className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-display font-medium whitespace-nowrap transition-smooth flex-shrink-0 ${
                  isActive
                    ? "gradient-primary text-white shadow-glow-sm"
                    : "glass text-muted-foreground hover:text-foreground hover:border-primary/20"
                }`}
                data-ocid={`subject-tab-${tab.id}`}
              >
                <span className="text-base">{tab.icon}</span>
                <span>{tab.label}</span>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-muted/50 text-muted-foreground"
                  }`}
                >
                  {subj.completedTopics}/{subj.topicCount}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Subject overview card */}
        <motion.div
          key={`${activeSubject}-overview`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <SubjectOverviewCard subject={activeSubjectData} />
        </motion.div>

        {/* High yield spotlight strip */}
        {highYieldTopics.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-5 p-3 rounded-xl bg-amber-500/8 border border-amber-500/20"
          >
            <Target className="h-4 w-4 text-amber-400 shrink-0" />
            <p className="text-xs text-amber-300/90">
              <span className="font-semibold">
                {highYieldTopics.length} high-yield topics
              </span>{" "}
              in {activeSubjectData.name} — prioritize these for maximum score
              impact.
            </p>
          </motion.div>
        )}

        {/* Topics grid */}
        {filteredTopics.length > 0 ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            role="tabpanel"
            aria-label={`${activeSubjectData.name} topics`}
          >
            {filteredTopics.map((topic, i) => (
              <TopicCard key={topic.id} topic={topic} index={i} />
            ))}
          </div>
        ) : (
          <GlassCard className="p-12 text-center" data-ocid="empty-state">
            <BookOpen className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-foreground font-display font-medium mb-1">
              No topics yet
            </p>
            <p className="text-muted-foreground text-sm">
              Topics for this subject will appear here soon.
            </p>
          </GlassCard>
        )}
      </div>
    </StudentLayout>
  );
}
