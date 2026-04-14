import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { Modal } from "@/components/ui/Modal";
import { ToastContainer, useToast } from "@/components/ui/Toast";
import { StudentLayout } from "@/layouts/StudentLayout";
import {
  Check,
  CheckCircle,
  CreditCard,
  Crown,
  Lock,
  Quote,
  Shield,
  Star,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

const MONTHLY_PRICE = 299;
const YEARLY_PRICE = 2499;
const YEARLY_MONTHLY_EQUIV = Math.round(YEARLY_PRICE / 12);

const FREE_FEATURES = [
  { text: "100 PYQs per month", included: true },
  { text: "Basic progress tracking", included: true },
  { text: "3 subjects overview", included: true },
  { text: "Daily streak tracking", included: true },
  { text: "AI trick solutions", included: false },
  { text: "Full 20-year PYQ archive", included: false },
  { text: "Unlimited mock tests", included: false },
  { text: "Priority doubt support", included: false },
];

const PRO_FEATURES = [
  { text: "Unlimited PYQs (2000+ archive)", included: true },
  { text: "AI Trick Solutions on every question", included: true },
  { text: "All topics + high-yield badges", included: true },
  { text: "Full leaderboard access", included: true },
  { text: "Unlimited mock test series", included: true },
  { text: "Advanced analytics & weak areas", included: true },
  { text: "Priority doubt resolution", included: true },
  { text: "Offline access", included: true },
];

const PRO_PERKS = [
  {
    icon: Zap,
    label: "AI Trick Solutions",
    desc: "Shortcut for every question",
  },
  { icon: Star, label: "2000+ PYQs", desc: "Full 20-year archive" },
  {
    icon: Shield,
    label: "Mock Test Engine",
    desc: "Unlimited full-length tests",
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Patel",
    college: "IIT Bombay, 2024",
    avatar: "PP",
    rating: 5,
    text: "The AI trick solutions saved me 15+ minutes per paper. I went from 94% to 99.2 percentile in just 3 months of Pro. Absolutely worth every rupee.",
    accentColor: "from-violet-500 to-purple-600",
  },
  {
    name: "Rahul Singh",
    college: "IIT Delhi, 2024",
    avatar: "RS",
    rating: 5,
    text: "The 20-year PYQ archive with topic tagging is insane. I could spot patterns across years and predict exactly what topics JEE would repeat. Cleared with AIR 342.",
    accentColor: "from-indigo-500 to-blue-600",
  },
  {
    name: "Kavya Reddy",
    college: "IIT Hyderabad, 2024",
    avatar: "KR",
    rating: 5,
    text: "As someone who struggled with Organic Chemistry, the high-yield badges helped me focus on what actually matters. The mock tests are eerily similar to the real exam.",
    accentColor: "from-cyan-500 to-teal-500",
  },
];

// ── Payment Modal ─────────────────────────────────────────────────────────────
interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  billingCycle: "monthly" | "yearly";
  onSuccess: () => void;
}

