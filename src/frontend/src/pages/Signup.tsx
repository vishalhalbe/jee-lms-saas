import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const benefits = [
  "Access 100 PYQs absolutely free",
  "AI trick solutions for every question",
  "Track progress across Physics, Chemistry, Maths",
  "Daily streak tracker and live leaderboard",
  "No credit card required — ever",
];

const proofStats = [
  { value: "50K+", label: "Students" },
  { value: "98%", label: "Accuracy" },
  { value: "20 Yrs", label: "PYQ Archive" },
];

function getPasswordStrength(pwd: string): {
  level: 0 | 1 | 2 | 3;
  label: string;
  color: string;
} {
  if (!pwd) return { level: 0, label: "", color: "" };
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
  if (/\d/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  if (score <= 1) return { level: 1, label: "Weak", color: "bg-destructive" };
  if (score <= 2) return { level: 2, label: "Fair", color: "bg-amber-400" };
  return { level: 3, label: "Strong", color: "bg-accent" };
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
  terms?: string;
}

export default function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);

  const strength = getPasswordStrength(password);

  function validate(): boolean {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Full name is required.";
    if (!email.trim()) next.email = "Email is required.";
    else if (!validateEmail(email)) next.email = "Enter a valid email address.";
    if (!password) next.password = "Password is required.";
    else if (password.length < 8)
      next.password = "Password must be at least 8 characters.";
    if (!confirm) next.confirm = "Please confirm your password.";
    else if (confirm !== password) next.confirm = "Passwords do not match.";
    if (!agreed) next.terms = "You must accept the terms to continue.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 900);
  }

  function handleTermsClick() {
    toast.info("Terms of Service — coming soon.");
  }

  function clearError(field: keyof FieldErrors) {
    setErrors((p) => ({ ...p, [field]: undefined }));
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-primary/15 blur-[100px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-accent/10 blur-[80px] animate-float pointer-events-none" />
      <div className="absolute top-10 left-10 w-48 h-48 rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />

      <div className="w-full max-w-4xl relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left — benefits panel */}
        <div className="hidden md:block space-y-8 animate-fade-in">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shadow-[0_0_20px_oklch(0.68_0.25_280/0.5)]">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="font-display font-bold text-2xl gradient-text">
              JEE Prep
            </span>
          </Link>

          <div>
            <h1 className="font-display font-bold text-4xl leading-tight mb-3">
              Start your journey to <span className="gradient-text">IIT</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Join 50,000+ students preparing smarter with AI-powered insights
              and 20 years of JEE previous year questions.
            </p>
          </div>

          <ul className="space-y-3.5">
            {benefits.map((b) => (
              <li
                key={b}
                className="flex items-center gap-3 text-sm text-foreground"
              >
                <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                {b}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6 pt-2">
            {proofStats.map((s) => (
              <div key={s.label}>
                <p className="font-display font-bold text-xl gradient-text">
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          <GlassCard className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-xs font-display font-bold text-white">
                PP
              </div>
              <div>
                <p className="text-sm font-display font-semibold text-foreground">
                  Priya Patel
                </p>
                <p className="text-xs text-accent">AIR 47 · JEE 2024</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground italic leading-relaxed">
              "JEE Prep's AI trick solutions saved me 30+ hours of studying. The
              80/20 topic focus is a complete game-changer."
            </p>
          </GlassCard>
        </div>

        {/* Right — Form */}
        <div className="animate-slide-up">
          <Link
            to="/"
            className="flex items-center justify-center gap-2.5 mb-6 md:hidden"
          >
            <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center shadow-[0_0_16px_oklch(0.68_0.25_280/0.5)]">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="font-display font-bold text-xl gradient-text">
              JEE Prep
            </span>
          </Link>

          <GlassCard
            variant="elevated"
            className="p-6 sm:p-8 shadow-[0_8px_60px_oklch(0.68_0.25_280/0.12)] gradient-border"
          >
            <div className="mb-7">
              <h2 className="font-display font-bold text-2xl text-foreground mb-1.5">
                Create your account
              </h2>
              <p className="text-muted-foreground text-sm">
                Free forever · No credit card needed
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              {/* Full Name */}
              <div>
                <label
                  htmlFor="signup-name"
                  className="block text-sm font-display font-medium text-foreground mb-1.5"
                >
                  Full name
                </label>
                <div className="relative">
                  <User
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${errors.name ? "text-destructive" : "text-muted-foreground"}`}
                  />
                  <input
                    id="signup-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError("name");
                    }}
                    placeholder="Arjun Sharma"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={
                      errors.name ? "signup-name-error" : undefined
                    }
                    className={`w-full h-11 pl-10 pr-4 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.name ? "ring-2 ring-destructive/60 border-destructive/50" : "focus:ring-primary/40"}`}
                    data-ocid="signup-name"
                  />
                </div>
                {errors.name && (
                  <p
                    id="signup-name-error"
                    role="alert"
                    className="mt-1.5 text-xs text-destructive flex items-center gap-1"
                  >
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-sm font-display font-medium text-foreground mb-1.5"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${errors.email ? "text-destructive" : "text-muted-foreground"}`}
                  />
                  <input
                    id="signup-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError("email");
                    }}
                    placeholder="arjun@example.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={
                      errors.email ? "signup-email-error" : undefined
                    }
                    className={`w-full h-11 pl-10 pr-4 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.email ? "ring-2 ring-destructive/60 border-destructive/50" : "focus:ring-primary/40"}`}
                    data-ocid="signup-email"
                  />
                </div>
                {errors.email && (
                  <p
                    id="signup-email-error"
                    role="alert"
                    className="mt-1.5 text-xs text-destructive flex items-center gap-1"
                  >
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="signup-password"
                  className="block text-sm font-display font-medium text-foreground mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${errors.password ? "text-destructive" : "text-muted-foreground"}`}
                  />
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearError("password");
                    }}
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    aria-invalid={!!errors.password}
                    aria-describedby="signup-password-strength"
                    className={`w-full h-11 pl-10 pr-12 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.password ? "ring-2 ring-destructive/60 border-destructive/50" : "focus:ring-primary/40"}`}
                    data-ocid="signup-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 rounded"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {/* Strength bar */}
                {password && (
                  <div id="signup-password-strength" className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[1, 2, 3].map((lvl) => (
                        <div
                          key={lvl}
                          className={`h-1 flex-1 rounded-full transition-all duration-300 ${lvl <= strength.level ? strength.color : "bg-muted/40"}`}
                        />
                      ))}
                    </div>
                    <p
                      className={`text-xs font-display font-medium ${strength.level === 1 ? "text-destructive" : strength.level === 2 ? "text-amber-400" : "text-accent"}`}
                    >
                      {strength.label}
                    </p>
                  </div>
                )}
                {errors.password && (
                  <p
                    role="alert"
                    className="mt-1.5 text-xs text-destructive flex items-center gap-1"
                  >
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="signup-confirm"
                  className="block text-sm font-display font-medium text-foreground mb-1.5"
                >
                  Confirm password
                </label>
                <div className="relative">
                  <Lock
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${errors.confirm ? "text-destructive" : "text-muted-foreground"}`}
                  />
                  <input
                    id="signup-confirm"
                    type={showConfirm ? "text" : "password"}
                    value={confirm}
                    onChange={(e) => {
                      setConfirm(e.target.value);
                      clearError("confirm");
                    }}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    aria-invalid={!!errors.confirm}
                    aria-describedby={
                      errors.confirm ? "signup-confirm-error" : undefined
                    }
                    className={`w-full h-11 pl-10 pr-12 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.confirm ? "ring-2 ring-destructive/60 border-destructive/50" : confirm && confirm === password ? "ring-2 ring-accent/40" : "focus:ring-primary/40"}`}
                    data-ocid="signup-confirm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 rounded"
                    aria-label={
                      showConfirm
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirm ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.confirm && (
                  <p
                    id="signup-confirm-error"
                    role="alert"
                    className="mt-1.5 text-xs text-destructive flex items-center gap-1"
                  >
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />
                    {errors.confirm}
                  </p>
                )}
              </div>

              {/* Terms */}
              <div>
                <label
                  htmlFor="signup-terms"
                  className="flex items-start gap-2.5 cursor-pointer select-none group"
                >
                  <input
                    id="signup-terms"
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => {
                      setAgreed(e.target.checked);
                      clearError("terms");
                    }}
                    className="h-4 w-4 mt-0.5 rounded border-border/40 bg-muted/20 accent-primary shrink-0"
                    data-ocid="signup-terms"
                  />
                  <span className="text-xs text-muted-foreground leading-relaxed">
                    I agree to the{" "}
                    <button
                      type="button"
                      onClick={handleTermsClick}
                      className="text-primary/80 hover:text-primary underline-offset-2 hover:underline"
                    >
                      Terms of Service
                    </button>{" "}
                    and{" "}
                    <button
                      type="button"
                      onClick={handleTermsClick}
                      className="text-primary/80 hover:text-primary underline-offset-2 hover:underline"
                    >
                      Privacy Policy
                    </button>
                  </span>
                </label>
                {errors.terms && (
                  <p
                    role="alert"
                    className="mt-1.5 text-xs text-destructive flex items-center gap-1"
                  >
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />
                    {errors.terms}
                  </p>
                )}
              </div>

              <GlassButton
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                loading={loading}
                data-ocid="signup-submit"
              >
                {loading ? (
                  "Creating account…"
                ) : (
                  <>
                    Create Free Account
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </GlassButton>
            </form>

            <div className="mt-6 pt-6 border-t border-border/20 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-primary hover:text-primary/80 font-medium transition-colors"
                  data-ocid="signup-login-link"
                >
                  Sign in →
                </Link>
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
