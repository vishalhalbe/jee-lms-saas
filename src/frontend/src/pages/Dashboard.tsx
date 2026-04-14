import { Badge } from "@/components/ui/GlassBadge";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { mockUser, pyqQuestions, subjects, topics } from "@/data/mockData";
import { StudentLayout } from "@/layouts/StudentLayout";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  Flame,
  Star,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";

const highYieldTopics = topics.filter((t) => t.isHighYield).slice(0, 6);
const recentPYQs = pyqQuestions.slice(0, 4);

const today = new Date();
const dateString = today.toLocaleDateString("en-IN", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const WEEK_DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const completedDayIndices = [0, 1, 2, 3, 4];

// ─── Stat card with large number hierarchy ───────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  unit,
  color,
  bg,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  unit: string;
  color: string;
  bg: string;
  delay: number;
}) {
  return (
    <GlassCard
      className="p-5 animate-slide-up"
      hover
      style={{ animationDelay: `${delay}s` } as React.CSSProperties}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className={`h-10 w-10 rounded-xl ${bg} flex items-center justify-center`}
        >
          <Icon className={`h-5 w-5 ${color}`} />
        </div>
        <span
          className={`text-xs font-display font-semibold ${color} uppercase tracking-wide`}
        >
          {label}
        </span>
      </div>
      <div className="flex items-baseline gap-1.5 mt-1">
        <span
          className={`font-display font-bold text-3xl leading-none ${color}`}
        >
          {value}
        </span>
        <span className="text-xs text-muted-foreground pb-0.5">{unit}</span>
      </div>
    </GlassCard>
  );
}

// ─── Subject card ────────────────────────────────────────────────────────────
function SubjectCard({
  subject,
  index,
}: {
  subject: (typeof subjects)[0];
  index: number;
}) {
  return (
    <GlassCard
      hover
      className="p-5 animate-slide-up flex flex-col gap-3"
      style={{ animationDelay: `${0.1 + index * 0.1}s` } as React.CSSProperties}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">{subject.icon}</span>
          <span className="font-display font-semibold text-foreground">
            {subject.name}
          </span>
        </div>
        <span className="font-display font-bold text-xl gradient-text">
          {subject.completion}%
        </span>
      </div>
      <ProgressBar value={subject.completion} variant="gradient" />
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          {subject.completedTopics}/{subject.topicCount} topics
        </p>
        <p className="text-xs font-display font-medium text-muted-foreground">
          {subject.completion < 50
            ? "In progress"
            : subject.completion < 80
              ? "On track"
              : "Almost done"}
        </p>
      </div>
    </GlassCard>
  );
}

// ─── High-yield topic card ───────────────────────────────────────────────────
function HighYieldTopicCard({
  topic,
  index,
}: {
  topic: (typeof topics)[0];
  index: number;
}) {
  return (
    <GlassCard
      hover
      className="p-4 animate-slide-up flex flex-col gap-2"
      style={
        { animationDelay: `${0.15 + index * 0.08}s` } as React.CSSProperties
      }
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1.5 min-w-0">
          <Badge variant="high-yield">
            <Star className="h-3 w-3" />⚡ High Yield
          </Badge>
          <h3 className="font-display font-semibold text-sm text-foreground leading-snug truncate">
            {topic.name}
          </h3>
        </div>
        <Badge
          variant="subject"
          subject={topic.subject as "physics" | "chemistry" | "mathematics"}
          className="shrink-0"
        >
          {topic.subject === "physics"
            ? "⚡"
            : topic.subject === "chemistry"
              ? "🧪"
              : "∑"}
        </Badge>
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2">
        {topic.description}
      </p>
      <div className="mt-auto pt-1.5">
        <ProgressBar value={topic.completion} variant="thin" />
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-xs font-display font-semibold text-muted-foreground">
            {topic.completion}% done
          </span>
          <span className="text-xs text-muted-foreground">
            {topic.questionCount} Qs
          </span>
        </div>
      </div>
    </GlassCard>
  );
}

