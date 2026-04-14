import { r as reactExports, j as jsxRuntimeExports } from "./index-C6iiAZEo.js";
import { G as GlassButton } from "./GlassButton-DW7bq_sp.js";
import { c as createLucideIcon, a as cn, Z as Zap, G as GlassCard } from "./zap-BDUlQSAU.js";
import { M as Modal } from "./Modal-5XfACCFr.js";
import { T as TriangleAlert } from "./triangle-alert-DGYnGI8_.js";
import { C as CircleAlert } from "./circle-alert-Bs_iowBD.js";
import { C as CircleCheckBig } from "./circle-check-big-CceWSKnE.js";
import { X } from "./x-Cd_hVXcq.js";
import { S as StudentLayout, C as Crown } from "./StudentLayout-CvPxvk-J.js";
import { S as Star } from "./star-CEE6aAWu.js";
import { S as Shield } from "./shield-DdjGsxD3.js";
import { L as Lock } from "./lock-uFI_53eT.js";
import "./mockData-k-CkYqYS.js";
import "./book-open-B9Jp0giu.js";
import "./trophy-DVSJ9DR2.js";
import "./chevron-down-CQYuUCqk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "rib7q0"
    }
  ],
  [
    "path",
    {
      d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "1ymkrd"
    }
  ]
];
const Quote = createLucideIcon("quote", __iconNode);
const icons = {
  success: CircleCheckBig,
  error: CircleAlert,
  info: Info,
  warning: TriangleAlert
};
const styles = {
  success: "border-green-500/25 bg-green-500/10 text-green-300",
  error: "border-red-500/25 bg-red-500/10 text-red-300",
  info: "border-primary/25 bg-primary/10 text-primary",
  warning: "border-amber-500/25 bg-amber-500/10 text-amber-300"
};
function Toast({
  id,
  message,
  type = "info",
  duration = 4e3,
  onDismiss
}) {
  const [visible, setVisible] = reactExports.useState(false);
  const Icon = icons[type];
  reactExports.useEffect(() => {
    const show = setTimeout(() => setVisible(true), 10);
    const hide = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onDismiss(id), 300);
    }, duration);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [id, duration, onDismiss]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex items-start gap-3 min-w-72 max-w-sm p-4 rounded-xl glass border transition-all duration-300",
        styles[type],
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      ),
      role: "alert",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 shrink-0 mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm flex-1", children: message }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onDismiss(id),
            className: "text-current/60 hover:text-current transition-colors shrink-0",
            "aria-label": "Dismiss",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
          }
        )
      ]
    }
  );
}
function ToastContainer({ toasts, onDismiss }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed bottom-4 right-4 z-50 flex flex-col gap-2",
      "aria-live": "polite",
      children: toasts.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(Toast, { ...t, onDismiss }, t.id))
    }
  );
}
function useToast() {
  const [toasts, setToasts] = reactExports.useState([]);
  const addToast = (message, type = "info") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
  };
  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };
  return { toasts, addToast, dismissToast };
}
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
  { text: "Priority doubt support", included: false }
];
const PRO_FEATURES = [
  { text: "Unlimited PYQs (2000+ archive)", included: true },
  { text: "AI Trick Solutions on every question", included: true },
  { text: "All topics + high-yield badges", included: true },
  { text: "Full leaderboard access", included: true },
  { text: "Unlimited mock test series", included: true },
  { text: "Advanced analytics & weak areas", included: true },
  { text: "Priority doubt resolution", included: true },
  { text: "Offline access", included: true }
];
const PRO_PERKS = [
  {
    icon: Zap,
    label: "AI Trick Solutions",
    desc: "Shortcut for every question"
  },
  { icon: Star, label: "2000+ PYQs", desc: "Full 20-year archive" },
  {
    icon: Shield,
    label: "Mock Test Engine",
    desc: "Unlimited full-length tests"
  }
];
const TESTIMONIALS = [
  {
    name: "Priya Patel",
    college: "IIT Bombay, 2024",
    avatar: "PP",
    rating: 5,
    text: "The AI trick solutions saved me 15+ minutes per paper. I went from 94% to 99.2 percentile in just 3 months of Pro. Absolutely worth every rupee.",
    accentColor: "from-violet-500 to-purple-600"
  },
  {
    name: "Rahul Singh",
    college: "IIT Delhi, 2024",
    avatar: "RS",
    rating: 5,
    text: "The 20-year PYQ archive with topic tagging is insane. I could spot patterns across years and predict exactly what topics JEE would repeat. Cleared with AIR 342.",
    accentColor: "from-indigo-500 to-blue-600"
  },
  {
    name: "Kavya Reddy",
    college: "IIT Hyderabad, 2024",
    avatar: "KR",
    rating: 5,
    text: "As someone who struggled with Organic Chemistry, the high-yield badges helped me focus on what actually matters. The mock tests are eerily similar to the real exam.",
    accentColor: "from-cyan-500 to-teal-500"
  }
];
function PaymentModal({
  isOpen,
  onClose,
  billingCycle,
  onSuccess
}) {
  const price = billingCycle === "monthly" ? `₹${MONTHLY_PRICE}/month` : `₹${YEARLY_PRICE}/year`;
  const [cardName, setCardName] = reactExports.useState("");
  const [cardNumber, setCardNumber] = reactExports.useState("");
  const [expiry, setExpiry] = reactExports.useState("");
  const [cvv, setCvv] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [paid, setPaid] = reactExports.useState(false);
  const formatCardNumber = (val) => val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  };
  const handleSubmit = (e) => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { isOpen, onClose, size: "md", children: paid ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-8 gap-5 text-center animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20 w-20 rounded-full gradient-primary flex items-center justify-center shadow-glow-lg animate-pulse-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-10 w-10 text-white" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-1", children: "You're Pro! 🎉" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Your account has been upgraded. Welcome to the top!" })
    ] })
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow-sm shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-5 w-5 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Complete your upgrade" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          "Pro Plan ·",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text font-semibold", children: price })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide mb-3", children: "You're unlocking" }),
      [
        "Unlimited PYQs (2000+)",
        "AI Trick Solutions",
        "Unlimited Mock Tests",
        "All High-Yield Topics"
      ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 text-sm text-foreground",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3.5 w-3.5 text-accent shrink-0" }),
            item
          ]
        },
        item
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "card-name",
            className: "block text-xs font-display font-medium text-muted-foreground mb-1.5 uppercase tracking-wide",
            children: "Name on card"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "card-name",
            type: "text",
            placeholder: "Arjun Sharma",
            value: cardName,
            onChange: (e) => setCardName(e.target.value),
            required: true,
            autoComplete: "cc-name",
            className: "w-full glass-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/50 transition-smooth",
            "data-ocid": "payment-name"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "card-number",
            className: "block text-xs font-display font-medium text-muted-foreground mb-1.5 uppercase tracking-wide",
            children: "Card number"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "card-number",
              type: "text",
              placeholder: "4242 4242 4242 4242",
              value: cardNumber,
              onChange: (e) => setCardNumber(formatCardNumber(e.target.value)),
              required: true,
              inputMode: "numeric",
              autoComplete: "cc-number",
              maxLength: 19,
              className: "w-full glass-input rounded-xl px-4 py-3 pr-12 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/50 transition-smooth font-mono tracking-widest",
              "data-ocid": "payment-card-number"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50 pointer-events-none" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "card-expiry",
              className: "block text-xs font-display font-medium text-muted-foreground mb-1.5 uppercase tracking-wide",
              children: "Expiry (MM/YY)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "card-expiry",
              type: "text",
              placeholder: "MM/YY",
              value: expiry,
              onChange: (e) => setExpiry(formatExpiry(e.target.value)),
              required: true,
              inputMode: "numeric",
              autoComplete: "cc-exp",
              maxLength: 5,
              className: "w-full glass-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/50 transition-smooth font-mono",
              "data-ocid": "payment-expiry"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "card-cvv",
              className: "block text-xs font-display font-medium text-muted-foreground mb-1.5 uppercase tracking-wide",
              children: "CVV"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "card-cvv",
              type: "text",
              placeholder: "123",
              value: cvv,
              onChange: (e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4)),
              required: true,
              inputMode: "numeric",
              autoComplete: "cc-csc",
              maxLength: 4,
              className: "w-full glass-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/50 transition-smooth font-mono",
              "data-ocid": "payment-cvv"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        GlassButton,
        {
          type: "submit",
          variant: "primary",
          size: "lg",
          className: "w-full",
          disabled: loading,
          "data-ocid": "payment-submit",
          children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }),
            "Processing…"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4" }),
            "Complete Payment · ",
            price
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3 w-3" }),
      "256-bit SSL · Cancel anytime · 7-day refund guarantee"
    ] })
  ] }) });
}
function Subscription() {
  const [billing, setBilling] = reactExports.useState("monthly");
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const { toasts, addToast, dismissToast } = useToast();
  const currentPrice = billing === "monthly" ? `₹${MONTHLY_PRICE}` : `₹${YEARLY_MONTHLY_EQUIV}`;
  const pricePeriod = billing === "monthly" ? "per month" : "per month, billed yearly";
  const handleSuccess = () => {
    addToast(
      "🎉 Welcome to Pro! Your account has been upgraded successfully.",
      "success"
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(StudentLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10 animate-fade-in", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-amber-300 border border-amber-500/25 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-4 w-4" }),
          "Unlock Full JEE Potential"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-4xl md:text-5xl mb-4 leading-tight", children: [
          "Upgrade to ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Pro" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto text-lg", children: "Everything you need to crack JEE Mains in one powerful plan." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 animate-slide-up", children: PRO_PERKS.map((perk) => /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-5 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-2xl gradient-primary flex items-center justify-center shadow-glow-sm mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(perk.icon, { className: "h-6 w-6 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: perk.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: perk.desc })
      ] }, perk.label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-sm font-display font-medium transition-colors ${billing === "monthly" ? "text-foreground" : "text-muted-foreground"}`,
            children: "Monthly"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setBilling(billing === "monthly" ? "yearly" : "monthly"),
            className: `relative h-6 w-12 rounded-full transition-all duration-300 ${billing === "yearly" ? "gradient-primary" : "glass border border-border"}`,
            "aria-label": "Toggle billing cycle",
            "data-ocid": "billing-toggle",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300 ${billing === "yearly" ? "translate-x-6" : "translate-x-0.5"}`
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `text-sm font-display font-medium transition-colors flex items-center gap-2 ${billing === "yearly" ? "text-foreground" : "text-muted-foreground"}`,
            children: [
              "Yearly",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs font-bold px-2 py-0.5 rounded-full transition-all duration-300 ${billing === "yearly" ? "gradient-primary text-white shadow-glow-sm" : "border border-accent/30 text-accent/60"}`,
                  children: "Save 20%"
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          GlassCard,
          {
            className: "p-8 relative animate-fade-in opacity-80",
            style: { animationDelay: "0.1s" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-muted-foreground", children: "Free" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs border border-border/50 text-muted-foreground px-2 py-0.5 rounded-full font-display font-medium", children: "Current Plan" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-5xl text-muted-foreground", children: "₹0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/60", children: "/forever" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Perfect to get started" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 mb-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide", children: "What's included" }),
                FREE_FEATURES.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 text-sm", children: [
                  f.included ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 text-accent shrink-0 mt-0.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4 text-muted-foreground/30 shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: f.included ? "text-foreground" : "text-muted-foreground/50 line-through decoration-muted-foreground/20",
                      children: f.text
                    }
                  )
                ] }, f.text))
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                GlassButton,
                {
                  variant: "secondary",
                  size: "lg",
                  className: "w-full opacity-70 cursor-default",
                  "data-ocid": "free-plan-cta",
                  children: "Current Plan"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative animate-fade-in",
            style: { animationDelay: "0.2s" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-primary/60 via-accent/30 to-primary/50 blur-[2px] z-0 shadow-[0_0_40px_oklch(0.68_0.25_280/0.3)]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                GlassCard,
                {
                  variant: "elevated",
                  className: "p-8 relative z-10 rounded-2xl overflow-visible",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-4 left-1/2 -translate-x-1/2 z-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "gradient-primary text-white text-sm font-display font-bold px-5 py-2 rounded-full shadow-glow-sm flex items-center gap-2 whitespace-nowrap", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-4 w-4" }),
                      "Most Popular"
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 mt-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: "Pro" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs gradient-primary text-white px-2 py-0.5 rounded-full font-display font-bold", children: "PRO" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1 mb-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-5xl gradient-text", children: currentPrice }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-sm", children: [
                          "/",
                          pricePeriod
                        ] })
                      ] }),
                      billing === "yearly" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-accent font-display font-medium", children: [
                        "₹",
                        YEARLY_PRICE,
                        "/year — saves ₹",
                        MONTHLY_PRICE * 12 - YEARLY_PRICE,
                        " vs monthly"
                      ] }),
                      billing === "monthly" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                        "Switch to yearly and save ₹",
                        MONTHLY_PRICE * 12 - YEARLY_PRICE
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 mb-8", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide", children: "Everything in Free, plus" }),
                      PRO_FEATURES.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-start gap-2.5 text-sm text-foreground",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 text-accent shrink-0 mt-0.5" }),
                            f.text
                          ]
                        },
                        f.text
                      ))
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      GlassButton,
                      {
                        variant: "primary",
                        size: "lg",
                        className: "w-full shadow-glow-sm",
                        onClick: () => setModalOpen(true),
                        "data-ocid": "upgrade-cta",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-4 w-4" }),
                          "Upgrade to Pro"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-3", children: "Cancel anytime · 7-day money-back guarantee" })
                  ]
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-2", children: [
            "Students who ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "cracked JEE" }),
            " ",
            "with Pro"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Real stories from real toppers" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          GlassCard,
          {
            className: "p-6 animate-fade-in",
            style: { animationDelay: `${i * 0.12}s` },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { className: "h-6 w-6 text-primary/40 mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mb-4", children: Array.from({ length: t.rating }).map((_, si) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Star,
                {
                  className: "h-4 w-4 fill-amber-400 text-amber-400"
                },
                `star-${t.name}-${si}`
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/80 leading-relaxed mb-5", children: [
                '"',
                t.text,
                '"'
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `h-10 w-10 rounded-full bg-gradient-to-br ${t.accentColor} flex items-center justify-center shrink-0`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs font-display font-bold", children: t.avatar })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: t.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t.college })
                ] })
              ] })
            ]
          },
          t.name
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
        { icon: "🔒", label: "Secure Payment", sub: "256-bit SSL" },
        { icon: "↩️", label: "7-Day Refund", sub: "No questions asked" },
        { icon: "📱", label: "All Devices", sub: "Web, mobile, tablet" },
        { icon: "⚡", label: "Instant Access", sub: "Start immediately" }
      ].map((badge) => /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-4 text-center glass-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl block mb-1", children: badge.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-foreground", children: badge.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: badge.sub })
      ] }, badge.label)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PaymentModal,
      {
        isOpen: modalOpen,
        onClose: () => setModalOpen(false),
        billingCycle: billing,
        onSuccess: handleSuccess
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ToastContainer, { toasts, onDismiss: dismissToast })
  ] });
}
export {
  Subscription as default
};
