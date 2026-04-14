import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { AdminLayout } from "@/layouts/AdminLayout";
import {
  Activity,
  BarChart3,
  BookOpen,
  CheckCircle,
  Clock,
  Download,
  TrendingUp,
  XCircle,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ── Mock data ────────────────────────────────────────────────────────────────

type DateRange = "7d" | "30d" | "90d" | "all";

const summaryByRange: Record<
  DateRange,
  {
    total: number;
    approved: number;
    pending: number;
    rejected: number;
    avgConfidence: number;
  }
> = {
  "7d": {
    total: 47,
    approved: 38,
    pending: 6,
    rejected: 3,
    avgConfidence: 91.2,
  },
  "30d": {
    total: 194,
    approved: 162,
    pending: 19,
    rejected: 13,
    avgConfidence: 88.7,
  },
  "90d": {
    total: 521,
    approved: 441,
    pending: 54,
    rejected: 26,
    avgConfidence: 87.4,
  },
  all: {
    total: 847,
    approved: 792,
    pending: 23,
    rejected: 32,
    avgConfidence: 87.1,
  },
};

const weeklyTrend: Record<
  DateRange,
  { week: string; approved: number; rejected: number; pending: number }[]
> = {
  "7d": [
    { week: "Mon", approved: 8, rejected: 1, pending: 2 },
    { week: "Tue", approved: 6, rejected: 0, pending: 1 },
    { week: "Wed", approved: 7, rejected: 1, pending: 1 },
    { week: "Thu", approved: 9, rejected: 0, pending: 1 },
    { week: "Fri", approved: 5, rejected: 1, pending: 1 },
    { week: "Sat", approved: 2, rejected: 0, pending: 0 },
    { week: "Sun", approved: 1, rejected: 0, pending: 0 },
  ],
  "30d": [
    { week: "Wk 1", approved: 38, rejected: 3, pending: 6 },
    { week: "Wk 2", approved: 42, rejected: 4, pending: 5 },
    { week: "Wk 3", approved: 45, rejected: 3, pending: 4 },
    { week: "Wk 4", approved: 37, rejected: 3, pending: 4 },
  ],
  "90d": [
    { week: "Jan", approved: 115, rejected: 7, pending: 14 },
    { week: "Feb", approved: 162, rejected: 9, pending: 20 },
    { week: "Mar", approved: 164, rejected: 10, pending: 20 },
  ],
  all: [
    { week: "2021", approved: 180, rejected: 8, pending: 0 },
    { week: "2022", approved: 210, rejected: 9, pending: 0 },
    { week: "2023", approved: 225, rejected: 10, pending: 6 },
    { week: "2024", approved: 177, rejected: 5, pending: 17 },
  ],
};

const topTopics = [
  { topic: "Mechanics", count: 82, subject: "Physics" },
  { topic: "Organic Chemistry", count: 75, subject: "Chemistry" },
  { topic: "Calculus", count: 68, subject: "Mathematics" },
  { topic: "Electrostatics", count: 61, subject: "Physics" },
  { topic: "Coordinate Geometry", count: 57, subject: "Mathematics" },
  { topic: "Chemical Bonding", count: 52, subject: "Chemistry" },
  { topic: "Trigonometry", count: 48, subject: "Mathematics" },
  { topic: "Modern Physics", count: 44, subject: "Physics" },
  { topic: "Algebra", count: 41, subject: "Mathematics" },
  { topic: "Electrochemistry", count: 38, subject: "Chemistry" },
];

const subjectDistribution = [
  {
    name: "Physics",
    count: 285,
    color: "from-violet-500 to-purple-600",
    textColor: "text-violet-300",
    pct: 34,
  },
  {
    name: "Chemistry",
    count: 268,
    color: "from-cyan-500 to-teal-600",
    textColor: "text-cyan-300",
    pct: 32,
  },
  {
    name: "Mathematics",
    count: 294,
    color: "from-indigo-500 to-blue-600",
    textColor: "text-indigo-300",
    pct: 34,
  },
];

const activityFeed = [
  {
    id: 1,
    action: "approved",
    description: "Question Q-047 (Electrostatics) approved",
    time: "2 min ago",
  },
  {
    id: 2,
    action: "rejected",
    description: "Question Q-044 (Organic Chemistry) rejected — Duplicate",
    time: "15 min ago",
  },
  {
    id: 3,
    action: "added",
    description: "New PDF uploaded: JEE_2024_Chemistry.pdf (28 questions)",
    time: "32 min ago",
  },
  {
    id: 4,
    action: "approved",
    description: "Question Q-043 (Calculus) approved",
    time: "1h ago",
  },
  {
    id: 5,
    action: "approved",
    description: "Question Q-042 (Mechanics) approved",
    time: "1h ago",
  },
  {
    id: 6,
    action: "approved",
    description: "Question Q-041 (Trigonometry) approved",
    time: "2h ago",
  },
  {
    id: 7,
    action: "rejected",
    description: "Question Q-039 (p-Block) rejected — Incorrect Answer",
    time: "3h ago",
  },
  {
    id: 8,
    action: "added",
    description: "New question manually created by Admin",
    time: "4h ago",
  },
  {
    id: 9,
    action: "approved",
    description: "Batch of 12 questions from JEE_2024_Paper1.pdf approved",
    time: "5h ago",
  },
  {
    id: 10,
    action: "added",
    description: "PDF uploaded: JEE_2024_Physics_Shift2.pdf",
    time: "6h ago",
  },
];

const dateRangeOptions: { label: string; value: DateRange }[] = [
  { label: "Last 7 days", value: "7d" },
  { label: "Last 30 days", value: "30d" },
  { label: "Last 90 days", value: "90d" },
  { label: "All Time", value: "all" },
];

const subjectTopicColor: Record<string, string> = {
  Physics: "bg-violet-500/15 text-violet-300",
  Chemistry: "bg-cyan-500/15 text-cyan-300",
  Mathematics: "bg-indigo-500/15 text-indigo-300",
};

const activityColor: Record<string, string> = {
  approved: "bg-emerald-500/20 border-emerald-500/30",
  rejected: "bg-red-500/20 border-red-500/30",
  added: "bg-primary/20 border-primary/30",
};

const activityIcon: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  approved: CheckCircle,
  rejected: XCircle,
  added: BookOpen,
};

