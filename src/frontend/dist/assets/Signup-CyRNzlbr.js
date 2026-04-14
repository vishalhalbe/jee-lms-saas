import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-C6iiAZEo.js";
import { G as GlassButton } from "./GlassButton-DW7bq_sp.js";
import { c as createLucideIcon, Z as Zap, G as GlassCard } from "./zap-BDUlQSAU.js";
import { u as ue } from "./index-uxkik2sl.js";
import { C as CircleCheckBig } from "./circle-check-big-CceWSKnE.js";
import { M as Mail, E as EyeOff } from "./mail-DTkWH3DD.js";
import { L as Lock } from "./lock-uFI_53eT.js";
import { E as Eye } from "./eye-l1_RgrOn.js";
import { A as ArrowRight } from "./arrow-right-BbFK0Mfp.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const benefits = [
  "Access 100 PYQs absolutely free",
  "AI trick solutions for every question",
  "Track progress across Physics, Chemistry, Maths",
  "Daily streak tracker and live leaderboard",
  "No credit card required — ever"
];
const proofStats = [
  { value: "50K+", label: "Students" },
  { value: "98%", label: "Accuracy" },
  { value: "20 Yrs", label: "PYQ Archive" }
];
function getPasswordStrength(pwd) {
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
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [confirm, setConfirm] = reactExports.useState("");
  const [agreed, setAgreed] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(false);
  const strength = getPasswordStrength(password);
  function validate() {
    const next = {};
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
  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 900);
  }
  function handleTermsClick() {
    ue.info("Terms of Service — coming soon.");
  }
  function clearError(field) {
    setErrors((p) => ({ ...p, [field]: void 0 }));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-primary/15 blur-[100px] animate-pulse-glow pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-accent/10 blur-[80px] animate-float pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-10 left-10 w-48 h-48 rounded-full bg-violet-600/10 blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-4xl relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block space-y-8 animate-fade-in", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2.5 group", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shadow-[0_0_20px_oklch(0.68_0.25_280/0.5)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-5 w-5 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-2xl gradient-text", children: "JEE Prep" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-4xl leading-tight mb-3", children: [
            "Start your journey to ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "IIT" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "Join 50,000+ students preparing smarter with AI-powered insights and 20 years of JEE previous year questions." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3.5", children: benefits.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex items-center gap-3 text-sm text-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-5 w-5 text-accent shrink-0" }),
              b
            ]
          },
          b
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-6 pt-2", children: proofStats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl gradient-text", children: s.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.label })
        ] }, s.label)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-xs font-display font-bold text-white", children: "PP" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: "Priya Patel" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent", children: "AIR 47 · JEE 2024" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic leading-relaxed", children: `"JEE Prep's AI trick solutions saved me 30+ hours of studying. The 80/20 topic focus is a complete game-changer."` })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-slide-up", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/",
            className: "flex items-center justify-center gap-2.5 mb-6 md:hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-xl gradient-primary flex items-center justify-center shadow-[0_0_16px_oklch(0.68_0.25_280/0.5)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 text-white" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xl gradient-text", children: "JEE Prep" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          GlassCard,
          {
            variant: "elevated",
            className: "p-6 sm:p-8 shadow-[0_8px_60px_oklch(0.68_0.25_280/0.12)] gradient-border",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-7", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-1.5", children: "Create your account" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Free forever · No credit card needed" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "space-y-4", onSubmit: handleSubmit, noValidate: true, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "signup-name",
                      className: "block text-sm font-display font-medium text-foreground mb-1.5",
                      children: "Full name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      User,
                      {
                        className: `absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${errors.name ? "text-destructive" : "text-muted-foreground"}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "signup-name",
                        type: "text",
                        value: name,
                        onChange: (e) => {
                          setName(e.target.value);
                          clearError("name");
                        },
                        placeholder: "Arjun Sharma",
                        autoComplete: "name",
                        "aria-invalid": !!errors.name,
                        "aria-describedby": errors.name ? "signup-name-error" : void 0,
                        className: `w-full h-11 pl-10 pr-4 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.name ? "ring-2 ring-destructive/60 border-destructive/50" : "focus:ring-primary/40"}`,
                        "data-ocid": "signup-name"
                      }
                    )
                  ] }),
                  errors.name && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      id: "signup-name-error",
                      role: "alert",
                      className: "mt-1.5 text-xs text-destructive flex items-center gap-1",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" }),
                        errors.name
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "signup-email",
                      className: "block text-sm font-display font-medium text-foreground mb-1.5",
                      children: "Email address"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Mail,
                      {
                        className: `absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${errors.email ? "text-destructive" : "text-muted-foreground"}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "signup-email",
                        type: "email",
                        value: email,
                        onChange: (e) => {
                          setEmail(e.target.value);
                          clearError("email");
                        },
                        placeholder: "arjun@example.com",
                        autoComplete: "email",
                        "aria-invalid": !!errors.email,
                        "aria-describedby": errors.email ? "signup-email-error" : void 0,
                        className: `w-full h-11 pl-10 pr-4 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.email ? "ring-2 ring-destructive/60 border-destructive/50" : "focus:ring-primary/40"}`,
                        "data-ocid": "signup-email"
                      }
                    )
                  ] }),
                  errors.email && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      id: "signup-email-error",
                      role: "alert",
                      className: "mt-1.5 text-xs text-destructive flex items-center gap-1",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" }),
                        errors.email
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "signup-password",
                      className: "block text-sm font-display font-medium text-foreground mb-1.5",
                      children: "Password"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Lock,
                      {
                        className: `absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${errors.password ? "text-destructive" : "text-muted-foreground"}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "signup-password",
                        type: showPassword ? "text" : "password",
                        value: password,
                        onChange: (e) => {
                          setPassword(e.target.value);
                          clearError("password");
                        },
                        placeholder: "At least 8 characters",
                        autoComplete: "new-password",
                        "aria-invalid": !!errors.password,
                        "aria-describedby": "signup-password-strength",
                        className: `w-full h-11 pl-10 pr-12 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.password ? "ring-2 ring-destructive/60 border-destructive/50" : "focus:ring-primary/40"}`,
                        "data-ocid": "signup-password"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setShowPassword(!showPassword),
                        className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 rounded",
                        "aria-label": showPassword ? "Hide password" : "Show password",
                        children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" })
                      }
                    )
                  ] }),
                  password && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "signup-password-strength", className: "mt-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-1", children: [1, 2, 3].map((lvl) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `h-1 flex-1 rounded-full transition-all duration-300 ${lvl <= strength.level ? strength.color : "bg-muted/40"}`
                      },
                      lvl
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: `text-xs font-display font-medium ${strength.level === 1 ? "text-destructive" : strength.level === 2 ? "text-amber-400" : "text-accent"}`,
                        children: strength.label
                      }
                    )
                  ] }),
                  errors.password && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      role: "alert",
                      className: "mt-1.5 text-xs text-destructive flex items-center gap-1",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" }),
                        errors.password
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "signup-confirm",
                      className: "block text-sm font-display font-medium text-foreground mb-1.5",
                      children: "Confirm password"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Lock,
                      {
                        className: `absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${errors.confirm ? "text-destructive" : "text-muted-foreground"}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "signup-confirm",
                        type: showConfirm ? "text" : "password",
                        value: confirm,
                        onChange: (e) => {
                          setConfirm(e.target.value);
                          clearError("confirm");
                        },
                        placeholder: "Re-enter your password",
                        autoComplete: "new-password",
                        "aria-invalid": !!errors.confirm,
                        "aria-describedby": errors.confirm ? "signup-confirm-error" : void 0,
                        className: `w-full h-11 pl-10 pr-12 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.confirm ? "ring-2 ring-destructive/60 border-destructive/50" : confirm && confirm === password ? "ring-2 ring-accent/40" : "focus:ring-primary/40"}`,
                        "data-ocid": "signup-confirm"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setShowConfirm(!showConfirm),
                        className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 rounded",
                        "aria-label": showConfirm ? "Hide confirm password" : "Show confirm password",
                        children: showConfirm ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" })
                      }
                    )
                  ] }),
                  errors.confirm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      id: "signup-confirm-error",
                      role: "alert",
                      className: "mt-1.5 text-xs text-destructive flex items-center gap-1",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" }),
                        errors.confirm
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "label",
                    {
                      htmlFor: "signup-terms",
                      className: "flex items-start gap-2.5 cursor-pointer select-none group",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "signup-terms",
                            type: "checkbox",
                            checked: agreed,
                            onChange: (e) => {
                              setAgreed(e.target.checked);
                              clearError("terms");
                            },
                            className: "h-4 w-4 mt-0.5 rounded border-border/40 bg-muted/20 accent-primary shrink-0",
                            "data-ocid": "signup-terms"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground leading-relaxed", children: [
                          "I agree to the",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: handleTermsClick,
                              className: "text-primary/80 hover:text-primary underline-offset-2 hover:underline",
                              children: "Terms of Service"
                            }
                          ),
                          " ",
                          "and",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: handleTermsClick,
                              className: "text-primary/80 hover:text-primary underline-offset-2 hover:underline",
                              children: "Privacy Policy"
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  errors.terms && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      role: "alert",
                      className: "mt-1.5 text-xs text-destructive flex items-center gap-1",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" }),
                        errors.terms
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  GlassButton,
                  {
                    type: "submit",
                    variant: "primary",
                    size: "lg",
                    className: "w-full",
                    loading,
                    "data-ocid": "signup-submit",
                    children: loading ? "Creating account…" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      "Create Free Account",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                    ] })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 pt-6 border-t border-border/20 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Already have an account?",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/login",
                    className: "text-primary hover:text-primary/80 font-medium transition-colors",
                    "data-ocid": "signup-login-link",
                    children: "Sign in →"
                  }
                )
              ] }) })
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  Signup as default
};