// ─── PYQ card ────────────────────────────────────────────────────────────────
function PYQCard({ q }: { q: (typeof pyqQuestions)[0] }) {
  return (
    <Link to="/practice">
      <GlassCard
        hover
        className="p-4 h-full flex flex-col gap-3 cursor-pointer group"
        data-ocid="pyq-card"
      >
        <div className="flex items-center gap-2 flex-wrap">
          <Badge
            variant="subject"
            subject={
              q.subject.toLowerCase() as "physics" | "chemistry" | "mathematics"
            }
          >
            {q.subject === "Physics"
              ? "⚡"
              : q.subject === "Chemistry"
                ? "🧪"
                : "∑"}{" "}
            {q.subject}
          </Badge>
          <Badge variant="difficulty" difficulty={q.difficulty}>
            {q.difficulty}
          </Badge>
          <Badge variant="year">JEE {q.year}</Badge>
        </div>
        <p className="text-sm text-foreground line-clamp-3 flex-1">
          {q.questionText}
        </p>
        <div className="flex items-center justify-between pt-2 border-t border-border/20">
          <span className="text-xs text-muted-foreground truncate">
            {q.topic}
          </span>
          <span className="text-xs text-primary group-hover:text-primary/80 flex items-center gap-1 transition-smooth shrink-0">
            Solve <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </GlassCard>
    </Link>
  );
}

