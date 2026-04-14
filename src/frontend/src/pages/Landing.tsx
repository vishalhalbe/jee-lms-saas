import { Badge } from "@/components/ui/GlassBadge";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { pricingPlans, subjects } from "@/data/mockData";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle,
  ChevronRight,
  Flame,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Trick Solutions",
    description:
      "Instant shortcut methods and mnemonics for every JEE question — powered by analysis of top ranker strategies across 20 years.",
    color: "text-primary",
    bg: "bg-primary/10",
    glow: "shadow-[0_0_20px_oklch(0.68_0.25_280/0.2)] group-hover:shadow-[0_0_30px_oklch(0.68_0.25_280/0.35)]",
  },
  {
    icon: Sparkles,
    title: "80/20 High-Yield Topics",
    description:
      "Our AI identifies the 20% of topics that appear in 80% of JEE papers. Stop studying everything — focus on what counts.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    glow: "shadow-[0_0_20px_oklch(0.75_0.2_80/0.2)] group-hover:shadow-[0_0_28px_oklch(0.75_0.2_80/0.3)]",
  },
  {
    icon: BookOpen,
    title: "20-Year PYQ Archive",
    description:
      "2,000+ previous year questions from 2004–2024. Filter by subject, topic, year, and difficulty for hyper-targeted practice.",
    color: "text-accent",
    bg: "bg-accent/10",
    glow: "shadow-[0_0_20px_oklch(0.72_0.2_180/0.2)] group-hover:shadow-[0_0_28px_oklch(0.72_0.2_180/0.3)]",
  },
  {
    icon: TrendingUp,
    title: "Smart Progress Tracking",
    description:
      "Visual subject-wise progress with detailed analytics showing your mastery level, weak zones, and study velocity.",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    glow: "group-hover:shadow-[0_0_24px_oklch(0.65_0.22_290/0.25)]",
  },
  {
    icon: Trophy,
    title: "Live Leaderboard",
    description:
      "Compete with thousands of JEE aspirants nationwide. Real-time rank tracking that drives consistent motivation.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    glow: "group-hover:shadow-[0_0_24px_oklch(0.75_0.2_80/0.25)]",
  },
  {
    icon: Shield,
    title: "Mock Test Engine",
    description:
      "Full-length JEE mock tests with auto-analysis, time tracking, and personalized weak area diagnosis.",
    color: "text-green-400",
    bg: "bg-green-400/10",
    glow: "group-hover:shadow-[0_0_24px_oklch(0.7_0.22_145/0.25)]",
  },
];

const stats = [
  { value: "2,000+", label: "PYQ Questions", icon: BookOpen },
  { value: "50,000+", label: "Active Students", icon: Trophy },
  { value: "20 Years", label: "Question Archive", icon: Flame },
  { value: "98%", label: "Accuracy Rate", icon: Star },
];