const activityIconColor: Record<string, string> = {
  approved: "text-emerald-400",
  rejected: "text-red-400",
  added: "text-primary",
};

function handleExportCSV() {
  const header = "ID,Subject,Topic,Difficulty,Status,AI Score,Year\n";
  const rows = topTopics
    .map(
      (t, i) =>
        `Q-${String(i + 1).padStart(3, "0")},${t.subject},${t.topic},Medium,approved,${85 + i},2023`,
    )
    .join("\n");
  const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "jee-questions-export.csv";
  a.click();
  URL.revokeObjectURL(url);
  toast.success("CSV exported successfully");
}

export default function AdminAnalytics() {
  const [dateRange, setDateRange] = useState<DateRange>("30d");

  const summary = summaryByRange[dateRange];
  const weekly = weeklyTrend[dateRange];
  const maxBar = Math.max(
    ...weekly.map((w) => w.approved + w.rejected + w.pending),
    1,
  );

  const summaryCards = [
    {
      icon: BookOpen,
      label: "Total Questions",
      value: summary.total,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: CheckCircle,
      label: "Approved",
      value: summary.approved,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      icon: Clock,
      label: "Pending",
      value: summary.pending,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      icon: XCircle,
      label: "Rejected",
      value: summary.rejected,
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
    {
      icon: Zap,
      label: "Avg Confidence",
      value: `${summary.avgConfidence}%`,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
  ];

  const maxTopicCount = Math.max(...topTopics.map((t) => t.count), 1);

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl gradient-primary flex items-center justify-center shadow-glow-sm">
                <BarChart3 className="h-4 w-4 text-white" />
              </div>
              Analytics
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Question pipeline insights and performance metrics
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {/* Date range selector */}
            <div className="flex gap-1 glass rounded-xl p-1">
              {dateRangeOptions.map(({ label, value }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setDateRange(value)}
                  data-ocid={`daterange-${value}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-display font-medium transition-smooth ${
                    dateRange === value
                      ? "gradient-primary text-white shadow-glow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <GlassButton
              variant="secondary"
              size="sm"
              onClick={handleExportCSV}
              data-ocid="export-csv-btn"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </GlassButton>
          </div>
        </div>

        {/* ── Summary stat cards ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {summaryCards.map((card) => (
            <GlassCard
              key={card.label}
              className="p-4"
              data-ocid={`analytics-stat-${card.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div
                className={`h-9 w-9 rounded-xl ${card.bg} flex items-center justify-center mb-3`}
              >
                <card.icon className={`h-4 w-4 ${card.color}`} />
              </div>
              <p
                className={`font-display font-bold text-xl leading-none ${card.color}`}
              >
                {card.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{card.label}</p>
            </GlassCard>
          ))}
        </div>

        {/* ── Subject distribution ── */}
        <div>
          <h2 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Subject Distribution
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {subjectDistribution.map((s) => {
              const radius = 36;
              const circ = 2 * Math.PI * radius;
              const offset = circ - (s.pct / 100) * circ;
              return (
                <GlassCard
                  key={s.name}
                  className="p-5 flex items-center gap-4"
                  data-ocid={`subject-dist-${s.name.toLowerCase()}`}
                >
                  {/* Donut */}
                  <div className="shrink-0">
                    <svg
                      width="88"
                      height="88"
                      viewBox="0 0 88 88"
                      className="-rotate-90"
                      aria-label={`${s.name} ${s.pct}% of questions`}
                      role="img"
                    >
                      <title>{`${s.name}: ${s.pct}% of all questions`}</title>
                      <circle
                        cx="44"
                        cy="44"
                        r={radius}
                        fill="none"
                        stroke="currentColor"
                        className="text-muted/30"
                        strokeWidth="8"
                      />
                      <circle
                        cx="44"
                        cy="44"
                        r={radius}
                        fill="none"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circ}
                        strokeDashoffset={offset}
                        className={`transition-all duration-700 ${s.textColor}`}
                        style={{ stroke: "currentColor" }}
                      />
                    </svg>
                    <div className="relative -mt-16 flex items-center justify-center h-[4.5rem]">
                      <span
                        className={`font-display font-bold text-base ${s.textColor}`}
                      >
                        {s.pct}%
                      </span>
                    </div>
                  </div>
                  <div>
                    <p
                      className={`font-display font-bold text-sm ${s.textColor}`}
                    >
                      {s.name}
                    </p>
                    <p className="text-2xl font-display font-bold text-foreground mt-0.5">
                      {s.count}
                    </p>
                    <p className="text-xs text-muted-foreground">questions</p>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* ── Approval trend bar chart ── */}
        <GlassCard variant="lg" className="p-6">
          <h2 className="font-display font-semibold text-foreground mb-6 flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-primary" />
            Approval Rate Trend
          </h2>
          <div className="overflow-x-auto">
            <div
              className="flex items-end gap-4 min-w-max pb-2"
              style={{ minHeight: "160px" }}
            >
              {weekly.map((w) => {
                const total = w.approved + w.rejected + w.pending;
                const totalPct = (total / maxBar) * 100;
                const approvedPct = total > 0 ? (w.approved / total) * 100 : 0;
                const rejectedPct = total > 0 ? (w.rejected / total) * 100 : 0;
                const pendingPct = total > 0 ? (w.pending / total) * 100 : 0;
                return (
                  <div
                    key={w.week}
                    className="flex flex-col items-center gap-2"
                    style={{ width: "64px" }}
                  >
                    <div
                      className="flex flex-col justify-end w-10 rounded-t-lg overflow-hidden"
                      style={{
                        height: `${(totalPct / 100) * 140}px`,
                        minHeight: "8px",
                      }}
                    >
                      <div
                        style={{ height: `${pendingPct}%` }}
                        className="bg-amber-400/70 w-full"
                        title={`Pending: ${w.pending} questions`}
                      />
                      <div
                        style={{ height: `${rejectedPct}%` }}
                        className="bg-red-400/70 w-full"
                        title={`Rejected: ${w.rejected} questions`}
                      />
                      <div
                        style={{ height: `${approvedPct}%` }}
                        className="bg-emerald-400/80 w-full"
                        title={`Approved: ${w.approved} questions`}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground font-display">
                      {w.week}
                    </span>
                    <span className="text-xs font-bold text-foreground">
                      {total}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Legend */}
          <div className="flex items-center gap-5 mt-4 flex-wrap">
            {[
              { color: "bg-emerald-400/80", label: "Approved" },
              { color: "bg-red-400/70", label: "Rejected" },
              { color: "bg-amber-400/70", label: "Pending" },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className={`h-3 w-3 rounded-sm ${color}`} />
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* ── Top topics + Activity feed ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Top 10 topics — horizontal bar chart */}
          <GlassCard variant="lg" className="p-6 lg:col-span-3">
            <h2 className="font-display font-semibold text-foreground mb-5 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              Top Topics by Question Count
            </h2>
            <div className="space-y-3">
              {topTopics.map((t, i) => {
                const pct = Math.round((t.count / maxTopicCount) * 100);
                const colorClass =
                  subjectTopicColor[t.subject] ?? "bg-primary/15 text-primary";
                return (
                  <div key={t.topic} className="flex items-center gap-3">
                    <span className="text-xs font-mono text-muted-foreground w-5 text-right shrink-0">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`text-xs px-1.5 py-0.5 rounded font-medium shrink-0 ${colorClass}`}
                          >
                            {t.subject.slice(0, 4)}
                          </span>
                          <span className="text-xs text-foreground truncate">
                            {t.topic}
                          </span>
                        </div>
                        <span className="text-xs font-display font-bold text-primary ml-2 shrink-0">
                          {t.count}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-muted/30 rounded-full overflow-hidden">
                        <div
                          className="h-full gradient-primary rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* Recent Activity */}
          <GlassCard variant="lg" className="p-6 lg:col-span-2">
            <h2 className="font-display font-semibold text-foreground mb-5 flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              Recent Activity
            </h2>
            <div className="space-y-3 max-h-[400px] overflow-y-auto scrollbar-thin pr-1">
              {activityFeed.map((item, i) => {
                const Icon = activityIcon[item.action];
                const iconColor = activityIconColor[item.action];
                const borderColor = activityColor[item.action];
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-3"
                    style={
                      { animationDelay: `${i * 50}ms` } as React.CSSProperties
                    }
                  >
                    <div
                      className={`h-7 w-7 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${borderColor}`}
                    >
                      <Icon className={`h-3.5 w-3.5 ${iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-foreground leading-snug">
                        {item.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {item.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </AdminLayout>
  );
}