export default function Dashboard() {
  const stats = [
    {
      icon: Flame,
      label: "Streak",
      value: String(mockUser.streak),
      unit: "days 🔥",
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      delay: 0.1,
    },
    {
      icon: BookOpen,
      label: "Modules",
      value: String(mockUser.modulesCompleted),
      unit: `/ ${mockUser.totalModules}`,
      color: "text-accent",
      bg: "bg-accent/10",
      delay: 0.15,
    },
    {
      icon: TrendingUp,
      label: "Mock Tests",
      value: String(mockUser.mockTestsTaken),
      unit: "taken",
      color: "text-primary",
      bg: "bg-primary/10",
      delay: 0.2,
    },
    {
      icon: Trophy,
      label: "Rank",
      value: "#4",
      unit: "nationwide",
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      delay: 0.25,
    },
  ];

  return (
    <StudentLayout>
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* ── Welcome Banner ── */}
        <div className="animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground">
                Hey{" "}
                <span className="gradient-text">
                  {mockUser.name.split(" ")[0]}
                </span>
                ! 👋
              </h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Keep up the great work — you're making solid progress!
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground glass px-3 py-2 rounded-lg self-start sm:self-auto">
              <CalendarDays className="h-3.5 w-3.5 text-primary" />
              <span>{dateString}</span>
            </div>
          </div>
        </div>

        {/* ── Stats Row ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        {/* ── Subject Progress + Streak ── */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up"
          style={{ animationDelay: "0.2s" } as React.CSSProperties}
        >
          {/* Subject Progress */}
          <GlassCard variant="lg" className="p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-semibold text-lg text-foreground">
                Your JEE Journey
              </h2>
              <Link
                to="/topics"
                className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-smooth"
              >
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="space-y-5">
              {subjects.map((subject) => (
                <div key={subject.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{subject.icon}</span>
                      <span className="font-display font-medium text-foreground">
                        {subject.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground hidden sm:block">
                        {subject.completedTopics}/{subject.topicCount} topics
                      </span>
                      <span className="text-sm font-display font-bold gradient-text">
                        {subject.completion}%
                      </span>
                    </div>
                  </div>
                  <ProgressBar value={subject.completion} variant="gradient" />
                </div>
              ))}
            </div>

            {/* Stats summary */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-border/20">
              {[
                {
                  label: "Modules Done",
                  value: `${mockUser.modulesCompleted}/${mockUser.totalModules}`,
                },
                {
                  label: "Mock Tests",
                  value: String(mockUser.mockTestsTaken),
                },
                { label: "Streak 🔥", value: `${mockUser.streak}d` },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p className="font-display font-bold text-xl gradient-text">
                    {value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <Link to="/practice">
                <GlassButton
                  variant="primary"
                  size="sm"
                  className="w-full"
                  data-ocid="practice-cta"
                >
                  <BookOpen className="h-4 w-4" />
                  Practice PYQs
                </GlassButton>
              </Link>
              <Link to="/topics">
                <GlassButton
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  data-ocid="topics-cta"
                >
                  <TrendingUp className="h-4 w-4" />
                  Explore Topics
                </GlassButton>
              </Link>
            </div>
          </GlassCard>

          {/* Streak + Upcoming */}
          <div className="space-y-4">
            {/* Streak card */}
            <GlassCard className="p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-28 h-28 bg-orange-500/10 rounded-bl-3xl blur-2xl pointer-events-none" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-2xl bg-orange-500/15 border border-orange-500/25 flex items-center justify-center">
                    <Flame className="h-7 w-7 text-orange-400 animate-pulse-glow" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-display">
                      Daily Streak
                    </p>
                    <p className="font-display font-bold text-3xl text-orange-400 leading-tight">
                      {mockUser.streak}
                      <span className="text-base ml-1 text-orange-300/80">
                        days 🔥
                      </span>
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-3">
                  Don't break it! Study for at least 30 minutes today to keep
                  your streak alive.
                </p>

                {/* Weekly calendar */}
                <div className="space-y-1.5">
                  <p className="text-xs text-muted-foreground font-display">
                    Last 7 days
                  </p>
                  <div className="flex gap-1">
                    {WEEK_DAYS.map((day, i) => {
                      const completed = completedDayIndices.includes(i);
                      const isToday = i === 5;
                      const dayKey = `day-${i}-${day}`;
                      return (
                        <div
                          key={dayKey}
                          className="flex-1 flex flex-col items-center gap-1"
                        >
                          <div
                            className={`w-full aspect-square rounded-lg flex items-center justify-center transition-smooth ${
                              completed
                                ? "bg-orange-400/30 border border-orange-400/50"
                                : isToday
                                  ? "bg-orange-400/10 border border-orange-400/30 border-dashed"
                                  : "bg-muted/20 border border-border/20"
                            }`}
                          >
                            {completed && (
                              <div className="h-2 w-2 rounded-full bg-orange-400" />
                            )}
                          </div>
                          <span className="text-[10px] text-muted-foreground font-display">
                            {day}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <p className="text-xs text-amber-400/80 mt-3 font-display font-medium">
                  🏆 5/7 days this week — Great work!
                </p>
              </div>
            </GlassCard>

            {/* Upcoming */}
            <GlassCard className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-primary" />
                <h3 className="font-display font-semibold text-sm text-foreground">
                  Upcoming
                </h3>
              </div>
              <div className="space-y-2">
                {[
                  {
                    label: "Live Doubt Class",
                    sub: "Teacher · 10 min",
                    icon: "🎓",
                    accent: "border-l-primary/50",
                  },
                  {
                    label: "Next Mock Test",
                    sub: "In 2h 33m 40s",
                    icon: "📝",
                    accent: "border-l-accent/50",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-3 p-2.5 glass-sm rounded-lg border-l-2 ${item.accent}`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {item.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>

        {/* ── Subject Cards Grid ── */}
        <div
          className="animate-slide-up"
          style={{ animationDelay: "0.25s" } as React.CSSProperties}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-lg text-foreground">
              Subject Overview
            </h2>
            <Link
              to="/topics"
              className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-smooth"
            >
              All topics <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {subjects.map((subject, i) => (
              <SubjectCard key={subject.id} subject={subject} index={i} />
            ))}
          </div>
        </div>

        {/* ── High-Yield Topics ── */}
        <div
          className="animate-slide-up"
          style={{ animationDelay: "0.3s" } as React.CSSProperties}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display font-semibold text-lg text-foreground">
                ⚡ High-Yield Topics (80/20)
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Focus on these for maximum score impact
              </p>
            </div>
            <Link
              to="/topics"
              className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-smooth"
            >
              All topics <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {highYieldTopics.map((topic, i) => (
              <HighYieldTopicCard key={topic.id} topic={topic} index={i} />
            ))}
          </div>
        </div>

        {/* ── Recent PYQs ── */}
        <div
          className="animate-slide-up"
          style={{ animationDelay: "0.35s" } as React.CSSProperties}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-lg text-foreground">
              Recent PYQs
            </h2>
            <Link
              to="/practice"
              className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-smooth"
              data-ocid="practice-more-link"
            >
              Practice more <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentPYQs.map((q) => (
              <PYQCard key={q.id} q={q} />
            ))}
          </div>
        </div>

        {/* ── Quick Practice CTA ── */}
        <GlassCard
          className="p-6 gradient-hero animate-fade-in border border-primary/20 shadow-[0_0_40px_oklch(0.68_0.25_280/0.12)]"
          style={{ animationDelay: "0.4s" } as React.CSSProperties}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-xl text-foreground">
                Ready to practice? 🎯
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Attempt full PYQ sessions with AI trick solutions to boost your
                score.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <Link to="/practice">
                <GlassButton variant="primary" data-ocid="start-practice-cta">
                  <Zap className="h-4 w-4" />
                  Start Practice
                </GlassButton>
              </Link>
              <Link to="/topics">
                <GlassButton variant="secondary">
                  <BookOpen className="h-4 w-4" />
                  Browse Topics
                </GlassButton>
              </Link>
            </div>
          </div>
        </GlassCard>
      </div>
    </StudentLayout>
  );
}
