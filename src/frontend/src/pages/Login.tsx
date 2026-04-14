import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, Lock, Mail, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

interface FieldErrors {
  email?: string;
  password?: string;
}

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const next: FieldErrors = {};
    if (!email.trim()) next.email = "Email is required.";
    else if (!validateEmail(email)) next.email = "Enter a valid email address.";
    if (!password) next.password = "Password is required.";
    else if (password.length < 6)
      next.password = "Password must be at least 6 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 900);
  }

  function handleForgotPassword() {
    toast.info("Password reset coming soon — check back shortly.");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-primary/20 blur-[100px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-accent/10 blur-[80px] animate-float pointer-events-none" />
      <div className="absolute top-3/4 left-3/4 w-48 h-48 rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 animate-slide-up">
        <Link
          to="/"
          className="flex items-center justify-center gap-2.5 mb-8 group"
        >
          <div className="h-11 w-11 rounded-xl gradient-primary flex items-center justify-center shadow-[0_0_20px_oklch(0.68_0.25_280/0.5)] group-hover:shadow-[0_0_30px_oklch(0.68_0.25_280/0.6)] transition-smooth">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="font-display font-bold text-2xl gradient-text">
            JEE Prep
          </span>
        </Link>

        <GlassCard
          variant="elevated"
          className="p-6 sm:p-8 shadow-[0_8px_60px_oklch(0.68_0.25_280/0.12)] gradient-border"
        >
          <div className="mb-7">
            <h1 className="font-display font-bold text-2xl text-foreground mb-1.5">
              Welcome back 👋
            </h1>
            <p className="text-muted-foreground text-sm">
              Sign in to continue your JEE preparation
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-display font-medium text-foreground mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${errors.email ? "text-destructive" : "text-muted-foreground"}`}
                />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="arjun@example.com"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={
                    errors.email ? "login-email-error" : undefined
                  }
                  className={`w-full h-11 pl-10 pr-4 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.email ? "ring-2 ring-destructive/60 border-destructive/50 focus:ring-destructive/60" : "focus:ring-primary/40"}`}
                  data-ocid="login-email"
                />
              </div>
              {errors.email && (
                <p
                  id="login-email-error"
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
                htmlFor="login-password"
                className="block text-sm font-display font-medium text-foreground mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${errors.password ? "text-destructive" : "text-muted-foreground"}`}
                />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password)
                      setErrors((p) => ({ ...p, password: undefined }));
                  }}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  aria-invalid={!!errors.password}
                  aria-describedby={
                    errors.password ? "login-password-error" : undefined
                  }
                  className={`w-full h-11 pl-10 pr-12 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.password ? "ring-2 ring-destructive/60 border-destructive/50 focus:ring-destructive/60" : "focus:ring-primary/40"}`}
                  data-ocid="login-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 rounded"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p
                  id="login-password-error"
                  role="alert"
                  className="mt-1.5 text-xs text-destructive flex items-center gap-1"
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-border/40 bg-muted/20 accent-primary"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                data-ocid="forgot-password-btn"
              >
                Forgot password?
              </button>
            </div>

            <GlassButton
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              loading={loading}
              data-ocid="login-submit"
            >
              {loading ? (
                "Signing in…"
              ) : (
                <>
                  Sign in
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </GlassButton>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/20" />
            </div>
            <div className="relative flex justify-center">
              <span
                className="px-3 text-xs text-muted-foreground"
                style={{ background: "oklch(0.16 0.03 265 / 0.9)" }}
              >
                or
              </span>
            </div>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-primary hover:text-primary/80 font-medium transition-colors"
                data-ocid="login-signup-link"
              >
                Sign up free →
              </Link>
            </p>
          </div>
        </GlassCard>

        <p className="text-center text-xs text-muted-foreground mt-5">
          By signing in, you agree to our{" "}
          <span className="text-primary/70">Terms</span> and{" "}
          <span className="text-primary/70">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}