const testimonials = [
  {
    name: "Priya Patel",
    rank: "AIR 47",
    avatar: "PP",
    color: "from-violet-500 to-purple-600",
    text: "The AI trick solutions saved me hours every week. I cracked mechanics in just 3 days with the 80/20 focus.",
  },
  {
    name: "Rahul Singh",
    rank: "AIR 132",
    avatar: "RS",
    color: "from-cyan-500 to-teal-600",
    text: "PYQ archive is insane — 20 years of questions with trick solutions. My mock test scores jumped 40 marks in a month.",
  },
  {
    name: "Kavya Reddy",
    rank: "AIR 89",
    avatar: "KR",
    color: "from-indigo-500 to-blue-600",
    text: "The leaderboard kept me hooked. Competing with top students daily pushed me to study 3 extra hours every day.",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <header
        className="fixed top-0 left-0 right-0 z-40 glass-nav"
        data-ocid="nav"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center shadow-[0_0_12px_oklch(0.68_0.25_280/0.4)]">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg gradient-text">
              JEE Prep
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            {["Features", "Pricing"].map((item) => (
              <button
                type="button"
                key={item}
                onClick={() =>
                  document
                    .getElementById(item.toLowerCase())
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-sm font-display text-muted-foreground hover:text-foreground transition-colors hover:text-glow"
              >
                {item}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-display text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
              data-ocid="nav-login"
            >
              Sign In
            </Link>
            <Link to="/signup" data-ocid="nav-signup">
              <GlassButton variant="primary" size="sm">
                Start Free
                <ChevronRight className="h-4 w-4" />
              </GlassButton>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-16 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-[100px] animate-pulse-glow pointer-events-none" />
        <div className="absolute bottom-20 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px] animate-float pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-violet-600/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-sm text-muted-foreground mb-8 animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
            <span>India's #1 AI-powered JEE preparation platform</span>
            <Star className="h-3.5 w-3.5 text-amber-400 ml-1" />
          </div>

          <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight mb-6 animate-slide-up">
            Crack JEE with{" "}
            <span className="gradient-text text-glow">AI-Powered</span>
            <br />
            <span className="text-foreground">Precision</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in leading-relaxed">
            Master 80/20 high-yield topics with AI trick solutions, 20-year PYQ
            archive, and smart progress tracking built for top rankers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up">
            <Link to="/signup" data-ocid="hero-cta-signup">
              <GlassButton
                variant="primary"
                size="lg"
                className="w-full sm:w-auto min-w-[180px] shadow-[0_0_28px_oklch(0.68_0.25_280/0.4)] hover:shadow-[0_0_40px_oklch(0.68_0.25_280/0.6)]"
              >
                Start for Free
                <ArrowRight className="h-5 w-5" />
              </GlassButton>
            </Link>
            <Link to="/login" data-ocid="hero-cta-login">
              <GlassButton
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto min-w-[180px]"
              >
                Sign In
              </GlassButton>
            </Link>
          </div>

          {/* Hero preview card */}
          <GlassCard
            variant="elevated"
            className="max-w-sm mx-auto p-6 animate-slide-up text-left shadow-[0_8px_60px_oklch(0.68_0.25_280/0.18)] gradient-border"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-display font-semibold text-foreground">
                Your JEE Journey
              </p>
              <Badge variant="streak">🔥 14 Day Streak</Badge>
            </div>
            <div className="space-y-3.5">
              {subjects.map((sub) => (
                <div key={sub.id}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-foreground font-medium flex items-center gap-1.5">
                      <span>{sub.icon}</span> {sub.name}
                    </span>
                    <span className="text-muted-foreground text-xs font-display font-semibold">
                      {sub.completion}%
                    </span>
                  </div>
                  <ProgressBar value={sub.completion} />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-border/20">
              {[
                { label: "Modules Done", value: "125/200" },
                { label: "Mock Tests", value: "15" },
                { label: "Streak 🔥", value: "14 Days" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-base font-display font-bold gradient-text-cyan">
                    {stat.value}
                  </p>
                  <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-14 px-4 border-y border-border/10 bg-card/30">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group">
              <p className="text-3xl md:text-4xl font-display font-bold gradient-text mb-1 group-hover:text-glow transition-smooth">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="high-yield" className="mb-4">
              ✦ Platform Features
            </Badge>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
              Everything you need to{" "}
              <span className="gradient-text">crack JEE</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              A complete ecosystem built by toppers, for future toppers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <GlassCard
                key={feature.title}
                hover
                className={`p-6 group transition-smooth hover:-translate-y-1 ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <div
                  className={`h-11 w-11 rounded-xl ${feature.bg} flex items-center justify-center mb-4 ${feature.color} ${feature.glow} transition-smooth`}
                >
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2 text-base">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-20 px-4 sm:px-6 border-t border-border/10 bg-card/20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-3">
              Trusted by <span className="gradient-text">top rankers</span>
            </h2>
            <p className="text-muted-foreground">
              What JEE toppers say about their preparation journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <GlassCard
                key={t.name}
                className="p-6 hover:border-primary/25 transition-smooth"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`h-10 w-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-sm font-display font-bold text-white shadow-[0_0_12px_oklch(0.65_0.25_280/0.3)] shrink-0`}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">
                      {t.name}
                    </p>
                    <Badge variant="pro" className="mt-0.5">
                      {t.rank}
                    </Badge>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="h-3.5 w-3.5 text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed italic">
                  "{t.text}"
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="py-24 px-4 sm:px-6 border-t border-border/10"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="pro" className="mb-4">
              💎 Pricing Plans
            </Badge>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
              Simple, transparent <span className="gradient-text">pricing</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Start free. Upgrade when you're ready to go all-in.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {pricingPlans.map((plan) => (
              <GlassCard
                key={plan.id}
                variant={plan.highlighted ? "elevated" : "default"}
                className={`p-8 relative transition-smooth ${
                  plan.highlighted
                    ? "gradient-border shadow-[0_0_60px_oklch(0.68_0.25_280/0.25),0_0_120px_oklch(0.68_0.25_280/0.1)] border-primary/40 hover:shadow-[0_0_80px_oklch(0.68_0.25_280/0.35)]"
                    : "hover:border-border/40"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <span className="gradient-primary text-white text-xs font-display font-bold px-5 py-1.5 rounded-full shadow-[0_0_18px_oklch(0.68_0.25_280/0.55)]">
                      ✦ Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-7">
                  <p className="font-display font-semibold text-muted-foreground text-sm mb-2 uppercase tracking-wide">
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span
                      className={`font-display font-bold text-5xl ${plan.highlighted ? "gradient-text" : "text-foreground"}`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      /{plan.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <CheckCircle
                        className={`h-4 w-4 shrink-0 mt-0.5 ${plan.highlighted ? "text-primary" : "text-accent"}`}
                      />
                      {f}
                    </li>
                  ))}
                  {plan.limitations.map((l) => (
                    <li
                      key={l}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground/40 line-through"
                    >
                      <span className="h-4 w-4 shrink-0 mt-0.5 inline-block text-center text-xs">
                        ✕
                      </span>
                      {l}
                    </li>
                  ))}
                </ul>

                <Link
                  to={plan.highlighted ? "/subscription" : "/signup"}
                  data-ocid={`pricing-cta-${plan.id}`}
                >
                  <GlassButton
                    variant={plan.highlighted ? "primary" : "secondary"}
                    size="lg"
                    className={`w-full ${plan.highlighted ? "shadow-[0_0_20px_oklch(0.68_0.25_280/0.35)] hover:shadow-[0_0_30px_oklch(0.68_0.25_280/0.5)]" : ""}`}
                  >
                    {plan.cta}
                    {plan.highlighted && <ArrowRight className="h-4 w-4" />}
                  </GlassButton>
                </Link>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 border-t border-border/10 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-60 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
            Ready to start your{" "}
            <span className="gradient-text">JEE journey?</span>
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join 50,000+ students already preparing smarter with JEE Prep. No
            credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup" data-ocid="final-cta-signup">
              <GlassButton
                variant="primary"
                size="lg"
                className="min-w-[200px] shadow-[0_0_24px_oklch(0.68_0.25_280/0.35)] hover:shadow-[0_0_36px_oklch(0.68_0.25_280/0.5)]"
              >
                Create Free Account
                <ArrowRight className="h-5 w-5" />
              </GlassButton>
            </Link>
            <Link to="/dashboard" data-ocid="final-cta-demo">
              <GlassButton variant="ghost" size="lg">
                Explore Demo →
              </GlassButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-nav border-t border-border/10 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg gradient-primary flex items-center justify-center">
              <Zap className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-display font-bold gradient-text">
              JEE Prep
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <button
              type="button"
              className="hover:text-foreground transition-colors"
            >
              Privacy
            </button>
            <button
              type="button"
              className="hover:text-foreground transition-colors"
            >
              Terms
            </button>
            <Link
              to="/admin"
              className="hover:text-foreground transition-colors"
            >
              Admin
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
