import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-C6iiAZEo.js";
import { c as createLucideIcon, Z as Zap, a as cn } from "./zap-BDUlQSAU.js";
import { u as useLocation, L as LayoutDashboard, S as Settings, X, M as Menu, a as LogOut } from "./x-Cd_hVXcq.js";
import { u as ue } from "./index-uxkik2sl.js";
import { C as ChevronRight } from "./chevron-right-t3avDfQM.js";
import { S as Shield } from "./shield-DdjGsxD3.js";
import { B as BookOpen } from "./book-open-B9Jp0giu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode);
const navLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/editor", label: "Questions", icon: BookOpen },
  { to: "/admin/analytics", label: "Analytics", icon: ChartColumn }
];
function AdminLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  const isActive = (to) => {
    if (to === "/admin") return location.pathname === "/admin";
    return location.pathname.startsWith(to);
  };
  const handleSettings = () => {
    ue.info("Settings coming soon — stay tuned!");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "header",
      {
        className: "fixed top-0 left-0 right-0 z-40 glass-nav",
        "data-ocid": "admin-nav",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 h-16 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2.5 group", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow-sm group-hover:shadow-glow-lg transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 text-white" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg gradient-text", children: "JEE Prep" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-500/15 border border-red-500/25 text-red-300 text-xs font-display font-semibold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3.5 w-3.5" }),
                "Admin Panel"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "nav",
              {
                className: "hidden md:flex items-center gap-1",
                "aria-label": "Admin navigation",
                children: [
                  navLinks.map(({ to, label, icon: Icon }) => {
                    const active = isActive(to);
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Link,
                      {
                        to,
                        className: cn(
                          "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-display font-medium transition-smooth",
                          active ? "gradient-primary text-white shadow-glow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                        ),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
                          label
                        ]
                      },
                      `${to}-${label}`
                    );
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: handleSettings,
                      className: "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-display font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-4 w-4" }),
                        "Settings"
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:flex items-center gap-2 glass px-3 py-1.5 rounded-lg", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-xs font-bold text-red-300", children: "AD" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display text-foreground", children: "Admin" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({ to: "/dashboard" }),
                  className: "hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass text-xs font-display text-muted-foreground hover:text-foreground hover:border-primary/30 transition-smooth",
                  children: "Student View"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setMobileOpen(!mobileOpen),
                  className: "md:hidden p-2 rounded-lg glass hover:border-primary/30 transition-smooth",
                  "aria-label": "Toggle mobile menu",
                  children: mobileOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-5 w-5" })
                }
              )
            ] })
          ] }),
          mobileOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden border-t border-border/20 bg-background/95 backdrop-blur-xl animate-slide-down", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "px-4 py-3 space-y-1", children: [
            navLinks.map(({ to, label, icon: Icon }) => {
              const active = isActive(to);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to,
                  onClick: () => setMobileOpen(false),
                  className: cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-display font-medium transition-smooth",
                    active ? "gradient-primary text-white shadow-glow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
                    label
                  ]
                },
                `mobile-${to}-${label}`
              );
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  setMobileOpen(false);
                  handleSettings();
                },
                className: "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-4 w-4" }),
                  "Settings"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
                  "Sign out"
                ]
              }
            )
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 pt-16", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "glass-nav border-t border-border/10 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ". Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-primary hover:text-primary/80 transition-colors",
          children: "caffeine.ai"
        }
      )
    ] }) }) })
  ] });
}
export {
  AdminLayout as A,
  ChartColumn as C
};
