import { mockUser } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  ChevronDown,
  Crown,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/practice", label: "Practice", icon: BookOpen },
  { to: "/topics", label: "Topics", icon: Layers },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
];

// Get 2-char initials from name
function getInitials(name: string) {
  const parts = name.trim().split(" ");
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

interface StudentLayoutProps {
  children: React.ReactNode;
}

export function StudentLayout({ children }: StudentLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close user menu on outside click
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    }
    if (userMenuOpen) document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [userMenuOpen]);

  // Close mobile nav on resize to desktop
  useEffect(() => {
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

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header
        className="fixed top-0 left-0 right-0 z-40 glass-nav"
        data-ocid="student-nav"
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow-sm group-hover:shadow-glow-lg transition-smooth">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg gradient-text">
              JEE Prep
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-0.5"
            aria-label="Student navigation"
          >
            {navLinks.map(({ to, label, icon: Icon }) => {
              const isActive = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-display font-medium transition-smooth",
                    isActive
                      ? "text-transparent bg-clip-text gradient-text bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/30",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      isActive ? "text-primary" : "inherit",
                    )}
                  />
                  <span
                    className={
                      isActive
                        ? "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold"
                        : ""
                    }
                  >
                    {label}
                  </span>
                  {/* Active indicator line */}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4/5 rounded-full bg-gradient-to-r from-primary to-accent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Notifications icon */}
            <button
              type="button"
              className="p-2 rounded-lg glass hover:border-primary/30 transition-smooth text-muted-foreground hover:text-foreground relative"
              aria-label="Notifications"
              data-ocid="notifications-btn"
            >
              <Bell className="h-4 w-4" />
              {/* Unread dot */}
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
            </button>

            {/* Upgrade badge — free tier, pulsing amber */}
            {mockUser.tier === "free" && (
              <Link
                to="/subscription"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-display font-bold hover:bg-amber-500/25 transition-smooth shadow-[0_0_10px_oklch(0.78_0.18_85/0.15)] animate-pulse-glow"
                data-ocid="upgrade-badge"
              >
                <Crown className="h-3.5 w-3.5" />
                Upgrade
              </Link>
            )}

            {/* User avatar with dropdown */}
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 glass px-2 py-1.5 rounded-lg hover:border-primary/30 transition-smooth"
                aria-expanded={userMenuOpen}
                aria-haspopup="true"
                aria-label="User menu"
                data-ocid="user-avatar-btn"
              >
                {/* Gradient circle with initials */}
                <div className="h-7 w-7 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shadow-[0_0_8px_oklch(0.68_0.25_280/0.4)] transition-smooth hover:shadow-glow-sm">
                  {initials}
                </div>
                <span className="hidden sm:block text-sm font-display text-foreground max-w-24 truncate">
                  {mockUser.name.split(" ")[0]}
                </span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 text-muted-foreground transition-transform duration-200",
                    userMenuOpen && "rotate-180",
                  )}
                />
              </button>

              {/* Dropdown */}
              {userMenuOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-52 glass-lg rounded-xl shadow-glass-elevated animate-slide-down overflow-hidden z-50"
                  data-ocid="user-menu"
                >
                  {/* User info header */}
                  <div className="p-3 border-b border-border/20 flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-display font-medium text-foreground truncate">
                        {mockUser.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {mockUser.email}
                      </p>
                    </div>
                  </div>

                  <div className="p-1.5 space-y-0.5">
                    <button
                      type="button"
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
                    >
                      <Settings className="h-4 w-4" />
                      Settings
                    </button>
                    <Link
                      to="/subscription"
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-amber-300 hover:bg-amber-500/10 transition-smooth"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Crown className="h-4 w-4" />
                      Upgrade to Pro
                    </Link>
                    <div className="h-px bg-border/20 my-1" />
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                      data-ocid="sign-out-btn"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg glass hover:border-primary/30 transition-smooth"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              data-ocid="mobile-menu-toggle"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer — slides in from left */}
      {mobileOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-30 bg-background/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
            onKeyUp={(e) => {
              if (e.key === "Escape") setMobileOpen(false);
            }}
            role="presentation"
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <dialog
            open
            className="fixed top-0 left-0 bottom-0 z-50 w-72 m-0 p-0 max-w-none max-h-none h-full glass-lg border-r border-border/20 flex flex-col md:hidden animate-slide-right bg-transparent"
            aria-label="Mobile navigation"
          >
            {/* Drawer header */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-border/20 shrink-0">
              <Link
                to="/"
                className="flex items-center gap-2.5"
                onClick={() => setMobileOpen(false)}
              >
                <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow-sm">
                  <Zap className="h-4 w-4 text-white" />
                </div>
                <span className="font-display font-bold text-lg gradient-text">
                  JEE Prep
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Nav links */}
            <nav
              className="flex-1 px-3 py-4 space-y-1 overflow-y-auto"
              aria-label="Mobile navigation"
            >
              {navLinks.map(({ to, label, icon: Icon }) => {
                const isActive = location.pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-display font-medium transition-smooth",
                      isActive
                        ? "bg-primary/15 border border-primary/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/30",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        isActive ? "text-primary" : "inherit",
                      )}
                    />
                    <span
                      className={
                        isActive
                          ? "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold"
                          : ""
                      }
                    >
                      {label}
                    </span>
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-r-full bg-gradient-to-b from-primary to-accent" />
                    )}
                  </Link>
                );
              })}
              <Link
                to="/subscription"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-amber-300 hover:bg-amber-500/10 transition-smooth border border-amber-500/20 bg-amber-500/5"
              >
                <Crown className="h-4 w-4" />
                Upgrade to Pro
              </Link>
            </nav>

            {/* Drawer footer — user info + sign out */}
            <div className="px-3 py-4 border-t border-border/20 shrink-0">
              <div className="flex items-center gap-3 px-3 py-2.5 mb-1">
                <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-display font-medium text-foreground truncate">
                    {mockUser.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {mockUser.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate({ to: "/login" });
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                data-ocid="mobile-sign-out-btn"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          </dialog>
        </>
      )}

      {/* Main content */}
      <main className="flex-1 pt-16">{children}</main>

      {/* Footer */}
      <footer className="glass-nav border-t border-border/10 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center">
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
