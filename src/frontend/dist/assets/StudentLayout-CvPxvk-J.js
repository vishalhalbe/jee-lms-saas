import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-C6iiAZEo.js";
import { m as mockUser } from "./mockData-k-CkYqYS.js";
import { c as createLucideIcon, Z as Zap, a as cn } from "./zap-BDUlQSAU.js";
import { u as useLocation, L as LayoutDashboard, S as Settings, a as LogOut, X, M as Menu } from "./x-Cd_hVXcq.js";
import { B as BookOpen } from "./book-open-B9Jp0giu.js";
import { T as Trophy } from "./trophy-DVSJ9DR2.js";
import { C as ChevronDown } from "./chevron-down-CQYuUCqk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$1);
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
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode);
const navLinks = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/practice", label: "Practice", icon: BookOpen },
  { to: "/topics", label: "Topics", icon: Layers },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy }
];
function getInitials(name) {
  const parts = name.trim().split(" ");
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase();
}
function StudentLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  const [userMenuOpen, setUserMenuOpen] = reactExports.useState(false);
  const userMenuRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    function handleOutside(e) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    }
    if (userMenuOpen) document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [userMenuOpen]);
  reactExports.useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) setMobileOpen(false);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  function handleSignOut() {
    setUserMenuOpen(false);
    navigate({ to: "/login" });
  }
  const initials = getInitials(mockUser.name);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "header",
      {
        className: "fixed top-0 left-0 right-0 z-40 glass-nav",
        "data-ocid": "student-nav",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 h-16 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2.5 group", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow-sm group-hover:shadow-glow-lg transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg gradient-text", children: "JEE Prep" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "nav",
            {
              className: "hidden md:flex items-center gap-0.5",
              "aria-label": "Student navigation",
              children: navLinks.map(({ to, label, icon: Icon }) => {
                const isActive = location.pathname === to;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to,
                    "aria-current": isActive ? "page" : void 0,
                    className: cn(
                      "relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-display font-medium transition-smooth",
                      isActive ? "text-transparent bg-clip-text gradient-text bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                    ),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Icon,
                        {
                          className: cn(
                            "h-4 w-4 shrink-0",
                            isActive ? "text-primary" : "inherit"
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: isActive ? "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold" : "",
                          children: label
                        }
                      ),
                      isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4/5 rounded-full bg-gradient-to-r from-primary to-accent" })
                    ]
                  },
                  to
                );
              })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "p-2 rounded-lg glass hover:border-primary/30 transition-smooth text-muted-foreground hover:text-foreground relative",
                "aria-label": "Notifications",
                "data-ocid": "notifications-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-primary" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/subscription",
                className: "hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-display font-bold hover:bg-amber-500/25 transition-smooth shadow-[0_0_10px_oklch(0.78_0.18_85/0.15)] animate-pulse-glow",
                "data-ocid": "upgrade-badge",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-3.5 w-3.5" }),
                  "Upgrade"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", ref: userMenuRef, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setUserMenuOpen(!userMenuOpen),
                  className: "flex items-center gap-2 glass px-2 py-1.5 rounded-lg hover:border-primary/30 transition-smooth",
                  "aria-expanded": userMenuOpen,
                  "aria-haspopup": "true",
                  "aria-label": "User menu",
                  "data-ocid": "user-avatar-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shadow-[0_0_8px_oklch(0.68_0.25_280/0.4)] transition-smooth hover:shadow-glow-sm", children: initials }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-sm font-display text-foreground max-w-24 truncate", children: mockUser.name.split(" ")[0] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ChevronDown,
                      {
                        className: cn(
                          "h-3.5 w-3.5 text-muted-foreground transition-transform duration-200",
                          userMenuOpen && "rotate-180"
                        )
                      }
                    )
                  ]
                }
              ),
              userMenuOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "absolute right-0 top-full mt-2 w-52 glass-lg rounded-xl shadow-glass-elevated animate-slide-down overflow-hidden z-50",
                  "data-ocid": "user-menu",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 border-b border-border/20 flex items-center gap-2.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0", children: initials }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-medium text-foreground truncate", children: mockUser.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: mockUser.email })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-1.5 space-y-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-4 w-4" }),
                            "Settings"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Link,
                        {
                          to: "/subscription",
                          className: "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-amber-300 hover:bg-amber-500/10 transition-smooth",
                          onClick: () => setUserMenuOpen(false),
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-4 w-4" }),
                            "Upgrade to Pro"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border/20 my-1" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: handleSignOut,
                          className: "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                          "data-ocid": "sign-out-btn",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
                            "Sign out"
                          ]
                        }
                      )
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setMobileOpen(!mobileOpen),
                className: "md:hidden p-2 rounded-lg glass hover:border-primary/30 transition-smooth",
                "aria-label": mobileOpen ? "Close menu" : "Open menu",
                "aria-expanded": mobileOpen,
                "data-ocid": "mobile-menu-toggle",
                children: mobileOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-5 w-5" })
              }
            )
          ] })
        ] })
      }
    ),
    mobileOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "fixed inset-0 z-30 bg-background/60 backdrop-blur-sm md:hidden",
          onClick: () => setMobileOpen(false),
          onKeyUp: (e) => {
            if (e.key === "Escape") setMobileOpen(false);
          },
          role: "presentation",
          "aria-hidden": "true"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "dialog",
        {
          open: true,
          className: "fixed top-0 left-0 bottom-0 z-50 w-72 m-0 p-0 max-w-none max-h-none h-full glass-lg border-r border-border/20 flex flex-col md:hidden animate-slide-right bg-transparent",
          "aria-label": "Mobile navigation",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-16 flex items-center justify-between px-4 border-b border-border/20 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/",
                  className: "flex items-center gap-2.5",
                  onClick: () => setMobileOpen(false),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 text-white" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg gradient-text", children: "JEE Prep" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setMobileOpen(false),
                  className: "p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth",
                  "aria-label": "Close menu",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "nav",
              {
                className: "flex-1 px-3 py-4 space-y-1 overflow-y-auto",
                "aria-label": "Mobile navigation",
                children: [
                  navLinks.map(({ to, label, icon: Icon }) => {
                    const isActive = location.pathname === to;
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Link,
                      {
                        to,
                        onClick: () => setMobileOpen(false),
                        "aria-current": isActive ? "page" : void 0,
                        className: cn(
                          "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-display font-medium transition-smooth",
                          isActive ? "bg-primary/15 border border-primary/20" : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                        ),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Icon,
                            {
                              className: cn(
                                "h-4 w-4 shrink-0",
                                isActive ? "text-primary" : "inherit"
                              )
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: isActive ? "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold" : "",
                              children: label
                            }
                          ),
                          isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-r-full bg-gradient-to-b from-primary to-accent" })
                        ]
                      },
                      to
                    );
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Link,
                    {
                      to: "/subscription",
                      onClick: () => setMobileOpen(false),
                      className: "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-amber-300 hover:bg-amber-500/10 transition-smooth border border-amber-500/20 bg-amber-500/5",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-4 w-4" }),
                        "Upgrade to Pro"
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 py-4 border-t border-border/20 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-3 py-2.5 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0", children: initials }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-medium text-foreground truncate", children: mockUser.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: mockUser.email })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setMobileOpen(false);
                    navigate({ to: "/login" });
                  },
                  className: "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                  "data-ocid": "mobile-sign-out-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
                    "Sign out"
                  ]
                }
              )
            ] })
          ]
        }
      )
    ] }),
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
  Crown as C,
  Layers as L,
  StudentLayout as S
};
