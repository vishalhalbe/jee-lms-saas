import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-C6iiAZEo.js";
import { G as GlassButton } from "./GlassButton-DW7bq_sp.js";
import { Z as Zap, G as GlassCard } from "./zap-BDUlQSAU.js";
import { u as ue } from "./index-uxkik2sl.js";
import { M as Mail, E as EyeOff } from "./mail-DTkWH3DD.js";
import { L as Lock } from "./lock-uFI_53eT.js";
import { E as Eye } from "./eye-l1_RgrOn.js";
import { A as ArrowRight } from "./arrow-right-BbFK0Mfp.js";
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(false);
  function validate() {
    const next = {};
    if (!email.trim()) next.email = "Email is required.";
    else if (!validateEmail(email)) next.email = "Enter a valid email address.";
    if (!password) next.password = "Password is required.";
    else if (password.length < 6)
      next.password = "Password must be at least 6 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 900);
  }
  function handleForgotPassword() {
    ue.info("Password reset coming soon — check back shortly.");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex items-center justify-center px-4 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-primary/20 blur-[100px] animate-pulse-glow pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-accent/10 blur-[80px] animate-float pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3/4 left-3/4 w-48 h-48 rounded-full bg-violet-600/10 blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md relative z-10 animate-slide-up", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/",
          className: "flex items-center justify-center gap-2.5 mb-8 group",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-11 w-11 rounded-xl gradient-primary flex items-center justify-center shadow-[0_0_20px_oklch(0.68_0.25_280/0.5)] group-hover:shadow-[0_0_30px_oklch(0.68_0.25_280/0.6)] transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-5 w-5 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-2xl gradient-text", children: "JEE Prep" })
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
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground mb-1.5", children: "Welcome back 👋" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Sign in to continue your JEE preparation" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "space-y-5", onSubmit: handleSubmit, noValidate: true, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "login-email",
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
                      id: "login-email",
                      type: "email",
                      value: email,
                      onChange: (e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((p) => ({ ...p, email: void 0 }));
                      },
                      placeholder: "arjun@example.com",
                      autoComplete: "email",
                      "aria-invalid": !!errors.email,
                      "aria-describedby": errors.email ? "login-email-error" : void 0,
                      className: `w-full h-11 pl-10 pr-4 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.email ? "ring-2 ring-destructive/60 border-destructive/50 focus:ring-destructive/60" : "focus:ring-primary/40"}`,
                      "data-ocid": "login-email"
                    }
                  )
                ] }),
                errors.email && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    id: "login-email-error",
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
                    htmlFor: "login-password",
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
                      id: "login-password",
                      type: showPassword ? "text" : "password",
                      value: password,
                      onChange: (e) => {
                        setPassword(e.target.value);
                        if (errors.password)
                          setErrors((p) => ({ ...p, password: void 0 }));
                      },
                      placeholder: "••••••••",
                      autoComplete: "current-password",
                      "aria-invalid": !!errors.password,
                      "aria-describedby": errors.password ? "login-password-error" : void 0,
                      className: `w-full h-11 pl-10 pr-12 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth ${errors.password ? "ring-2 ring-destructive/60 border-destructive/50 focus:ring-destructive/60" : "focus:ring-primary/40"}`,
                      "data-ocid": "login-password"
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
                errors.password && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    id: "login-password-error",
                    role: "alert",
                    className: "mt-1.5 text-xs text-destructive flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-destructive shrink-0" }),
                      errors.password
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm text-muted-foreground cursor-pointer select-none", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "h-4 w-4 rounded border-border/40 bg-muted/20 accent-primary"
                    }
                  ),
                  "Remember me"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: handleForgotPassword,
                    className: "text-sm text-primary hover:text-primary/80 transition-colors font-medium",
                    "data-ocid": "forgot-password-btn",
                    children: "Forgot password?"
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
                  "data-ocid": "login-submit",
                  children: loading ? "Signing in…" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    "Sign in",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                  ] })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative my-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full border-t border-border/20" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "px-3 text-xs text-muted-foreground",
                  style: { background: "oklch(0.16 0.03 265 / 0.9)" },
                  children: "or"
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              "Don't have an account?",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/signup",
                  className: "text-primary hover:text-primary/80 font-medium transition-colors",
                  "data-ocid": "login-signup-link",
                  children: "Sign up free →"
                }
              )
            ] }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground mt-5", children: [
        "By signing in, you agree to our",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary/70", children: "Terms" }),
        " and",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary/70", children: "Privacy Policy" }),
        "."
      ] })
    ] })
  ] });
}
export {
  Login as default
};