function PaymentModal({
  isOpen,
  onClose,
  billingCycle,
  onSuccess,
}: PaymentModalProps) {
  const price =
    billingCycle === "monthly"
      ? `₹${MONTHLY_PRICE}/month`
      : `₹${YEARLY_PRICE}/year`;
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  const formatCardNumber = (val: string) =>
    val
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2
      ? `${digits.slice(0, 2)}/${digits.slice(2)}`
      : digits;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPaid(true);
      setTimeout(() => {
        setPaid(false);
        setCardName("");
        setCardNumber("");
        setExpiry("");
        setCvv("");
        onSuccess();
        onClose();
      }, 1800);
    }, 1500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      {paid ? (
        <div className="flex flex-col items-center justify-center py-8 gap-5 text-center animate-fade-in">
          <div className="h-20 w-20 rounded-full gradient-primary flex items-center justify-center shadow-glow-lg animate-pulse-glow">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-foreground mb-1">
              You're Pro! 🎉
            </h2>
            <p className="text-muted-foreground text-sm">
              Your account has been upgraded. Welcome to the top!
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow-sm shrink-0">
              <Crown className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-foreground">
                Complete your upgrade
              </h2>
              <p className="text-sm text-muted-foreground">
                Pro Plan ·{" "}
                <span className="gradient-text font-semibold">{price}</span>
              </p>
            </div>
          </div>

          {/* What you get */}
          <div className="glass rounded-xl p-4 space-y-2">
            <p className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              You're unlocking
            </p>
            {[
              "Unlimited PYQs (2000+)",
              "AI Trick Solutions",
              "Unlimited Mock Tests",
              "All High-Yield Topics",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-foreground"
              >
                <CheckCircle className="h-3.5 w-3.5 text-accent shrink-0" />
                {item}
              </div>
            ))}
          </div>

          {/* Payment form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="card-name"
                className="block text-xs font-display font-medium text-muted-foreground mb-1.5 uppercase tracking-wide"
              >
                Name on card
              </label>
              <input
                id="card-name"
                type="text"
                placeholder="Arjun Sharma"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                required
                autoComplete="cc-name"
                className="w-full glass-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/50 transition-smooth"
                data-ocid="payment-name"
              />
            </div>

            <div>
              <label
                htmlFor="card-number"
                className="block text-xs font-display font-medium text-muted-foreground mb-1.5 uppercase tracking-wide"
              >
                Card number
              </label>
              <div className="relative">
                <input
                  id="card-number"
                  type="text"
                  placeholder="4242 4242 4242 4242"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(formatCardNumber(e.target.value))
                  }
                  required
                  inputMode="numeric"
                  autoComplete="cc-number"
                  maxLength={19}
                  className="w-full glass-input rounded-xl px-4 py-3 pr-12 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/50 transition-smooth font-mono tracking-widest"
                  data-ocid="payment-card-number"
                />
                <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50 pointer-events-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="card-expiry"
                  className="block text-xs font-display font-medium text-muted-foreground mb-1.5 uppercase tracking-wide"
                >
                  Expiry (MM/YY)
                </label>
                <input
                  id="card-expiry"
                  type="text"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  required
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  maxLength={5}
                  className="w-full glass-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/50 transition-smooth font-mono"
                  data-ocid="payment-expiry"
                />
              </div>
              <div>
                <label
                  htmlFor="card-cvv"
                  className="block text-xs font-display font-medium text-muted-foreground mb-1.5 uppercase tracking-wide"
                >
                  CVV
                </label>
                <input
                  id="card-cvv"
                  type="text"
                  placeholder="123"
                  value={cvv}
                  onChange={(e) =>
                    setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  required
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  maxLength={4}
                  className="w-full glass-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/50 transition-smooth font-mono"
                  data-ocid="payment-cvv"
                />
              </div>
            </div>

            <GlassButton
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={loading}
              data-ocid="payment-submit"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Complete Payment · {price}
                </span>
              )}
            </GlassButton>
          </form>

          <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
            <Lock className="h-3 w-3" />
            256-bit SSL · Cancel anytime · 7-day refund guarantee
          </p>
        </div>
      )}
    </Modal>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function Subscription() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [modalOpen, setModalOpen] = useState(false);
  const { toasts, addToast, dismissToast } = useToast();

  const currentPrice =
    billing === "monthly" ? `₹${MONTHLY_PRICE}` : `₹${YEARLY_MONTHLY_EQUIV}`;
  const pricePeriod =
    billing === "monthly" ? "per month" : "per month, billed yearly";

  const handleSuccess = () => {
    addToast(
      "🎉 Welcome to Pro! Your account has been upgraded successfully.",
      "success",
    );
  };

  return (
    <StudentLayout>
      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Hero header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-amber-300 border border-amber-500/25 mb-6">
            <Crown className="h-4 w-4" />
            Unlock Full JEE Potential
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4 leading-tight">
            Upgrade to <span className="gradient-text">Pro</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Everything you need to crack JEE Mains in one powerful plan.
          </p>
        </div>

        {/* Pro perks strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 animate-slide-up">
          {PRO_PERKS.map((perk) => (
            <GlassCard key={perk.label} className="p-5 text-center">
              <div className="h-12 w-12 rounded-2xl gradient-primary flex items-center justify-center shadow-glow-sm mx-auto mb-3">
                <perk.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1">
                {perk.label}
              </h3>
              <p className="text-sm text-muted-foreground">{perk.desc}</p>
            </GlassCard>
          ))}
        </div>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <span
            className={`text-sm font-display font-medium transition-colors ${billing === "monthly" ? "text-foreground" : "text-muted-foreground"}`}
          >
            Monthly
          </span>
          <button
            type="button"
            onClick={() =>
              setBilling(billing === "monthly" ? "yearly" : "monthly")
            }
            className={`relative h-6 w-12 rounded-full transition-all duration-300 ${billing === "yearly" ? "gradient-primary" : "glass border border-border"}`}
            aria-label="Toggle billing cycle"
            data-ocid="billing-toggle"
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300 ${billing === "yearly" ? "translate-x-6" : "translate-x-0.5"}`}
            />
          </button>
          <span
            className={`text-sm font-display font-medium transition-colors flex items-center gap-2 ${billing === "yearly" ? "text-foreground" : "text-muted-foreground"}`}
          >
            Yearly
            {/* Always show Save 20% badge; highlight when active */}
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded-full transition-all duration-300 ${
                billing === "yearly"
                  ? "gradient-primary text-white shadow-glow-sm"
                  : "border border-accent/30 text-accent/60"
              }`}
            >
              Save 20%
            </span>
          </span>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Free card — muted glass */}
          <GlassCard
            className="p-8 relative animate-fade-in opacity-80"
            style={{ animationDelay: "0.1s" } as React.CSSProperties}
          >
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <p className="font-display font-bold text-xl text-muted-foreground">
                  Free
                </p>
                <span className="text-xs border border-border/50 text-muted-foreground px-2 py-0.5 rounded-full font-display font-medium">
                  Current Plan
                </span>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-display font-bold text-5xl text-muted-foreground">
                  ₹0
                </span>
                <span className="text-muted-foreground/60">/forever</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Perfect to get started
              </p>
            </div>

            <div className="space-y-2.5 mb-8">
              <p className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide">
                What's included
              </p>
              {FREE_FEATURES.map((f) => (
                <div key={f.text} className="flex items-start gap-2.5 text-sm">
                  {f.included ? (
                    <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  ) : (
                    <X className="h-4 w-4 text-muted-foreground/30 shrink-0 mt-0.5" />
                  )}
                  <span
                    className={
                      f.included
                        ? "text-foreground"
                        : "text-muted-foreground/50 line-through decoration-muted-foreground/20"
                    }
                  >
                    {f.text}
                  </span>
                </div>
              ))}
            </div>

            <GlassButton
              variant="secondary"
              size="lg"
              className="w-full opacity-70 cursor-default"
              data-ocid="free-plan-cta"
            >
              Current Plan
            </GlassButton>
          </GlassCard>

          {/* Pro card — gradient border, glow */}
          <div
            className="relative animate-fade-in"
            style={{ animationDelay: "0.2s" } as React.CSSProperties}
          >
            {/* Outer gradient glow ring */}
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-primary/60 via-accent/30 to-primary/50 blur-[2px] z-0 shadow-[0_0_40px_oklch(0.68_0.25_280/0.3)]" />

            <GlassCard
              variant="elevated"
              className="p-8 relative z-10 rounded-2xl overflow-visible"
            >
              {/* Most Popular badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                <span className="gradient-primary text-white text-sm font-display font-bold px-5 py-2 rounded-full shadow-glow-sm flex items-center gap-2 whitespace-nowrap">
                  <Crown className="h-4 w-4" />
                  Most Popular
                </span>
              </div>

              <div className="mb-6 mt-2">
                <div className="flex items-center gap-2 mb-3">
                  <p className="font-display font-bold text-xl text-foreground">
                    Pro
                  </p>
                  <span className="text-xs gradient-primary text-white px-2 py-0.5 rounded-full font-display font-bold">
                    PRO
                  </span>
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="font-display font-bold text-5xl gradient-text">
                    {currentPrice}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    /{pricePeriod}
                  </span>
                </div>
                {billing === "yearly" && (
                  <p className="text-sm text-accent font-display font-medium">
                    ₹{YEARLY_PRICE}/year — saves ₹
                    {MONTHLY_PRICE * 12 - YEARLY_PRICE} vs monthly
                  </p>
                )}
                {billing === "monthly" && (
                  <p className="text-sm text-muted-foreground">
                    Switch to yearly and save ₹
                    {MONTHLY_PRICE * 12 - YEARLY_PRICE}
                  </p>
                )}
              </div>

              <div className="space-y-2.5 mb-8">
                <p className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide">
                  Everything in Free, plus
                </p>
                {PRO_FEATURES.map((f) => (
                  <div
                    key={f.text}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    {f.text}
                  </div>
                ))}
              </div>

              <GlassButton
                variant="primary"
                size="lg"
                className="w-full shadow-glow-sm"
                onClick={() => setModalOpen(true)}
                data-ocid="upgrade-cta"
              >
                <Crown className="h-4 w-4" />
                Upgrade to Pro
              </GlassButton>
              <p className="text-center text-xs text-muted-foreground mt-3">
                Cancel anytime · 7-day money-back guarantee
              </p>
            </GlassCard>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
              Students who <span className="gradient-text">cracked JEE</span>{" "}
              with Pro
            </h2>
            <p className="text-muted-foreground">
              Real stories from real toppers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <GlassCard
                key={t.name}
                className="p-6 animate-fade-in"
                style={
                  { animationDelay: `${i * 0.12}s` } as React.CSSProperties
                }
              >
                <Quote className="h-6 w-6 text-primary/40 mb-4" />
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star
                      key={`star-${t.name}-${si}`}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed mb-5">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className={`h-10 w-10 rounded-full bg-gradient-to-br ${t.accentColor} flex items-center justify-center shrink-0`}
                  >
                    <span className="text-white text-xs font-display font-bold">
                      {t.avatar}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-display font-semibold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.college}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "🔒", label: "Secure Payment", sub: "256-bit SSL" },
            { icon: "↩️", label: "7-Day Refund", sub: "No questions asked" },
            { icon: "📱", label: "All Devices", sub: "Web, mobile, tablet" },
            { icon: "⚡", label: "Instant Access", sub: "Start immediately" },
          ].map((badge) => (
            <GlassCard key={badge.label} className="p-4 text-center glass-sm">
              <span className="text-2xl block mb-1">{badge.icon}</span>
              <p className="text-xs font-display font-semibold text-foreground">
                {badge.label}
              </p>
              <p className="text-xs text-muted-foreground">{badge.sub}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      <PaymentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        billingCycle={billing}
        onSuccess={handleSuccess}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </StudentLayout>
  );
}
